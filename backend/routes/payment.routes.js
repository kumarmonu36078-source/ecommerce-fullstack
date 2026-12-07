import express from "express";
import { stripePayment } from "../controller/payment.controller.js";

import { isAuthenticated } from "../middleware/auth.middleware.js";


const router = express.Router();

router.post("/checkout/sessions", stripePayment );

export default router; 