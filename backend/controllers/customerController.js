import mongoose from "mongoose";
import Customer from "../models/Customer.js";

const customerFields = ["customerName", "email", "phone", "address", "idProofType"];

const sendError = (res, error, message) => {
    if (error.code === 11000) {
        return res.status(409).json({
            message: "A customer with this email already exists"
        });
    }

    return res.status(400).json({
        message,
        error: error.message
    });
};

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

export const createCustomer = async (req, res) => {
    try {
        const customer = new Customer(req.body);
        const savedCustomer = await customer.save();

        return res.status(201).json({
            message: "Customer registered successfully",
            data: savedCustomer
        });
    } catch (error) {
        return sendError(res, error, "Error registering customer");
    }
};

export const getCustomers = async (req, res) => {
    try {
        const customers = await Customer.find();
        return res.status(200).json({ data: customers });
    } catch (error) {
        return sendError(res, error, "Error retrieving customers");
    }
};

export const getCustomerById = async (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({ message: "Invalid customer ID" });
    }

    try {
        const customer = await Customer.findById(req.params.id);
        if (!customer) {
            return res.status(404).json({ message: "Customer not found" });
        }

        return res.status(200).json({ data: customer });
    } catch (error) {
        return sendError(res, error, "Error retrieving customer");
    }
};

export const updateCustomer = async (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({ message: "Invalid customer ID" });
    }

    try {
        const customer = await Customer.findById(req.params.id);
        if (!customer) {
            return res.status(404).json({ message: "Customer not found" });
        }

        for (const field of customerFields) {
            customer.set(field, req.body[field]);
        }

        const updatedCustomer = await customer.save();
        return res.status(200).json({
            message: "Customer updated successfully",
            data: updatedCustomer
        });
    } catch (error) {
        return sendError(res, error, "Error updating customer");
    }
};

export const deleteCustomer = async (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({ message: "Invalid customer ID" });
    }

    try {
        const customer = await Customer.findByIdAndDelete(req.params.id);
        if (!customer) {
            return res.status(404).json({ message: "Customer not found" });
        }

        return res.status(200).json({
            message: "Customer deleted successfully",
            data: customer
        });
    } catch (error) {
        return sendError(res, error, "Error deleting customer");
    }
};
