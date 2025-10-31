import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema(
  {
    experienceId: { type: mongoose.Schema.Types.ObjectId, ref: "Experience" },
    slot: {
      date: String,
      time: String
    },
    customer: {
      name: String,
      email: String
    },
    price: Number,
    ref: String
  },
  { timestamps: true }
);

export default mongoose.models.Booking ||
  mongoose.model("Booking", BookingSchema);
