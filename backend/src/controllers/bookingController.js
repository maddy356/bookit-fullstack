import { isDBReady } from "../config/db.js";
import Booking from "../models/Booking.js";
import Experience from "../models/Experience.js";
import { validatePromo } from "../utils/promoCodes.js";
import { experiencesMemory } from "./experienceController.js";

// In-memory bookings store (used if no DB)
const bookingsMemory = []; // {ref, experienceId, slot, customer, price}

export function validatePromoCode(req, res) {
  const { code, price } = req.body || {};
  const result = validatePromo(code, price);
  return res.json(result);
}

export async function createBooking(req, res) {
  try {
    const { experienceId, slot, customer, price } = req.body || {};
    if (!experienceId || !slot?.date || !slot?.time || !customer?.name || !customer?.email) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // DB MODE
    if (isDBReady()) {
      const exp = await Experience.findById(experienceId);
      if (!exp) return res.status(404).json({ message: "Experience not found" });

      const s = exp.slots.find((x) => x.date === slot.date && x.time === slot.time);
      if (!s) return res.status(400).json({ message: "Slot not found" });
      if (s.available <= 0) return res.status(409).json({ message: "Slot sold out" });

      s.available -= 1;
      await exp.save();

      const ref = "BK" + Math.random().toString(36).slice(2, 8).toUpperCase();
      const booking = await Booking.create({
        ref,
        experienceId: exp._id,
        slot: { date: s.date, time: s.time },
        customer,
        price: Number(price ?? exp.price)
      });
      return res.json({ ok: true, ref: booking.ref });
    }

    // MEMORY MODE
    const exp = experiencesMemory.find((e) => e._id === experienceId);
    if (!exp) return res.status(404).json({ message: "Experience not found" });

    const s = exp.slots.find((x) => x.date === slot.date && x.time === slot.time);
    if (!s) return res.status(400).json({ message: "Slot not found" });
    if (s.available <= 0) return res.status(409).json({ message: "Slot sold out" });

    s.available -= 1;

    const ref = "BK" + Math.random().toString(36).slice(2, 8).toUpperCase();
    bookingsMemory.push({
      ref,
      experienceId: exp._id,
      slot: { date: s.date, time: s.time },
      customer,
      price: Number(price ?? exp.price)
    });

    return res.json({ ok: true, ref });
  } catch (err) {
    return res.status(500).json({ message: err.message || "Server error" });
  }
}
