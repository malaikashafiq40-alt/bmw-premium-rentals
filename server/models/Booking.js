const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    car: { type: String, required: true },

    experience: {
      type: String,
      enum: ["Self-Drive", "With Driver"],
      required: true,
    },

    pickupDate: { type: Date, required: true },
    returnDate: { type: Date, required: true },
    estimatedTotal: { type: Number, required: true, min: 0 },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Booking", bookingSchema);
