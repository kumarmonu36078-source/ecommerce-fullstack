import React, { useState, useEffect } from "react";
import { apiUrl } from "../api.js";

const renderStars = (rating) => {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(
        <small key={i} className="fa fa-star text-primary mr-1"></small>
      );
    } else if (rating >= i - 0.5) {
      stars.push(
        <small
          key={i}
          className="fa fa-star-half-alt text-primary mr-1"
        ></small>
      );
    } else {
      stars.push(
        <small key={i} className="far fa-star text-primary mr-1"></small>
      );
    }
  }

  return stars;
};

const FeaturedProducts = () => {
  const [featuredProduct, setFeatureProduct] = useState([]);

  useEffect(() => {
    const getAllProducts = async () => {
      try {
        const res = await fetch(apiUrl("/products"));
        const data = await res.json();
        const list = Array.isArray(data)
          ? data
          : data?.products || data?.data || [];
        setFeatureProduct(list);
      } catch (error) {
        console.error("Featured products fetch error:", error);
      }
    };

    getAllProducts();
  }, []);

  return (
    <div className="container-fluid pt-5 pb-3">
      <h2 className="section-title position-relative text-uppercase mx-xl-5 mb-4">
        <span className="bg-secondary pr-3">Featured Products</span>
      </h2>

      <div className="row px-xl-5">
        {featuredProduct.map((product) => (
          <div
            className="col-lg-3 col-md-4 col-sm-6 pb-1"
            key={product._id}
          >
            <div className="product-item bg-light mb-4">
              <div className="product-img position-relative overflow-hidden">
                <img
                  className="img-fluid w-100"
                  src={
                    Array.isArray(product.mainImage)
                      ? product.mainImage[0]?.url || product.mainImage[0]
                      : product.mainImage?.url || product.mainImage || ""
                  }
                  alt={product.title}
                />

                <div className="product-action">
                  <a className="btn btn-outline-dark btn-square" href="#">
                    <i className="fa fa-shopping-cart"></i>
                  </a>

                  <a className="btn btn-outline-dark btn-square" href="#">
                    <i className="far fa-heart"></i>
                  </a>

                  <a className="btn btn-outline-dark btn-square" href="#">
                    <i className="fa fa-sync-alt"></i>
                  </a>

                  <a className="btn btn-outline-dark btn-square" href="#">
                    <i className="fa fa-search"></i>
                  </a>
                </div>
              </div>

              <div className="text-center py-4">
                <a
                  className="h6 text-decoration-none text-truncate"
                  href="#"
                >
                  {product.title || "Product Name Goes Here"}
                </a>

                <div className="d-flex align-items-center justify-content-center mt-2">
                  <h5>₹{product.salePrice || product.price || 123}</h5>
                  {product.salePrice && product.price && (
                    <h6 className="text-muted ml-2">
                      <del>₹{product.price}</del>
                    </h6>
                  )}
                </div>

                <div className="d-flex align-items-center justify-content-center mb-1">
                  {renderStars(product.rating || 0)}
                  <small>(99)</small>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProducts;