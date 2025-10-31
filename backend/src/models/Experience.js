import mongoose from "mongoose";

const SlotSchema = new mongoose.Schema(
  {
    date: String,
    time: String,
    available: Number
  },
  { _id: false }
);

const ExperienceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    city: String,
    description: String,
    price: { type: Number, required: true },
    imageUrl: String,
    slots: [SlotSchema]
  },
  { timestamps: true }
);

export default mongoose.models.Experience ||
  mongoose.model("Experience", ExperienceSchema);
