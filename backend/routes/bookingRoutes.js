import express from "express";
import {
    cancelBooking,
    createBooking,
    getBookingById,
    getBookings,
    getBookingsByCustomer
} from "../controllers/bookingController.js";

const router = express.Router();

router.post("/", createBooking);
router.get("/", getBookings);
router.get("/customer/:customerId", getBookingsByCustomer);
router.get("/:id", getBookingById);
router.put("/:id/cancel", cancelBooking);

export default router;
