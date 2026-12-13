import React, { useState, useEffect } from "react";
import { useParams } from "react-router";
import BreadCram from "../components/BreadCram";
import { apiUrl } from "../api.js";

function DetailPage() {
  const { slug } = useParams();

  const [product, setProduct] = useState({});
  const [quantity, setQuantity] = useState(1);

  // ==========================================
  // GET SINGLE PRODUCT BY SLUG
  // ==========================================
  useEffect(() => {
    const getProductBySlug = async () => {
      try {
        const res = await fetch(apiUrl(`/products/slug/${slug}`));

        if (!res.ok) {
          throw new Error("Product fetch failed");
        }

        const data = await res.json();

        console.log("Single Product:", data);

        setProduct(data);
      } catch (error) {
        console.log("Product Fetch Error:", error);
      }
    };

    getProductBySlug();
  }, [slug]);

  // ==========================================
  // MAIN IMAGE + GALLERY IMAGES
  // ==========================================
  const images = [
    ...(product.mainImage || []),
    ...(product.galleryImages || []),
  ];

  return (
    <>
      <BreadCram />

      <div className="container-fluid pb-5">
        <div className="row px-xl-5">
          {/* ==========================================
              PRODUCT IMAGES
          ========================================== */}
          <div className="col-lg-5 mb-30">
            <div
              id="product-carousel"
              className="carousel slide product-carousel"
              data-ride="carousel"
            >
              <div className="carousel-inner bg-light product-carousel-inner">
                {images.length > 0 ? (
                  images.map((image, index) => (
                    <div
                      key={index}
                      className={`carousel-item product-carousel-item ${
                        index === 0 ? "active" : ""
                      }`}
                    >
                      <img
                        src={image}
                        className="product-detail-image"
                        alt={`${product.title || "Product"} ${index + 1}`}
                      />
                    </div>
                  ))
                ) : (
                  <div className="carousel-item active product-carousel-item">
                    <div className="no-product-image">No Image Available</div>
                  </div>
                )}
              </div>

              {images.length > 1 && (
                <>
                  <a
                    className="carousel-control-prev"
                    href="#product-carousel"
                    data-slide="prev"
                  >
                    <i className="fa fa-2x fa-angle-left text-dark"></i>
                  </a>

                  <a
                    className="carousel-control-next"
                    href="#product-carousel"
                    data-slide="next"
                  >
                    <i className="fa fa-2x fa-angle-right text-dark"></i>
                  </a>
                </>
              )}
            </div>
          </div>

          {/* ==========================================
              PRODUCT DETAILS
          ========================================== */}
          <div className="col-lg-7 h-auto mb-30">
            <div className="h-100 bg-light p-30">
              {/* Product Title */}
              <h3>{product.title}</h3>

              {/* Rating */}
              <div className="d-flex mb-3">
                <div className="text-primary mr-2">
                  <small className="fas fa-star"></small>
                  <small className="fas fa-star"></small>
                  <small className="fas fa-star"></small>
                  <small className="fas fa-star-half-alt"></small>
                  <small className="far fa-star"></small>
                </div>

                <small className="pt-1">(99 Reviews)</small>
              </div>

              {/* Price */}
              <div className="d-flex align-items-center mb-4">
                {product.salePrice ? (
                  <>
                    <h3 className="font-weight-semi-bold mb-0 mr-3">
                      ₹{product.salePrice}
                    </h3>

                    <h5 className="text-muted mb-0">
                      <del>₹{product.price}</del>
                    </h5>
                  </>
                ) : (
                  <h3 className="font-weight-semi-bold mb-0">
                    ₹{product.price}
                  </h3>
                )}
              </div>

              {/* Short Description */}
              <p className="mb-4">{product.shortDescription}</p>

              {/* ==========================================
                  SIZES
              ========================================== */}

              {product.sizes?.length > 0 && (
                <div className="d-flex mb-3">
                  <strong className="text-dark mr-3">Sizes:</strong>

                  <form>
                    {product.sizes.map((size, index) => (
                      <div
                        key={index}
                        className="custom-control custom-radio custom-control-inline"
                      >
                        <input
                          type="radio"
                          className="custom-control-input"
                          id={`size-${index}`}
                          name="size"
                          value={size}
                        />

                        <label
                          className="custom-control-label"
                          htmlFor={`size-${index}`}
                        >
                          {size}
                        </label>
                      </div>
                    ))}
                  </form>
                </div>
              )}

              {/* ==========================================
                  COLORS
              ========================================== */}

              {product.colors?.length > 0 && (
                <div className="d-flex mb-4">
                  <strong className="text-dark mr-3">Colors:</strong>

                  <form>
                    {product.colors.map((color, index) => (
                      <div
                        key={index}
                        className="custom-control custom-radio custom-control-inline"
                      >
                        <input
                          type="radio"
                          className="custom-control-input"
                          id={`color-${index}`}
                          name="color"
                          value={color}
                        />

                        <label
                          className="custom-control-label"
                          htmlFor={`color-${index}`}
                        >
                          {color}
                        </label>
                      </div>
                    ))}
                  </form>
                </div>
              )}

              {/* ==========================================
                  QUANTITY
              ========================================== */}

              <div className="d-flex align-items-center mb-4 pt-2">
                <div
                  className="input-group quantity mr-3"
                  style={{ width: "130px" }}
                >
                  {/* Minus */}
                  <div className="input-group-btn">
                    <button
                      type="button"
                      className="btn btn-primary btn-minus"
                      onClick={() =>
                        setQuantity((prev) => (prev > 1 ? prev - 1 : 1))
                      }
                    >
                      <i className="fa fa-minus"></i>
                    </button>
                  </div>

                  {/* Quantity */}
                  <input
                    type="text"
                    className="form-control bg-secondary border-0 text-center"
                    value={quantity}
                    readOnly
                  />

                  {/* Plus */}
                  <div className="input-group-btn">
                    <button
                      type="button"
                      className="btn btn-primary btn-plus"
                      onClick={() => setQuantity((prev) => prev + 1)}
                    >
                      <i className="fa fa-plus"></i>
                    </button>
                  </div>
                </div>

                {/* Add To Cart */}
                <button type="button" className="btn btn-primary px-3">
                  <i className="fa fa-shopping-cart mr-1"></i>
                  Add To Cart
                </button>
              </div>

              {/* ==========================================
                  STOCK
              ========================================== */}

              <div className="mb-3">
                <strong>Stock: </strong>

                {product.stock > 0 ? (
                  <span className="text-success">
                    {product.stock} Available
                  </span>
                ) : (
                  <span className="text-danger">Out Of Stock</span>
                )}
              </div>

              {/* ==========================================
                  SHARE
              ========================================== */}

              <div className="d-flex pt-2">
                <strong className="text-dark mr-2">Share on:</strong>

                <div className="d-inline-flex">
                  <a className="text-dark px-2" href="#">
                    <i className="fab fa-facebook-f"></i>
                  </a>

                  <a className="text-dark px-2" href="#">
                    <i className="fab fa-twitter"></i>
                  </a>

                  <a className="text-dark px-2" href="#">
                    <i className="fab fa-linkedin-in"></i>
                  </a>

                  <a className="text-dark px-2" href="#">
                    <i className="fab fa-pinterest"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ==========================================
            TABS
        ========================================== */}

        <div className="row px-xl-5">
          <div className="col">
            <div className="bg-light p-30">
              {/* Tab Buttons */}
              <div className="nav nav-tabs mb-4">
                <a
                  className="nav-item nav-link text-dark active"
                  data-toggle="tab"
                  href="#tab-pane-1"
                >
                  Description
                </a>

                <a
                  className="nav-item nav-link text-dark"
                  data-toggle="tab"
                  href="#tab-pane-2"
                >
                  Information
                </a>

                <a
                  className="nav-item nav-link text-dark"
                  data-toggle="tab"
                  href="#tab-pane-3"
                >
                  Reviews (0)
                </a>
              </div>

              <div className="tab-content">
                {/* ==========================================
                    LONG DESCRIPTION
                ========================================== */}

                <div className="tab-pane fade show active" id="tab-pane-1">
                  <h4 className="mb-3">Product Description</h4>

                  <div
                    className="product-description"
                    dangerouslySetInnerHTML={{
                      __html: product.longDescription || "",
                    }}
                  />
                </div>

                {/* ==========================================
                    INFORMATION
                ========================================== */}

                <div className="tab-pane fade" id="tab-pane-2">
                  <h4 className="mb-3">Additional Information</h4>

                  <div className="row">
                    <div className="col-md-6">
                      <ul className="list-group list-group-flush">
                        <li className="list-group-item px-0">
                          <strong>Category:</strong> {product.category || "N/A"}
                        </li>

                        <li className="list-group-item px-0">
                          <strong>Stock:</strong> {product.stock ?? "N/A"}
                        </li>
                      </ul>
                    </div>

                    <div className="col-md-6">
                      <ul className="list-group list-group-flush">
                        <li className="list-group-item px-0">
                          <strong>Available Sizes:</strong>{" "}
                          {product.sizes?.length
                            ? product.sizes.join(", ")
                            : "N/A"}
                        </li>

                        <li className="list-group-item px-0">
                          <strong>Available Colors:</strong>{" "}
                          {product.colors?.length
                            ? product.colors.join(", ")
                            : "N/A"}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* ==========================================
                    REVIEWS
                ========================================== */}

                <div className="tab-pane fade" id="tab-pane-3">
                  <div className="row">
                    <div className="col-md-6">
                      <h4 className="mb-4">Reviews for "{product.title}"</h4>

                      <p>No reviews available yet.</p>
                    </div>

                    {/* Review Form */}
                    <div className="col-md-6">
                      <h4 className="mb-4">Leave a review</h4>

                      <small>
                        Your email address will not be published. Required
                        fields are marked *
                      </small>

                      {/* Rating */}
                      <div className="d-flex my-3">
                        <p className="mb-0 mr-2">Your Rating * :</p>

                        <div className="text-primary">
                          <i className="far fa-star"></i>
                          <i className="far fa-star"></i>
                          <i className="far fa-star"></i>
                          <i className="far fa-star"></i>
                          <i className="far fa-star"></i>
                        </div>
                      </div>

                      <form>
                        {/* Review */}
                        <div className="form-group">
                          <label htmlFor="message">Your Review *</label>

                          <textarea
                            id="message"
                            cols="30"
                            rows="5"
                            className="form-control"
                          ></textarea>
                        </div>

                        {/* Name */}
                        <div className="form-group">
                          <label htmlFor="name">Your Name *</label>

                          <input
                            type="text"
                            className="form-control"
                            id="name"
                          />
                        </div>

                        {/* Email */}
                        <div className="form-group">
                          <label htmlFor="email">Your Email *</label>

                          <input
                            type="email"
                            className="form-control"
                            id="email"
                          />
                        </div>

                        {/* Submit */}
                        <div className="form-group mb-0">
                          <input
                            type="submit"
                            value="Leave Your Review"
                            className="btn btn-primary px-3"
                          />
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default DetailPage;