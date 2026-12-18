import mongoose from "mongoose";
import Booking from "../models/Booking.js";
import Customer from "../models/Customer.js";
import Room from "../models/Room.js";

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const sendError = (res, error, message) => {
    if (error.code === 11000) {
        return res.status(409).json({ message: "Booking already exists" });
    }

    const status = ["CastError", "ValidationError"].includes(error.name) ? 400 : 500;
    return res.status(status).json({
        message,
        error: error.message
    });
};

export const createBooking = async (req, res) => {
    try {
        const booking = new Booking(req.body);
        await booking.validate();

        const [customer, room] = await Promise.all([
            Customer.exists({ _id: booking.customerId }),
            Room.exists({ _id: booking.roomId })
        ]);

        if (!customer || !room) {
            return res.status(404).json({
                message: !customer && !room
                    ? "Customer and room not found"
                    : !customer
                        ? "Customer not found"
                        : "Room not found"
            });
        }

        const savedBooking = await booking.save();
        return res.status(201).json({
            message: "Booking created successfully",
            data: savedBooking
        });
    } catch (error) {
        return sendError(res, error, "Error creating booking");
    }
};

export const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("customerId")
            .populate("roomId");
        return res.status(200).json({ data: bookings });
    } catch (error) {
        return sendError(res, error, "Error retrieving bookings");
    }
};

export const getBookingById = async (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({ message: "Invalid booking ID" });
    }

    try {
        const booking = await Booking.findById(req.params.id)
            .populate("customerId")
            .populate("roomId");
        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        return res.status(200).json({ data: booking });
    } catch (error) {
        return sendError(res, error, "Error retrieving booking");
    }
};

export const getBookingsByCustomer = async (req, res) => {
    if (!isValidId(req.params.customerId)) {
        return res.status(400).json({ message: "Invalid customer ID" });
    }

    try {
        const bookings = await Booking.find({ customerId: req.params.customerId })
            .populate("customerId")
            .populate("roomId");
        return res.status(200).json({ data: bookings });
    } catch (error) {
        return sendError(res, error, "Error retrieving customer bookings");
    }
};

export const cancelBooking = async (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({ message: "Invalid booking ID" });
    }

    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        if (booking.bookingStatus === "Cancelled") {
            return res.status(200).json({
                message: "Booking is already cancelled",
                data: booking
            });
        }

        booking.bookingStatus = "Cancelled";
        const cancelledBooking = await booking.save();
        return res.status(200).json({
            message: "Booking cancelled successfully",
            data: cancelledBooking
        });
    } catch (error) {
        return sendError(res, error, "Error cancelling booking");
    }
};
