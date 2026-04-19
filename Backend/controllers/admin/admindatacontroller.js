const bcrypt = require("bcrypt");
const db = require("../../database/db");
const AppError = require("../../utils/appError");
const getData = require("../../database/dbquerieshandlers");
const catchAsyncError = require("../../utils/catchAsyncError");

const {
  generateInsertStatement,
  generateUpdateStatement,
} = require("../../database/StatementGenarator");

// GET ADMIN PROFILE
exports.getAdminProfile = catchAsyncError(async (req, res, next) => {
  const adminId = req.user.id; // from protectAdmin middleware

  const sql = `SELECT admin_id, name, email, image, phone, created_at, updated_at
               FROM admins WHERE admin_id = ?`;

  const result = await db(sql, [adminId]);

  if (result.length === 0) {
    return next(new AppError("Admin not found", 404));
  }

  res.json({
    status: "success",
    admin: result[0],
  });
});

// ======================================================================
// UPDATE ADMIN PROFILE
// ======================================================================
exports.updateAdminProfile = catchAsyncError(async (req, res, next) => {
  const adminId = req.user.id;
  const { name, email, phone, image } = req.body;

  if (!name || !email) {
    return next(new AppError("Name and email are required", 400));
  }

  const sql = `
    UPDATE admins
    SET name = ?, email = ?, phone = ?, image = ?
    WHERE admin_id = ?
  `;

  await db(sql, [name, email, phone || null, image || null, adminId]);

  res.json({
    status: "success",
    message: "Profile updated successfully",
  });
});

