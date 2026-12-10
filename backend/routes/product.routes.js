
import express from "express";

import {
  isAuthenticated,
  isAuthorized,
} from "../middleware/auth.middleware.js";

import {
  getAllProduct,
  getProductById,
  updateProduct,
  deleteProduct,
  createNewProduct,
  getProductBySlug,
} from "../controller/product.controller.js";

import upload from "../utils/multer.js";

const router = express.Router();

// PUBLIC ROUTES
// Customer bina login products dekh sakta hai
router.get("/", getAllProduct);

router.get("/slug/:slug", getProductBySlug);

router.get("/:id", getProductById);

// PROTECTED ADMIN ROUTES
router.post(
  "/add",
  isAuthenticated,
  isAuthorized,
  upload.fields([
    { name: "mainImage", maxCount: 5 },
    { name: "galleryImages", maxCount: 10 },
  ]),
  createNewProduct
);

router.put(
  "/update/:id",
  isAuthenticated,
  isAuthorized,
  updateProduct
);

router.delete(
  "/delete/:id",
  isAuthenticated,
  isAuthorized,
  deleteProduct
);

export default router;
