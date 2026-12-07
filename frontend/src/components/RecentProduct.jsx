
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartProvider";

const renderStars = (rating) => {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(
        <small key={i} className="fa fa-star text-primary mr-1"></small>
      );
    } else if (rating >= i - 0.5) {
      stars.push(
        <small key={i} className="fa fa-star-half-alt text-primary mr-1"></small>
      );
    } else {
      stars.push(
        <small key={i} className="far fa-star text-primary mr-1"></small>
      );
    }
  }

  return stars;
};

const FeaturedProducts = ({ products }) => {

  const { addToCart } = useCart();

  return (
    <div className="container-fluid pt-5 pb-3">

      <h2 className="section-title position-relative text-uppercase mx-xl-5 mb-4">
        <span className="bg-secondary pr-3">
          Recent Products
        </span>
      </h2>

      <div className="row px-xl-5">

        {products?.map((product) => {

          const image = Array.isArray(product.mainImage)
            ? product.mainImage[0]
            : product.mainImage;

          return (

            <div
              className="col-lg-3 col-md-4 col-sm-6 pb-1"
              key={product._id}
            >

              <div className="product-item bg-light mb-4">

                <div className="product-img position-relative overflow-hidden">

                  <img
                    className="img-fluid w-100"
                    src={image}
                    alt={product.title}
                  />

                  <div className="product-action">

                    {/* ADD TO CART */}
                    <button
                      className="btn btn-outline-dark btn-square"
                      onClick={() => addToCart(product)}
                      disabled={product.stock <= 0}
                    >
                      <i className="fa fa-shopping-cart"></i>
                    </button>

                    <a className="btn btn-outline-dark btn-square" href="#">
                      <i className="far fa-heart"></i>
                    </a>

                    <a className="btn btn-outline-dark btn-square" href="#">
                      <i className="fa fa-sync-alt"></i>
                    </a>

                    <Link
                      className="btn btn-outline-dark btn-square"
                      to={`/product/${product.slug}`}
                    >
                      <i className="fa fa-search"></i>
                    </Link>

                  </div>

                </div>

                <div className="text-center py-4">

                  <Link
                    className="h6 text-decoration-none text-dark d-block px-2 product-title"
                    to={`/product/${product.slug}`}
                  >
                    {product.title}
                  </Link>

                  <div className="d-flex align-items-center justify-content-center mt-2">

                    <h5>
                      ₹{product.salePrice || product.price}
                    </h5>

                    {product.salePrice && (
                      <h6 className="text-muted ml-2">
                        <del>₹{product.price}</del>
                      </h6>
                    )}

                  </div>

                  <div className="d-flex align-items-center justify-content-center mb-1">

                    {renderStars(product.rating)}

                    <small>(99)</small>

                  </div>

                </div>

              </div>

            </div>

          );
        })}

      </div>
    </div>
  );
};

export default FeaturedProducts;
