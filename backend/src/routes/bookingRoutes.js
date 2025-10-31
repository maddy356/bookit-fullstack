import { Router } from "express";
import { createBooking, validatePromoCode } from "../controllers/bookingController.js";

const router = Router();

router.post("/", createBooking);
router.post("/promo/validate", validatePromoCode); // endpoint: /api/bookings/promo/validate

export default router;
