
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const offerSchema = z.object({
  offerName: z
    .string()
    .trim()
    .min(3, "Offer name must be at least 3 characters"),

  discountType: z.enum(["percentage", "flat"]),

  discountValue: z.coerce
    .number()
    .min(1, "Discount must be at least 1")
    .max(100, "Maximum discount is 100"),

  description: z
    .string()
    .max(200, "Maximum 200 characters")
    .optional(),

  image: z
    .custom((file) => file instanceof FileList, "Invalid image")
    .refine((files) => files.length > 0, "Image is required")
    .refine(
      (files) => files[0]?.type.startsWith("image/"),
      "Please select an image file"
    )
    .refine(
      (files) => files[0]?.size <= 5 * 1024 * 1024,
      "Image size must be less than 5MB"
    ),
});

export default function AddOffer() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(offerSchema),
    defaultValues: {
      offerName: "",
      discountType: "percentage",
      discountValue: "",
      description: "",
    },
  });

  const discountType = watch("discountType");
  const selectedImage = watch("image")?.[0];

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      formData.append("offerName", data.offerName);
      formData.append("discountType", data.discountType);
      formData.append("discountValue", data.discountValue);
      formData.append("description", data.description || "");
      formData.append("image", data.image[0]);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/offerCards/add`,
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to create offer");
      }

      alert("Offer created successfully!");
      console.log(result.data);
      reset();
    } catch (error) {
      alert(error.message || "Something went wrong");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white py-3">
              <h4 className="mb-0">Add New Offer</h4>
            </div>

            <div className="card-body p-4">
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="mb-3">
                  <label className="form-label">Offer Name *</label>
                  <input
                    type="text"
                    className={`form-control ${
                      errors.offerName ? "is-invalid" : ""
                    }`}
                    placeholder="Enter offer name"
                    {...register("offerName")}
                  />
                  {errors.offerName && (
                    <div className="invalid-feedback">
                      {errors.offerName.message}
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label">Discount Type *</label>
                  <select
                    className="form-select"
                    {...register("discountType")}
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="flat">Flat Discount (₹)</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Discount Value ({discountType === "flat" ? "₹" : "%"}) *
                  </label>
                  <input
                    type="number"
                    className={`form-control ${
                      errors.discountValue ? "is-invalid" : ""
                    }`}
                    placeholder="Enter discount value"
                    {...register("discountValue")}
                  />
                  {errors.discountValue && (
                    <div className="invalid-feedback">
                      {errors.discountValue.message}
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className={`form-control ${
                      errors.description ? "is-invalid" : ""
                    }`}
                    rows="3"
                    placeholder="Enter offer description"
                    {...register("description")}
                  />
                  {errors.description && (
                    <div className="invalid-feedback">
                      {errors.description.message}
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  <label className="form-label">Offer Image *</label>
                  <input
                    type="file"
                    accept="image/*"
                    className={`form-control ${
                      errors.image ? "is-invalid" : ""
                    }`}
                    {...register("image")}
                  />

                  {errors.image && (
                    <div className="invalid-feedback">
                      {errors.image.message}
                    </div>
                  )}

                  {selectedImage && (
                    <img
                      src={URL.createObjectURL(selectedImage)}
                      alt="Offer preview"
                      className="img-thumbnail mt-3"
                      style={{
                        maxWidth: "200px",
                        maxHeight: "150px",
                        objectFit: "cover",
                      }}
                    />
                  )}

                  <small className="text-muted d-block mt-2">
                    Image format required. Maximum size: 5MB.
                  </small>
                </div>

                <div className="d-flex gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Saving..." : "Add Offer"}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => reset()}
                  >
                    Reset
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
