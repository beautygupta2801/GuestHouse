const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    guestHouse: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "GuestHouse",
      required: true,
    },
    roomNumber: {
      type: String,
      required: true,
    },
    roomType: {
      type: String,
      default: "Standard",
    },
    pricePerDay: {
      type: Number,
      required: true,
    },
    capacity: {
      type: Number,
      default: 2,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Room", roomSchema);