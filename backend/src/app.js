import cors from "cors";
import express from "express";
import { validatePromoCode } from "./controllers/bookingController.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import experienceRoutes from "./routes/experienceRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Health
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// Routes
app.use("/api/experiences", experienceRoutes);
app.use("/api/bookings", bookingRoutes);

// Alias to match frontend older path: POST /api/promo/validate
app.post("/api/promo/validate", validatePromoCode);

export default app;
