
import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({

    roomNumber: {
        type: Number,
        required: true,
        unique: true
    },

    roomType: {
        type: String,
        required: true,
        enum: ["Single", "Double", "Deluxe", "Suite"]
    },

    pricePerNight: {
        type: Number,
        required: true
    },

    capacity: {
        type: Number,
        required: true
    },

    amenities: {
        type: [String],
        default: []
    },

    status: {
        type: String,
        enum: ["Available", "Maintenance"],
        default: "Available"
    }

}, {
    timestamps: true
});

const Room = mongoose.model("Room", roomSchema);

export default Room;
