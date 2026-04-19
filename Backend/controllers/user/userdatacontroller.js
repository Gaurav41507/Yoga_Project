const db = require("../../database/db");
const AppError = require("../../utils/appError");
const catchAsyncError = require("../../utils/catchAsyncError");
const Razorpay = require("razorpay");
const crypto = require("crypto");

/* -------------------- RAZORPAY SETUP -------------------- */
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/* ========================================================
   GET ALL SERVICES (USER SIDE)
   GET /api/v1/users/services
======================================================== */
exports.getServices = catchAsyncError(async (req, res) => {
  const services = await db(`
    SELECT id, service_name, price, duration_minutes, description
    FROM services
    WHERE is_active = 1
    ORDER BY created_at DESC
  `);

  res.json({ services });
});

/* ========================================================
   CREATE PAYMENT ORDER
   POST /api/v1/users/payments/create-order
======================================================== */
exports.createOrder = catchAsyncError(async (req, res, next) => {
  const { service_id, therapist_id } = req.body;

  if (!service_id || !therapist_id) {
    return next(new AppError("service_id and therapist_id are required", 400));
  }

  const [service] = await db(
    "SELECT price FROM services WHERE id = ? AND is_active = 1",
    [service_id]
  );

  const [therapist] = await db(
    "SELECT consultation_fee FROM therapists WHERE id = ? AND is_active = 1",
    [therapist_id]
  );

  if (!service || !therapist) {
    return next(new AppError("Invalid service or therapist", 400));
  }

  const totalAmount =
    Number(service.price) + Number(therapist.consultation_fee);

  const order = await razorpay.orders.create({
    amount: totalAmount * 100,
    currency: "INR",
    receipt: `receipt_${Date.now()}`,
  });

  res.json({
    order_id: order.id,
    amount: order.amount,
    breakdown: {
      service_fee: service.price,
      therapist_fee: therapist.consultation_fee,
      total: totalAmount
    },
    key: process.env.RAZORPAY_KEY_ID,
  });
});


/* ========================================================
   VERIFY PAYMENT + BOOK APPOINTMENT
   POST /api/v1/users/payments/verify
======================================================== */
exports.verifyPaymentAndBook = catchAsyncError(async (req, res, next) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    appointment,
  } = req.body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return next(new AppError("Payment details missing", 400));
  }

  /* ---------------- VERIFY PAYMENT ---------------- */
  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  if (expected !== razorpay_signature) {
    return next(new AppError("Payment verification failed", 400));
  }

  /* ---------------- APPOINTMENT DATA ---------------- */
  const {
    name,
    email,
    phone,
    service_id,
    therapist_id, 
    slot_id,
    preferred_date,
    consultation_mode,
  } = appointment;

  if (
    !name ||
    !phone ||
    !service_id ||
    !therapist_id ||    
    !slot_id ||
    !preferred_date ||
    !consultation_mode
  ) {
    return next(new AppError("Appointment data incomplete", 400));
  }

  /* ---------------- SLOT CHECK ---------------- */
  const slotRows = await db(
    `
    SELECT *
    FROM service_slots
    WHERE id = ?
      AND service_id = ?
      AND slot_date = ?
      AND booked_count < max_bookings
      AND is_active = 1
    `,
    [slot_id, service_id, preferred_date]
  );

  if (!slotRows.length) {
    return next(new AppError("Slot not available", 400));
  }

  const slot = slotRows[0];

  /* ---------------- PATIENT ---------------- */
  const patientRows = await db(
    "SELECT id FROM patients WHERE phone = ?",
    [phone]
  );

  let patientId;
  if (!patientRows.length) {
    const result = await db(
      "INSERT INTO patients (name, email, phone) VALUES (?, ?, ?)",
      [name, email || null, phone]
    );
    patientId = result.insertId;
  } else {
    patientId = patientRows[0].id;
  }

  /* ---------------- APPOINTMENT INSERT ---------------- */
  const result = await db(
    `
    INSERT INTO appointments
    (
      patient_id,
      service_id,
      therapist_id,
      preferred_date,
      preferred_time,
      consultation_mode,
      payment_method,
      payment_status,
      payment_details,
      status
    )
    VALUES (?, ?, ?, ?, ?, ?, 'RAZORPAY', 'PAID', ?, 'pending')
    `,
    [
      patientId,
      service_id,
      therapist_id,
      preferred_date,
      slot.start_time,
      consultation_mode,
      JSON.stringify({
        razorpay_order_id,
        razorpay_payment_id,
      }),
    ]
  );

  /* ---------------- SLOT COUNT UPDATE ---------------- */
  await db(
    "UPDATE service_slots SET booked_count = booked_count + 1 WHERE id = ?",
    [slot_id]
  );

  res.status(201).json({
    message: "Appointment booked successfully",
    appointment_id: result.insertId,
  });
});


