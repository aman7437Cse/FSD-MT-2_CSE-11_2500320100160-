import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
    customerName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please provide a valid email address"]
    },
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    idProofType: {
        type: String,
        required: true,
        enum: ["Aadhaar", "Passport", "Driving Licence"]
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Customer = mongoose.model("Customer", customerSchema);

export default Customer;