// CREATE APPOINTMENT (ADMIN SIDE)
exports.createAppointment = catchAsyncError(async (req, res, next) => {
  const {
    name,
    email,
    phone,
    service_id,
    preferred_date,
    preferred_time,
    status,
    payment_method,
    payment_status,
    payment_details,
    notes
  } = req.body;

  if (!name || !phone || !service_id || !preferred_date) {
    return next(
      new AppError(
        "name, phone, service_id and preferred_date are required",
        400
      )
    );
  }

  /* 1️⃣ Find or create patient */
  const patientRows = await db(
    "SELECT * FROM patients WHERE phone = ?",
    [phone]
  );

  let patientId;

  if (patientRows.length === 0) {
    const insertPatient = await db(
      "INSERT INTO patients (name, email, phone) VALUES (?, ?, ?)",
      [name, email || null, phone]
    );
    patientId = insertPatient.insertId;
  } else {
    patientId = patientRows[0].id;
  }

  /* 2️⃣ Create appointment */
  const insertAppointmentSQL = `
    INSERT INTO appointments (
      patient_id,
      service_id,
      preferred_date,
      preferred_time,
      status,
      payment_method,
      payment_status,
      payment_details,
      notes,
      created_by_admin
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const result = await db(insertAppointmentSQL, [
    patientId,
    service_id,
    preferred_date,
    preferred_time || null,
    status || "pending",
    payment_method || null,
    payment_status || null,
    payment_details ? JSON.stringify(payment_details) : null,
    notes || null,
    req.user.id, // admin id
  ]);

  res.status(201).json({
    message: "Appointment created successfully by admin",
    appointment_id: result.insertId,
  });
});

// GET ALL APPOINTMENTS
exports.getAllAppointments = catchAsyncError(async (req, res, next) => {
  const sql = `
    SELECT a.*, 
           p.name AS patient_name, p.phone AS patient_phone, 
           s.service_name 
    FROM appointments a
    JOIN patients p ON a.patient_id = p.id
    JOIN services s ON a.service_id = s.id
    ORDER BY a.created_at DESC
  `;
  const data = await db(sql);
  res.json({ appointments: data });
});

/**
 * PUT /api/v1/admins/appointments/:id
 * Update appointment fields (status, scheduled_at, next_appointment_date, alt_mobile, patient_email, payment_* etc)
 * Body: JSON with any of the updatable fields
 */
exports.updateAppointment = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const allowed = [
    "status",
    "scheduled_at",
    "next_appointment_date",
    "alt_mobile",
    "patient_email",
    "payment_method",
    "payment_status",
    "payment_details",
    "notes",
    "service_id",
    "preferred_date",
    "preferred_time",
  ];

  if (!id) return next(new AppError("Appointment ID is required", 400));

  const updates = [];
  const params = [];

  for (const key of allowed) {
    if (Object.prototype.hasOwnProperty.call(req.body, key)) {
      updates.push(`${key} = ?`);
      if (key === "payment_details" && typeof req.body[key] === "object") {
        params.push(JSON.stringify(req.body[key]));
      } else {
        params.push(req.body[key]);
      }
    }
  }

  if (updates.length === 0) {
    return next(new AppError("No fields provided to update", 400));
  }

  const sql = `UPDATE appointments SET ${updates.join(", ")} WHERE id = ?`;
  params.push(id);

  const result = await db(sql, params);

  if (result.affectedRows === 0) {
    return next(new AppError("Appointment not found", 404));
  }

  res.json({ message: "Appointment updated successfully" });
});


// GET APPOINTMENTS BY DATE
exports.getAppointmentsByDate = catchAsyncError(async (req, res, next) => {
  const { date } = req.query;

  if (!date) return next(new AppError("Query parameter date is required in format YYYY-MM-DD", 400));

  const sql = `
    SELECT a.*, 
           p.name AS patient_name, p.phone AS patient_phone,
           s.service_name
    FROM appointments a
    JOIN patients p ON a.patient_id = p.id
    JOIN services s ON a.service_id = s.id
    WHERE a.preferred_date = ?
    ORDER BY a.preferred_time, a.preferred_date
  `;

  const data = await db(sql, [date]);

  res.json({ appointments: data });
});

// Add these functions inside controllers/admin/admindatacontroller.js
// -----------------------------------------------------------------

// GET SINGLE APPOINTMENT BY ID
exports.getAppointmentById = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  if (!id) return next(new AppError("Appointment ID is required", 400));

  const sql = `
    SELECT a.*,
           p.name AS patient_name, p.email AS patient_email, p.phone AS patient_phone,
           s.service_name, s.duration_minutes, s.price AS service_price
    FROM appointments a
    JOIN patients p ON a.patient_id = p.id
    JOIN services s ON a.service_id = s.id
    WHERE a.id = ?
    LIMIT 1
  `;
  const rows = await db(sql, [id]);

  if (!rows || rows.length === 0) {
    return next(new AppError("Appointment not found", 404));
  }

  res.json({ appointment: rows[0] });
});

/**
 * DELETE /api/v1/admins/appointments/:id
 */
exports.deleteAppointment = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  if (!id) return next(new AppError("Appointment ID is required", 400));
  await db("DELETE FROM appointments WHERE id = ?", [id]);
  res.json({ message: "Appointment deleted" });
});

// SCHEDULE APPOINTMENT (set scheduled_at) - admin chooses a final slot/time
exports.scheduleAppointment = catchAsyncError(async (req, res, next) => {
  const { id, scheduled_at } = req.body;

  if (!id || !scheduled_at) {
    return next(new AppError("Appointment ID and scheduled_at are required", 400));
  }

  // Optionally: You can validate datetime format here (basic check)
  // Save scheduled_at and (optionally) change status to 'confirmed'
  const sql = `
    UPDATE appointments
    SET scheduled_at = ?, status = ?
    WHERE id = ?
  `;

  // If you want schedule to auto-confirm, set status to 'confirmed'; else keep status as-is.
  const newStatus = 'confirmed';

  const result = await db(sql, [scheduled_at, newStatus, id]);

  if (result.affectedRows === 0) {
    return next(new AppError("Appointment not found or not updated", 404));
  }

  // Return the updated appointment
  const updated = await db(
    `SELECT a.*, p.name AS patient_name, p.phone AS patient_phone, s.service_name
     FROM appointments a
     JOIN patients p ON a.patient_id=p.id
     JOIN services s ON a.service_id=s.id
     WHERE a.id = ?`,
    [id]
  );

  res.json({ message: "Appointment scheduled", appointment: updated[0] });
});

/**
 * CREATE SERVICE
 * POST /admins/createservice
 */
exports.createService = catchAsyncError(async (req, res, next) => {
  const { service_name, description, price, duration_minutes, image_url } = req.body;

  if (!service_name || !price) {
    return next(new AppError("Service name and price are required", 400));
  }

  const sql = `
    INSERT INTO services (service_name, description, price, duration_minutes, image_url)
    VALUES (?, ?, ?, ?, ?)
  `;

  const result = await db(sql, [
    service_name,
    description || null,
    price,
    duration_minutes || 30,
    image_url || null,
  ]);

  res.status(201).json({
    message: "Service created successfully",
    service_id: result.insertId,
  });
});

/**
 * GET ALL SERVICES
 * GET /admins/listservice
 */
exports.getServices = catchAsyncError(async (req, res) => {
  const services = await db(
    "SELECT * FROM services WHERE is_active = 1 ORDER BY created_at DESC"
  );

  res.json({ services });
});


/**
 * GET SINGLE SERVICE
 * GET /admins/listservice/:id
 */
exports.getServiceById = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const data = await db("SELECT * FROM services WHERE id = ?", [id]);

  if (data.length === 0) {
    return next(new AppError("Service not found", 404));
  }

  res.json({ service: data[0] });
});

/**
 * UPDATE SERVICE
 * PUT /admins/updateservice
 */
exports.updateService = catchAsyncError(async (req, res, next) => {
  const { id, service_name, description, price, duration_minutes, image_url } = req.body;

  if (!id) {
    return next(new AppError("Service ID is required", 400));
  }

  const sql = `
    UPDATE services SET
      service_name = ?,
      description = ?,
      price = ?,
      duration_minutes = ?,
      image_url = ?
    WHERE id = ?
  `;

  const result = await db(sql, [
    service_name,
    description,
    price,
    duration_minutes,
    image_url,
    id,
  ]);

  if (result.affectedRows === 0) {
    return next(new AppError("Service not found", 404));
  }

  res.json({ message: "Service updated successfully" });
});

/**
 * DELETE SERVICE
 * DELETE /admins/deleteservice/:id
 */
// DELETE SERVICE (soft delete)
exports.deleteService = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const sql = `
    UPDATE services
    SET is_active = 0
    WHERE id = ?
  `;

  const result = await db(sql, [id]);

  if (result.affectedRows === 0) {
    return next(new AppError("Service not found", 404));
  }

  res.json({ message: "Service deactivated successfully" });
});


// GET ALL PATIENTS
exports.getPatients = catchAsyncError(async (req, res, next) => {
  const sql = "SELECT * FROM patients ORDER BY created_at DESC";
  const data = await db(sql);

  res.json({ patients: data });
});

// GET ALL PAYMENTS (from appointments table)
exports.getAllPayments = catchAsyncError(async (req, res, next) => {
  const sql = `
    SELECT 
      a.id AS appointment_id,
      a.payment_method,
      a.payment_status,
      a.payment_details,
      a.created_at AS payment_date,

      p.name AS patient_name,
      p.phone AS patient_phone,
      p.email AS patient_email,

      s.service_name,
      s.price AS service_price

    FROM appointments a
    JOIN patients p ON a.patient_id = p.id
    JOIN services s ON a.service_id = s.id
    WHERE a.payment_status IS NOT NULL
    ORDER BY a.created_at DESC
  `;

  const data = await db(sql);
  res.json({ payments: data });
});

// GET PAYMENT BY APPOINTMENT ID
exports.getPaymentByAppointmentId = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const sql = `
    SELECT 
      a.id AS appointment_id,
      a.payment_method,
      a.payment_status,
      a.payment_details,
      a.created_at AS payment_date,

      p.name AS patient_name,
      p.phone AS patient_phone,
      p.email AS patient_email,

      s.service_name,
      s.price AS service_price
    FROM appointments a
    JOIN patients p ON a.patient_id = p.id
    JOIN services s ON a.service_id = s.id
    WHERE a.id = ?
  `;

  const rows = await db(sql, [id]);

  if (!rows || rows.length === 0) {
    return next(new AppError("Payment not found for this appointment", 404));
  }

  res.json({ payment: rows[0] });
});

/**
 * CREATE SLOT (Admin)
 * POST /api/v1/admins/slots/create
 */
exports.createSlot = catchAsyncError(async (req, res, next) => {
  const { service_id, slot_date, start_time, end_time, max_bookings } = req.body;

  if (!service_id || !slot_date || !start_time || !end_time) {
    return next(new AppError("All slot fields are required", 400));
  }

  const sql = `
    INSERT INTO service_slots
    (service_id, slot_date, start_time, end_time, max_bookings)
    VALUES (?, ?, ?, ?, ?)
  `;

  const result = await db(sql, [
    service_id,
    slot_date,
    start_time,
    end_time,
    max_bookings || 1,
  ]);

  res.status(201).json({
    message: "Slot created successfully",
    slot_id: result.insertId,
  });
});

/**
 * GET ALL SLOTS (Admin)
 * GET /api/v1/admins/slots
 */
exports.getAllSlots = catchAsyncError(async (req, res) => {
  const sql = `
    SELECT s.*, srv.service_name
    FROM service_slots s
    JOIN services srv ON s.service_id = srv.id
    ORDER BY s.slot_date, s.start_time
  `;

  const rows = await db(sql);
  res.json({ slots: rows });
});

/**
 * GET SLOTS BY DATE (Admin)
 * GET /api/v1/admins/slots/:date
 */
exports.getSlotsByDate = catchAsyncError(async (req, res, next) => {
  const { date } = req.params;

  if (!date) return next(new AppError("Date is required", 400));

  const sql = `
    SELECT s.*, srv.service_name
    FROM service_slots s
    JOIN services srv ON s.service_id = srv.id
    WHERE s.slot_date = ?
    ORDER BY s.start_time
  `;

  const rows = await db(sql, [date]);
  res.json({ slots: rows });
});

/**
 * UPDATE SLOT (Admin)
 * PUT /api/v1/admins/slots/:id
 */
exports.updateSlot = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  const { start_time, end_time, max_bookings, is_active } = req.body;

  if (!id) return next(new AppError("Slot ID is required", 400));

  const sql = `
    UPDATE service_slots SET
      start_time = COALESCE(?, start_time),
      end_time = COALESCE(?, end_time),
      max_bookings = COALESCE(?, max_bookings),
      is_active = COALESCE(?, is_active)
    WHERE id = ?
  `;

  const result = await db(sql, [
    start_time,
    end_time,
    max_bookings,
    is_active,
    id,
  ]);

  if (result.affectedRows === 0) {
    return next(new AppError("Slot not found", 404));
  }

  res.json({ message: "Slot updated successfully" });
});

/**
 * DELETE SLOT (Admin)
 * DELETE /api/v1/admins/slots/:id
 */
exports.deleteSlot = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  if (!id) return next(new AppError("Slot ID is required", 400));

  await db("DELETE FROM service_slots WHERE id = ?", [id]);

  res.json({ message: "Slot deleted successfully" });
});

/* =========================================================
   CREATE THERAPIST
   POST /api/v1/admins/therapists
========================================================= */
exports.createTherapist = catchAsyncError(async (req, res, next) => {
  const {
    full_name,
    mobile,
    email,
    gender,
    role_type,
    years_of_experience,
    consultation_mode,
    session_duration,
    consultation_fee,
    short_bio,
    internal_notes,
    services,
    languages,
    availability,
  } = req.body;

  if (!full_name || !consultation_mode) {
    return next(new AppError("full_name and consultation_mode are required", 400));
  }

  /* ---- INSERT THERAPIST ---- */
  const therapistResult = await db(
    `
    INSERT INTO therapists
    (full_name, mobile, email, gender, role_type, years_of_experience,
     consultation_mode, session_duration, consultation_fee,
     short_bio, internal_notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      full_name,
      mobile || null,
      email || null,
      gender || null,
      role_type || null,
      years_of_experience || 0,
      consultation_mode,
      session_duration || 60,
      consultation_fee || null,
      short_bio || null,
      internal_notes || null,
    ]
  );

  const therapistId = therapistResult.insertId;

  /* ---- MAP SERVICES ---- */
  if (Array.isArray(services)) {
    for (const service_id of services) {
      await db(
        "INSERT INTO therapist_services (therapist_id, service_id) VALUES (?, ?)",
        [therapistId, service_id]
      );
    }
  }

  /* ---- MAP LANGUAGES ---- */
  if (Array.isArray(languages)) {
    for (const language of languages) {
      await db(
        "INSERT INTO therapist_languages (therapist_id, language) VALUES (?, ?)",
        [therapistId, language]
      );
    }
  }

  /* ---- AVAILABILITY ---- */
  if (Array.isArray(availability)) {
    for (const slot of availability) {
      await db(
        `
        INSERT INTO therapist_availability
        (therapist_id, day_of_week, start_time, end_time)
        VALUES (?, ?, ?, ?)
        `,
        [therapistId, slot.day, slot.start_time, slot.end_time]
      );
    }
  }

  res.status(201).json({
    message: "Therapist created successfully",
    therapist_id: therapistId,
  });
});