/* ========================================================
   GET AVAILABLE SLOTS
   GET /api/v1/users/slots/available
======================================================== */
exports.getAvailableSlots = catchAsyncError(async (req, res, next) => {
  const { service_id, date } = req.query;

  if (!service_id || !date) {
    return next(new AppError("service_id and date are required", 400));
  }

  const slots = await db(
    `
    SELECT * FROM service_slots
    WHERE service_id = ? AND slot_date = ?
      AND is_active = 1 AND booked_count < max_bookings
    ORDER BY start_time
    `,
    [service_id, date]
  );

  res.json({ slots });
});

/* ========================================================
   TRACK VISIT
======================================================== */
exports.trackSiteVisit = catchAsyncError(async (req, res) => {
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
  const ua = req.headers["user-agent"] || "unknown";
  const today = new Date().toISOString().slice(0, 10);

  await db(
    `INSERT IGNORE INTO site_visits (ip_address, user_agent, visited_date)
     VALUES (?, ?, ?)`,
    [ip, ua, today]
  );

  res.json({ message: "Visit tracked" });
});

/* ========================================================
   GET PAYMENT RECEIPT / INVOICE (USER)
   GET /api/v1/users/payments/receipt/:appointmentId
======================================================== */
exports.getPaymentReceipt = catchAsyncError(async (req, res, next) => {
  const { appointmentId } = req.params;

  if (!appointmentId) {
    return next(new AppError("Appointment ID is required", 400));
  }

  const rows = await db(
    `
    SELECT
      a.id AS appointment_id,

      -- Payment info
      a.payment_method,
      a.payment_status,
      a.created_at AS payment_date,
      a.consultation_mode,

      -- Session info
      DATE_FORMAT(a.preferred_date, '%Y-%m-%d') AS session_date,
      a.preferred_time AS session_time,

      -- Patient info
      p.name AS patient_name,
      p.phone AS patient_phone,
      p.email AS patient_email,

      -- Service info
      s.service_name,
      s.price AS service_price,

      -- Therapist info
      t.full_name AS therapist_name,
      t.consultation_fee AS therapist_fee,

      -- Total payable
      (s.price + IFNULL(t.consultation_fee, 0)) AS payment_amount

    FROM appointments a
    JOIN patients p ON a.patient_id = p.id
    JOIN services s ON a.service_id = s.id
    LEFT JOIN therapists t ON a.therapist_id = t.id
    WHERE a.id = ?
    `,
    [appointmentId]
  );

  if (!rows.length) {
    return next(new AppError("Receipt not found", 404));
  }

  res.json({
    receipt: rows[0],
  });
});

exports.getTherapists = catchAsyncError(async (req, res) => {
  const therapists = await db(`
    SELECT id, full_name, consultation_fee, consultation_mode
    FROM therapists
    WHERE is_active = 1
    ORDER BY full_name
  `);

  res.json({ therapists });
});

exports.getServicesByTherapist = catchAsyncError(async (req, res) => {
  const { therapist_id } = req.params;

  const services = await db(`
    SELECT s.id, s.service_name, s.price, s.duration_minutes
    FROM therapist_services ts
    JOIN services s ON ts.service_id = s.id
    WHERE ts.therapist_id = ?
      AND s.is_active = 1
  `, [therapist_id]);

  res.json({ services });
});
