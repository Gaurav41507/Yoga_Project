const express = require("express");
const router = express.Router();
const authController = require("../controllers/user/authcontroller");
const userController = require("../controllers/user/userdatacontroller");
const paymentController = require("../controllers/user/userdatacontroller");

router.post("/payments/create-order", paymentController.createOrder);
router.post("/payments/verify", paymentController.verifyPaymentAndBook);
router.get("/slots/available", paymentController.getAvailableSlots);
router.get("/payments/receipt/:appointmentId", userController.getPaymentReceipt);
router.post("/trackvisit", userController.trackSiteVisit);
router.get("/therapists", userController.getTherapists);
router.get("/therapists/:therapist_id/services", userController.getServicesByTherapist);

module.exports = router;