import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import DescriptionEditor from "../components/DescriptionEditor";

const productSchema = z.object({
  title: z.string().min(3, "Title is required"),
  slug: z.string().min(3, "Slug is required"),
  shortDescription: z.string().min(5, "Short description is required"),

  longDescription: z.string().min(5, "Long description is required"),
  price: z.coerce.number().positive("Price must be greater than 0"),
  salePrice: z.coerce.number().nonnegative(),
  stock: z.coerce.number().int().nonnegative(),
  category: z.string().min(1, "Category is required"),
  sizes: z.array(z.string()).min(1, "At least one size is required"),
  colors: z.array(z.string()).min(1, "At least one color is required"),
  mainImage: z
    .any()
    .refine(
      (val) => val && val.length > 0,
      "At least one main image is required",
    ),
  galleryImages: z
    .any()
    .refine(
      (val) => val && val.length > 0,
      "At least one gallery image is required",
    ),
});

export default function AddProductForm() {
  // Main Images States
  const [previewImages, setPreviewImages] = useState([]);
  const [selectedImages, setSelectedImages] = useState([]);

  // Gallery Images States
  const [previewGalleryImages, setPreviewGalleryImages] = useState([]);
  const [selectedGalleryImages, setSelectedGalleryImages] = useState([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      title: "",
      slug: "",
      shortDescription: "",
      longDescription: "",
      price: "",
      salePrice: "",
      stock: "",
      category: "",
      sizes: [],
      colors: [],
      mainImage: [],
      galleryImages: [],
    },
  });

  const generateSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  // --- Main Image Handlers ---
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedImages(files);
    setValue("mainImage", files, { shouldValidate: true });

    const previews = files.map((file) => ({
      file: file,
      url: URL.createObjectURL(file),
    }));
    setPreviewImages(previews);
  };

  const deleteImage = (index) => {
    const updatedImages = selectedImages.filter((_, i) => i !== index);
    const updatedPreview = previewImages.filter((_, i) => i !== index);

    setSelectedImages(updatedImages);
    setPreviewImages(updatedPreview);
    setValue("mainImage", updatedImages, { shouldValidate: true });
  };

  const clearImages = () => {
    setSelectedImages([]);
    setPreviewImages([]);
    setValue("mainImage", [], { shouldValidate: true });
  };

  // --- Gallery Images Handlers ---
  const handleGalleryImageChange = (e) => {
    const files = Array.from(e.target.files);
    const updatedFiles = [...selectedGalleryImages, ...files];

    setSelectedGalleryImages(updatedFiles);
    setValue("galleryImages", updatedFiles, { shouldValidate: true });

    const newPreviews = files.map((file) => ({
      file: file,
      url: URL.createObjectURL(file),
    }));
    setPreviewGalleryImages((prev) => [...prev, ...newPreviews]);
  };

  const deleteGalleryImage = (index) => {
    const updatedGallery = selectedGalleryImages.filter((_, i) => i !== index);
    const updatedPreview = previewGalleryImages.filter((_, i) => i !== index);

    setSelectedGalleryImages(updatedGallery);
    setPreviewGalleryImages(updatedPreview);
    setValue("galleryImages", updatedGallery, { shouldValidate: true });
  };

  const clearGalleryImages = () => {
    setSelectedGalleryImages([]);
    setPreviewGalleryImages([]);
    setValue("galleryImages", [], { shouldValidate: true });
  };

  // --- API SUBMIT HANDLER ---
  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      // 1. Text fields
      formData.append("title", data.title);
      formData.append("shortDescription", data.shortDescription);

      formData.append("longDescription", data.longDescription);
      formData.append("slug", data.slug);
      formData.append("price", data.price);
      formData.append("salePrice", data.salePrice);
      formData.append("stock", data.stock);
      formData.append("category", data.category);

      // 2. Arrays
      data.sizes.forEach((size) => formData.append("sizes", size));
      data.colors.forEach((color) => formData.append("colors", color));

      // 3. Main Images (Fixed Field Name to 'mainImage')
      if (selectedImages.length > 0) {
        selectedImages.forEach((file) => {
          formData.append("mainImage", file);
        });
      }

      // 4. Gallery Images
      if (selectedGalleryImages.length > 0) {
        selectedGalleryImages.forEach((file) => {
          formData.append("galleryImages", file);
        });
      }

      // 5. API Call
      const response = await fetch(`${import.meta.env.VITE_API_URL}/products/add`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        console.log("Response Result:", result);
        alert("Product Added Successfully!");
      } else {
        alert("Failed to add product: " + (result.message || "Error occurred"));
      }
    } catch (error) {
      console.error("API Error:", error);
      alert("Error submitting data to server");
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow bg-secondary text-white">
        <div className="card-header bg-secondary border-bottom">
          <h3>Add Product</h3>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label>Title</label>

              <input
                className="form-control"
                {...register("title", {
                  onChange: (e) => {
                    const slug = generateSlug(e.target.value);

                    setValue("slug", slug, {
                      shouldValidate: true,
                    });
                  },
                })}
              />

              <small className="text-danger">{errors.title?.message}</small>
            </div>

            <div className="mb-3">
              <label>Slug</label>

              <input
                type="text"
                className="form-control"
                placeholder="product-slug"
                {...register("slug")}
                readOnly
              />

              <small className="text-danger">{errors.slug?.message}</small>
            </div>

            {/* SHORT DESCRIPTION */}
            <div className="mb-3">
              <label className="mb-2">Short Description</label>

              <textarea
                rows="4"
                className="form-control"
                placeholder="Enter short product description"
                {...register("shortDescription")}
              />

              <small className="text-danger">
                {errors.shortDescription?.message}
              </small>
            </div>

            {/* LONG DESCRIPTION */}
            <div className="mb-3">
              <label className="mb-2">Long Description</label>

              <DescriptionEditor
                value=""
                onChange={(html) => {
                  setValue("longDescription", html, {
                    shouldValidate: true,
                  });
                }}
              />

              <small className="text-danger">
                {errors.longDescription?.message}
              </small>
            </div>

            <div className="row">
              <div className="col-md-4 mb-3">
                <label>Price</label>
                <input
                  type="number"
                  className="form-control"
                  {...register("price")}
                />
                <small className="text-danger">{errors.price?.message}</small>
              </div>

              <div className="col-md-4 mb-3">
                <label>Sale Price</label>
                <input
                  type="number"
                  className="form-control"
                  {...register("salePrice")}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label>Stock</label>
                <input
                  type="number"
                  className="form-control"
                  {...register("stock")}
                />
              </div>
            </div>

            <div className="mb-3">
              <label>Category</label>
              <select className="form-select" {...register("category")}>
                <option value="">Select Category</option>
                <option>Clothing</option>
                <option>Shoes</option>
                <option>Electronics</option>
              </select>
              <small className="text-danger">{errors.category?.message}</small>
            </div>

            <div className="mb-3">
              <label>Sizes</label>
              <div>
                <label>
                  <input type="checkbox" value="S" {...register("sizes")} /> S
                </label>
                <label className="ms-3">
                  <input type="checkbox" value="M" {...register("sizes")} /> M
                </label>
                <label className="ms-3">
                  <input type="checkbox" value="L" {...register("sizes")} /> L
                </label>
                <label className="ms-3">
                  <input type="checkbox" value="XL" {...register("sizes")} /> XL
                </label>
              </div>
              <small className="text-danger">{errors.sizes?.message}</small>
            </div>

            <div className="mb-3">
              <label>Colors</label>
              <div>
                <label>
                  <input
                    type="checkbox"
                    value="Black"
                    {...register("colors")}
                  />{" "}
                  Black
                </label>
                <label className="ms-3">
                  <input
                    type="checkbox"
                    value="White"
                    {...register("colors")}
                  />{" "}
                  White
                </label>
                <label className="ms-3">
                  <input type="checkbox" value="Blue" {...register("colors")} />{" "}
                  Blue
                </label>
                <label className="ms-3">
                  <input type="checkbox" value="Red" {...register("colors")} />{" "}
                  Red
                </label>
              </div>
              <small className="text-danger">{errors.colors?.message}</small>
            </div>

            {/* MAIN IMAGE UPLOADER */}
            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center">
                <label>Main Product Images</label>
                {previewImages.length > 0 && (
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={clearImages}
                  >
                    Clear All
                  </button>
                )}
              </div>

              <input
                type="file"
                multiple
                accept="image/*"
                className="form-control"
                onChange={handleImageChange}
              />
              <small className="text-danger">{errors.mainImage?.message}</small>
            </div>

            {/* MAIN IMAGE PREVIEW */}
            <div className="row">
              {previewImages.map((img, index) => (
                <div className="col-md-3 mb-3" key={index}>
                  <div className="card shadow-sm text-dark">
                    <img
                      src={img.url}
                      alt="preview"
                      className="card-img-top"
                      style={{
                        height: "180px",
                        objectFit: "cover",
                      }}
                    />
                    <div className="card-body p-2">
                      <button
                        type="button"
                        className="btn btn-danger btn-sm w-100"
                        onClick={() => deleteImage(index)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <hr className="my-4" />

            {/* GALLERY IMAGES UPLOADER */}
            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center">
                <label>Product Gallery Images (Multiple)</label>
                {previewGalleryImages.length > 0 && (
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={clearGalleryImages}
                  >
                    Clear All Gallery
                  </button>
                )}
              </div>

              <input
                type="file"
                multiple
                accept="image/*"
                className="form-control"
                onChange={handleGalleryImageChange}
              />
              <small className="text-danger">
                {errors.galleryImages?.message}
              </small>
            </div>

            {/* GALLERY IMAGE PREVIEW */}
            <div className="row">
              {previewGalleryImages.map((img, index) => (
                <div className="col-md-3 mb-3" key={index}>
                  <div className="card shadow-sm text-dark">
                    <img
                      src={img.url}
                      alt="gallery preview"
                      className="card-img-top"
                      style={{
                        height: "180px",
                        objectFit: "cover",
                      }}
                    />
                    <div className="card-body p-2">
                      <button
                        type="button"
                        className="btn btn-danger btn-sm w-100"
                        onClick={() => deleteGalleryImage(index)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <button className="btn btn-primary w-100">Add Product</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
