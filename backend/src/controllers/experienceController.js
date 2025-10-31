import { isDBReady } from "../config/db.js";
import Experience from "../models/Experience.js";

// In-memory demo data (used if no DB)
export const experiencesMemory = [
  {
    _id: "demo1",
    title: "Desert Safari",
    city: "Dubai",
    description:
      "Experience dunes, sunsets, and traditional camps with a thrilling drive.",
    price: 120,
    imageUrl:
      "https://images.unsplash.com/photo-1544989164-31dc3c645987?q=80&w=1600&auto=format&fit=crop",
    slots: [
      { date: "2025-11-05", time: "10:00", available: 5 },
      { date: "2025-11-05", time: "16:00", available: 0 },
      { date: "2025-11-06", time: "09:00", available: 2 }
    ]
  },
  {
    _id: "demo2",
    title: "Scuba Diving",
    city: "Maldives",
    description: "Explore coral reefs and marine life with certified instructors.",
    price: 199,
    imageUrl:
      "https://images.unsplash.com/photo-1544551763-7ef420c1e3a0?q=80&w=1600&auto=format&fit=crop",
    slots: [
      { date: "2025-11-07", time: "08:00", available: 4 },
      { date: "2025-11-07", time: "13:00", available: 3 }
    ]
  },
  {
    _id: "demo3",
    title: "Northern Lights Tour",
    city: "Reykjavík",
    description: "Chase the aurora with expert guides and warm comforts.",
    price: 350,
    imageUrl:
      "https://images.unsplash.com/photo-1444090542259-0af8fa96557e?q=80&w=1600&auto=format&fit=crop",
    slots: [
      { date: "2025-11-10", time: "21:00", available: 6 },
      { date: "2025-11-11", time: "21:00", available: 6 }
    ]
  }
];

export async function getExperiences(req, res) {
  try {
    if (isDBReady()) {
      const list = await Experience.find({}, "-slots").lean();
      return res.json(list);
    }
    // memory mode: return list without slots
    const list = experiencesMemory.map(({ slots, ...rest }) => rest);
    return res.json(list);
  } catch (err) {
    return res.status(500).json({ message: err.message || "Server error" });
  }
}

export async function getExperienceById(req, res) {
  const { id } = req.params;
  try {
    if (isDBReady()) {
      const exp = await Experience.findById(id).lean();
      if (!exp) return res.status(404).json({ message: "Not found" });
      return res.json(exp);
    }
    const exp = experiencesMemory.find((e) => e._id === id);
    if (!exp) return res.status(404).json({ message: "Not found" });
    return res.json(exp);
  } catch (err) {
    return res.status(500).json({ message: err.message || "Server error" });
  }
}
