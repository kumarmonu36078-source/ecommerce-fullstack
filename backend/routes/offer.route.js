import express from "express";
import {
  createNewOfferCard,
  getAllOfferCard,
  getOfferById,
  deleteOffer,
  updateOffer,
} from "../controller/offerCard.controller.js";

import upload from "../utils/multer.js";

const router = express.Router();

router.post("/add", upload.single("image"), createNewOfferCard);
router.get("/", getAllOfferCard);
router.get("/:id", getOfferById);
router.put("/update/:id", updateOffer);
router.delete("/delete/:id", deleteOffer);

export default router;