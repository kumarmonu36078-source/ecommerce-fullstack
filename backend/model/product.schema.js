import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
    },
    slug: {
      type: String,
      lowercase: true,
    },
    price: {
      type: Number,
      required: true,
    },
    salePrice: {
      type: Number,
      default: 0,
    },
    stock: {
      type: Number,
      default: 0,
    },
    category: {
      type: String,
      required: true,
    },
    sizes: [
      {
        type: String, // E.g., ['S', 'M', 'L']
      },
    ],
    colors: [
      {
        type: String, // E.g., ['Black', 'White', 'Blue']
      },
    ],
    mainImage: [
      {
        type: String, // Cloudinary URL Array
      },
    ],
    galleryImages: [
      {
        type: String, // Cloudinary URLs Array
      },
    ],
    shortDescription: {
      type: String,
      required: true,
    },

    longDescription: {
      type: String,
      required: true,
    },
    rating: {
      rate: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
  },
  { timestamps: true }, // CreatedAt aur UpdatedAt automatically add kar dega
);

export const Product = mongoose.model("Product", productSchema);
