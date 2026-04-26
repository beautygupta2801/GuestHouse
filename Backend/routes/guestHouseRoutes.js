const express = require("express");
const GuestHouse = require("../models/GuestHouse");
const Room = require("../models/Room");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, location, description } = req.body;

    const guestHouse = await GuestHouse.create({
      name,
      location,
      description,
    });

    res.status(201).json({
      message: "Guest house created successfully",
      guestHouse,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create guest house",
      error: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const guestHouses = await GuestHouse.find();
    res.json(guestHouses);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch guest houses",
      error: error.message,
    });
  }
});

router.post("/:guestHouseId/rooms", async (req, res) => {
  try {
    const { guestHouseId } = req.params;
    const { roomNumber, roomType, pricePerDay, capacity } = req.body;

    const room = await Room.create({
      guestHouse: guestHouseId,
      roomNumber,
      roomType,
      pricePerDay,
      capacity,
    });

    res.status(201).json({
      message: "Room added successfully",
      room,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add room",
      error: error.message,
    });
  }
});

router.get("/:guestHouseId/rooms", async (req, res) => {
  try {
    const { guestHouseId } = req.params;

    const rooms = await Room.find({ guestHouse: guestHouseId }).populate(
      "guestHouse"
    );

    res.json(rooms);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch rooms",
      error: error.message,
    });
  }
});

module.exports = router;