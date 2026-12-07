import express from "express";
import {isAuthenticated ,isAuthorized} from "../middleware/auth.middleware.js";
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

router.post( "/add",upload.fields([
    { name: "mainImage", maxCount: 5 },
    { name: "galleryImages", maxCount: 10 },
  ]),
  createNewProduct
);

router.get("/", isAuthenticated, getAllProduct);

// Slug
router.get("/slug/:slug", getProductBySlug);

// ID
router.get("/:id", getProductById);

router.put("/update/:id",isAuthenticated,isAuthorized, updateProduct);

router.delete("/delete/:id",isAuthenticated,isAuthorized, deleteProduct);

export default router;