/* =========================================================
   GET ALL THERAPISTS
   GET /api/v1/admins/therapists
========================================================= */
exports.getAllTherapists = catchAsyncError(async (req, res) => {
  const therapists = await db(
    "SELECT * FROM therapists WHERE is_active = 1 ORDER BY created_at DESC"
  );
  res.json({ therapists });
});

/* =========================================================
   GET SINGLE THERAPIST (FULL DETAILS)
   GET /api/v1/admins/therapists/:id
========================================================= */
exports.getTherapistById = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const therapist = await db("SELECT * FROM therapists WHERE id = ?", [id]);
  if (!therapist.length) {
    return next(new AppError("Therapist not found", 404));
  }

  const services = await db(
    `
    SELECT s.id, s.service_name, s.price, s.duration_minutes, s.description
    FROM therapist_services ts
    JOIN services s ON ts.service_id = s.id
    WHERE ts.therapist_id = ?
    `,
    [id]
  );

  const languages = await db(
    "SELECT language FROM therapist_languages WHERE therapist_id = ?",
    [id]
  );

  const availability = await db(
    "SELECT day_of_week, start_time, end_time FROM therapist_availability WHERE therapist_id = ?",
    [id]
  );

  res.json({
    therapist: therapist[0],
    services,
    languages,
    availability,
  });
});

