

import express from "express";
import Room from "../models/Room.js";

const router = express.Router();

// POST API - Add New Room
router.post("/", async (req, res) => {

    try {

        const newRoom = new Room(req.body);

        const savedRoom = await newRoom.save();

        res.status(201).json({
            message: "Room added successfully",
            data: savedRoom
        });

    } 
    catch (error) {

        res.status(400).json({
            message: "Error adding room",
            error: error.message
        });

    }

});

export default router;
