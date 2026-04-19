// backend/controllers/admin/authcontroller.js
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const db = require("../../database/db"); // your DB helper: db(query, params)
const AppError = require("../../utils/appError");
const catchAsyncError = require("../../utils/catchAsyncError");
// If you use fast2sms middleware in this project keep these imports; else remove them
const { sendFast2OTP, VerifyFast2OTP } = require("../../middlewares/fast2sms");

// Helper to sign token
const signToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

/**
 * Register admin.
 * NOTE: enforce single-admin rule.
 */
exports.insertAdmin = catchAsyncError(async (req, res, next) => {
  const { name, email, password, image, phone } = req.body;

  if (!name || !email || !password || !phone) {
    return next(
      new AppError("Name, email, password and phone are required", 400)
    );
  }

  // Check if any admin already exists (single admin allowed)
  const countQuery = "SELECT COUNT(*) AS cnt FROM admins";
  const cntRes = await db(countQuery);
  const existingCount = cntRes && cntRes[0] ? cntRes[0].cnt : 0;

  if (existingCount > 0) {
    return next(
      new AppError(
        "An admin account already exists. Sign-up is disabled once an admin is present.",
        403
      )
    );
  }

  // Also ensure email/phone uniqueness
  const checkQuery = "SELECT * FROM admins WHERE email = ? OR phone = ?";
  const existingAdmin = await db(checkQuery, [email, phone]);

  if (existingAdmin.length > 0) {
    return next(new AppError("Admin already exists with this email or phone", 400));
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const insertQuery = `
    INSERT INTO admins (name, email, password, image, phone)
    VALUES (?, ?, ?, ?, ?)
  `;
  const result = await db(insertQuery, [
    name,
    email,
    hashedPassword,
    image || null,
    phone,
  ]);

  res.status(201).json({
    message: "Admin created successfully!",
    admin_id: result.insertId,
  });
});

/**
 * Login admin
 */
exports.loginAdmin = catchAsyncError(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new AppError("Email and password are required", 400));
  }

  const checkQuery = "SELECT * FROM admins WHERE email = ?";
  const admins = await db(checkQuery, [email]);

  if (!admins || admins.length === 0) {
    return next(new AppError("Invalid credentials", 401));
  }

  const admin = admins[0];

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) {
    return next(new AppError("Invalid credentials", 401));
  }

  const token = signToken({ id: admin.admin_id, email: admin.email });

  res.status(200).json({
    message: "Login successful",
    token,
    admin: {
      id: admin.admin_id,
      name: admin.name,
      email: admin.email,
      image: admin.image,
      phone: admin.phone,
      created_at: admin.created_at,
      updated_at: admin.updated_at,
    },
  });
});

/**
 * Forget password - send OTP to phone (if you have fast2sms setup)
 */
exports.forgetPassword = catchAsyncError(async (req, res, next) => {
  const { phone } = req.body;

  if (!phone) {
    return res.status(400).json({ message: "Phone is required." });
  }

  const searchUserSql = "SELECT * FROM admins WHERE phone = ?";
  const searchResult = await db(searchUserSql, [phone]);

  if (!searchResult || searchResult.length === 0) {
    return res.status(404).json({ message: "No admin found with this phone." });
  }

  // sendFast2OTP should create OTP record in DB (otp table) and return success/failure
  await sendFast2OTP(phone);

  res.status(200).json({ message: "OTP sent successfully!" });
});

/**
 * Verify OTP (if using fast2sms)
 */
exports.verifyOtp = catchAsyncError(async (req, res, next) => {
  const { phone, otp } = req.body;

  if (!phone || !otp) {
    return res.status(400).json({ message: "Phone and OTP are required." });
  }

  const searchOtpSql = "SELECT * FROM otp WHERE mobile = ? ORDER BY created_at DESC LIMIT 1";
  const otpResult = await db(searchOtpSql, [phone]);

  if (!otpResult || otpResult.length === 0) {
    return next(new AppError("No OTP found for this phone.", 404));
  }

  const storedOtp = otpResult[0];

  try {
    const otpVerified = await VerifyFast2OTP(storedOtp.vid, otp);

    if (otpVerified) {
      res.status(200).json({ message: "OTP verified successfully." });
    } else {
      return next(new AppError("Invalid OTP or verification failed.", 400));
    }
  } catch (error) {
    return next(new AppError("OTP verification failed. Please try again later.", 500));
  }
});

/**
 * Update password after verifying OTP
 */
exports.updatePassword = catchAsyncError(async (req, res, next) => {
  const { phone, password } = req.body;

  if (!phone || !password) {
    return res
      .status(400)
      .json({ message: "Phone and password are required." });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const updateStatement = "UPDATE admins SET password = ? WHERE phone = ?";
  const result = await db(updateStatement, [hashedPassword, phone]);

  if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Admin not found." });
  }

  res.status(200).json({ message: "Password updated successfully!" });
});


/**
 * protectAdmin middleware - verifies JWT and attaches req.user
 */
exports.protectAdmin = catchAsyncError(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return next(
      new AppError("You are not logged in! Please log in first.", 401)
    );
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return next(new AppError("Invalid or expired token", 401));
  }

  const searchUserSql = `SELECT admin_id, name, email, image, phone, created_at, updated_at FROM admins WHERE admin_id = ?`;
  const searchResult = await db(searchUserSql, [decoded.id]);

  if (!searchResult || searchResult.length === 0) {
    return next(
      new AppError("The admin belonging to this token no longer exists.", 401)
    );
  }

  req.user = {
    id: searchResult[0].admin_id,
    name: searchResult[0].name,
    email: searchResult[0].email,
    image: searchResult[0].image,
    phone: searchResult[0].phone,
  };

  next();
});