/* =========================================================
   UPDATE THERAPIST
   PUT /api/v1/admins/therapists/:id
========================================================= */
exports.updateTherapist = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const fields = [
    "full_name",
    "mobile",
    "email",
    "gender",
    "role_type",
    "years_of_experience",
    "consultation_mode",
    "session_duration",
    "consultation_fee",
    "short_bio",
    "internal_notes",
    "is_active",
  ];

  const updates = [];
  const values = [];

  fields.forEach((field) => {
    if (req.body[field] !== undefined) {
      updates.push(`${field} = ?`);
      values.push(req.body[field]);
    }
  });

  if (!updates.length) {
    return next(new AppError("No fields to update", 400));
  }

  values.push(id);

  await db(
    `UPDATE therapists SET ${updates.join(", ")} WHERE id = ?`,
    values
  );

  res.json({ message: "Therapist updated successfully" });
});

/* =========================================================
   DELETE (SOFT DELETE) THERAPIST
   DELETE /api/v1/admins/therapists/:id
========================================================= */
exports.deleteTherapist = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  await db(
    "UPDATE therapists SET is_active = 0 WHERE id = ?",
    [id]
  );

  res.json({ message: "Therapist deactivated successfully" });
});

/**
 * GET TOTAL VISITORS
 * GET /api/v1/admins/dashboard/visitors
 */
exports.getVisitorStats = catchAsyncError(async (req, res) => {
  const [total] = await db(
    "SELECT COUNT(*) AS total_visitors FROM site_visits"
  );

  const [today] = await db(
    "SELECT COUNT(*) AS today_visitors FROM site_visits WHERE visited_date = CURDATE()"
  );

  res.json({
    total_visitors: total.total_visitors,
    today_visitors: today.today_visitors,
  });
});