const express = require("express");
const Booking = require("../models/Booking");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { user, room, checkIn, checkOut, purpose, visitType } = req.body;

    if (!user || !room || !checkIn || !checkOut) {
      return res.status(400).json({
        message: "Required fields missing",
      });
    }

    const existingBooking = await Booking.findOne({
      room,
      status: { $ne: "rejected" },
      checkIn: { $lte: new Date(checkOut) },
      checkOut: { $gte: new Date(checkIn) },
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "Room already booked for selected dates",
      });
    }

    const booking = await Booking.create({
      user,
      room,
      checkIn,
      checkOut,
      purpose,
      visitType,
    });

    res.status(201).json({
      message: "Booking request created successfully",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      message: "Booking failed",
      error: error.message,
    });
  }
});

router.get("/user/:userId", async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.params.userId })
      .populate({
        path: "room",
        populate: {
          path: "guestHouse",
        },
      })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch user bookings",
      error: error.message,
    });
  }
});

router.get("/admin/all", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate({
        path: "room",
        populate: {
          path: "guestHouse",
        },
      })
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch admin bookings",
      error: error.message,
    });
  }
});

router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatus = ["pending", "approved", "rejected", "paid", "completed"];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        message: "Invalid booking status",
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    res.json({
      message: "Booking status updated successfully",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update booking status",
      error: error.message,
    });
  }
});

module.exports = router;