import { Product } from "../model/product.schema.js";

// CREATE PRODUCT
export const createNewProduct = async (req, res) => {
  try {
    const data = { ...req.body };

    if (req.files && req.files.mainImage) {
      data.mainImage = req.files.mainImage.map((file) => file.path);
    }

    if (req.files && req.files.galleryImages) {
      data.galleryImages = req.files.galleryImages.map((file) => file.path);
    }

    console.log("Final Product Data to Save:", data);

    const newProduct = await Product.create(data);

    res.status(201).json({
      message: "Product created successfully",
      data: newProduct,
    });
  } catch (error) {
    console.error("Create Product Error:", error);
    res.status(500).json({ 
      message: "Error creating product", 
      error: error.message || error 
    });
  }
};

// GET ALL PRODUCTS
export const getAllProduct = async (req, res) => {
  try {
    const allProducts = await Product.find();
    res.status(200).json(allProducts);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products", error });
  }
};

// GET PRODUCT BY ID
export const getProductById = async (req, res) => {
  try {
    const singleProduct = await Product.findById(req.params.id);
    if (!singleProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(singleProduct);
  } catch (error) {
    res.status(500).json({ message: "Error fetching product", error });
  }
};

// GET PRODUCT BY SLUG
// GET PRODUCT BY SLUG
export const getProductBySlug = async (req, res) => {
  try {
    const singleProduct = await Product.findOne({
      slug: req.params.slug,
    });

    if (!singleProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(singleProduct);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching product",
      error: error.message,
    });
  }
};
// UPDATE PRODUCT
export const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: "Error updating product", error });
  }
};

// DELETE PRODUCT
export const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product", error });
  }
};