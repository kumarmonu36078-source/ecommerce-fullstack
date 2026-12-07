
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartProvider";

const ProductGrid = ({ products = [] }) => {
  const { addToCart } = useCart();

  return (
    <div className="row">
      {products.map((product) => {
        const image = Array.isArray(product.mainImage)
          ? product.mainImage[0]
          : product.mainImage;

        return (
          <div
            className="col-lg-4 col-md-6 col-sm-6 pb-1"
            key={product._id}
          >
            <div className="product-item bg-light mb-4">

              <div className="product-img position-relative overflow-hidden">
                <img
                  className="img-fluid w-100"
                  src={image || "/placeholder.png"}
                  alt={product.title}
                  style={{
                    height: "250px",
                    objectFit: "cover",
                  }}
                />

                <div className="product-action">
                  <button
                    className="btn btn-outline-dark btn-square"
                    onClick={() => addToCart(product)}
                    disabled={product.stock <= 0}
                  >
                    <i className="fa fa-shopping-cart"></i>
                  </button>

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
                  className="h6 text-decoration-none text-dark"
                  to={`/product/${product.slug}`}
                >
                  {product.title}
                </Link>

                <div className="d-flex align-items-center justify-content-center mt-2">
                  <h5>
                    ₹{product.salePrice || product.price}
                  </h5>

                  {product.salePrice > 0 && (
                    <h6 className="text-muted ml-2">
                      <del>₹{product.price}</del>
                    </h6>
                  )}
                </div>

              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductGrid;
