// routers/admin_Router.js
const express = require("express");
const router = express.Router();
const authController = require("../controllers/admin/authcontroller");
const admindatacontroller = require("../controllers/admin/admindatacontroller")
const serviceController = require("../controllers/admin/admindatacontroller");

// PUBLIC ROUTES (no auth needed)
router.post("/register", authController.insertAdmin);
router.post("/login", authController.loginAdmin);
router.post("/forget-password", authController.forgetPassword);
router.post("/verify-otp", authController.verifyOtp);
router.post("/reset-password", authController.updatePassword);
router.get("/services", admindatacontroller.getServices);
// PROTECTED ROUTES (needs token)
router.use(authController.protectAdmin);

router.get("/profile", admindatacontroller.getAdminProfile);
router.put("/profile/update", admindatacontroller.updateAdminProfile);

// Appointment Management
router.post("/createappointment", admindatacontroller.createAppointment);
router.get("/getappointment", admindatacontroller.getAllAppointments);
router.put("/updateappointment/:id", admindatacontroller.updateAppointment);
router.get("/appointments/date", admindatacontroller.getAppointmentsByDate);
router.get("/getappointment/:id", admindatacontroller.getAppointmentById);
router.put("/scheduleappointment", admindatacontroller.scheduleAppointment);
router.delete("/deleteappointment/:id", admindatacontroller.deleteAppointment);
// router.put("/appointment/status", admindatacontroller.updateStatus);

// payment router 

router.get("/payments", admindatacontroller.getAllPayments);
router.get("/payments/:id", admindatacontroller.getPaymentByAppointmentId);

// Patients
router.get("/getpatients", admindatacontroller.getPatients)

// SLOT MANAGEMENT (Admin)
router.post("/slots/create", admindatacontroller.createSlot);  
router.get("/slots", admindatacontroller.getAllSlots);           
router.get("/slots/date/:date", admindatacontroller.getSlotsByDate);    
router.put("/slots/:id", admindatacontroller.updateSlot);          
router.delete("/slots/:id", admindatacontroller.deleteSlot);       

// THERAPIST MANAGEMENT
router.post("/therapists", admindatacontroller.createTherapist);
router.get("/therapists", admindatacontroller.getAllTherapists);
router.get("/therapists/:id", admindatacontroller.getTherapistById);
router.put("/therapists/:id", admindatacontroller.updateTherapist);
router.delete("/therapists/:id", admindatacontroller.deleteTherapist);

router.get("/dashboard/visitors",admindatacontroller.getVisitorStats);

// ===============================

// SERVICES
router.post("/services", admindatacontroller.createService);
router.get("/services", admindatacontroller.getServices);
router.get("/services/:id", admindatacontroller.getServiceById);
router.put("/services/:id", admindatacontroller.updateService);
router.delete("/services/:id", admindatacontroller.deleteService);


// Example protected route
router.get("/profile", (req, res) => {
  res.json({ message: "Protected route working!", admin: req.user });
});

module.exports = router;
