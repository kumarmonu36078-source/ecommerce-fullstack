
import React from "react";
import { Link } from "react-router-dom";


function CartSummry({
  totalProducts,
  totalItems,
  totalPrice,
}) {
  return (
    <div className="col-lg-4 mb-5">

      <div className="bg-light p-4">

        <h4 className="font-weight-semi-bold mb-4">
          Cart Summary
        </h4>

        {/* SELECTED PRODUCTS */}
        <div className="d-flex justify-content-between mb-3">

          <h6>Selected Products</h6>

          <h6>{totalProducts}</h6>

        </div>

        {/* TOTAL QUANTITY */}
        <div className="d-flex justify-content-between mb-3">

          <h6>Total Quantity</h6>

          <h6>{totalItems}</h6>

        </div>

        <hr />

        {/* SUBTOTAL */}
        <div className="d-flex justify-content-between mb-3">

          <h6>Subtotal</h6>

          <h6>
            ₹{totalPrice.toLocaleString("en-IN")}
          </h6>

        </div>

        {/* SHIPPING */}
        <div className="d-flex justify-content-between mb-3">

          <h6>Shipping</h6>

          <h6>Free</h6>

        </div>

        <hr />

        {/* FINAL TOTAL */}
        <div className="d-flex justify-content-between mb-4">

          <h5>Total</h5>

          <h5>
            ₹{totalPrice.toLocaleString("en-IN")}
          </h5>

        </div>

        {/* CHECKOUT */}
        <Link to="/cheakout"
          className="btn btn-primary btn-block py-3"
          disabled={totalProducts === 0}
        >
          Proceed To Checkout
        </Link>

      </div>

    </div>
  );
}

export default CartSummry;
