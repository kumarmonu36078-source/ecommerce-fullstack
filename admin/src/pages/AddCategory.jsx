import React, { useState } from "react";
import { useForm } from "react-hook-form";

const AddCategory = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("title", data.title);
      formData.append("isPublic", data.isPublic);
      formData.append("image", data.image[0]);

      const response = await fetch(`${import.meta.env.VITE_API_URL}/categories/add`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      console.log(result);

      if (response.ok) {
        alert("Category Added Successfully");

        reset();
        setPreview(null);
      } else {
        alert(result.message || "Something went wrong");
      }
    } catch (error) {
      console.log(error);
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="card shadow bg-secondary text-white border-0">
        <div className="card-header">
          <h4>Add Category</h4>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
            {/* Title */}

            <div className="mb-3">
              <label className="form-label">Category Title</label>

              <input
                type="text"
                className={`form-control ${errors.title ? "is-invalid" : ""}`}
                placeholder="Enter Category Title"
                {...register("title", {
                  required: "Title is required",
                })}
              />

              {errors.title && (
                <div className="invalid-feedback">{errors.title.message}</div>
              )}
            </div>

            {/* Image */}

            <div className="mb-3">
              <label className="form-label">Category Image</label>

              <input
                type="file"
                accept="image/*"
                className={`form-control ${errors.image ? "is-invalid" : ""}`}
                {...register("image", {
                  required: "Image is required",
                  onChange: (e) => handleImageChange(e),
                })}
              />

              {errors.image && (
                <div className="invalid-feedback">{errors.image.message}</div>
              )}

              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="mt-3 rounded border"
                  width="150"
                  height="150"
                  style={{ objectFit: "cover" }}
                />
              )}
            </div>

            {/* Public */}

            <div className="form-check form-switch mb-4">
              <input
                className="form-check-input"
                type="checkbox"
                id="isPublic"
                {...register("isPublic")}
              />

              <label className="form-check-label" htmlFor="isPublic">
                Public Category
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Uploading..." : "Add Category"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCategory;
