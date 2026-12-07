
import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";

import { useCart } from "../context/CartProvider";
import Breadcrumb from "../components/BreadCram";
import CartSummry from "../components/CartSummry";

function CartPage() {
  const {
    cart,
    removeFromCart,
    clearCart,
    incrementCartItemQuantity,
    decrementCartItemQuantity,
  } = useCart();

  // Selected Product IDs
  const [selectedIds, setSelectedIds] = useState([]);

  // Automatically select new products
  // Remove IDs of deleted products
  useEffect(() => {
    const cartIds = cart.map((item) => item._id);

    setSelectedIds((prev) => {
      const existingIds = prev.filter((id) =>
        cartIds.includes(id)
      );

      const newIds = cartIds.filter(
        (id) => !prev.includes(id)
      );

      if (
        existingIds.length === prev.length &&
        newIds.length === 0
      ) {
        return prev;
      }

      return [...existingIds, ...newIds];
    });
  }, [cart]);

  // Select / Unselect Single Product
  const handleSelectProduct = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((itemId) => itemId !== id)
        : [...prev, id]
    );
  };

  // Select All / Unselect All
  const handleSelectAll = () => {
    if (selectedIds.length === cart.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(cart.map((item) => item._id));
    }
  };

  // Calculate Selected Cart Summary
  const {
    selectedProducts,
    selectedItems,
    selectedTotalPrice,
  } = useMemo(() => {
    const selectedCart = cart.filter((item) =>
      selectedIds.includes(item._id)
    );

    return {
      selectedProducts: selectedCart.length,

      selectedItems: selectedCart.reduce(
        (total, item) =>
          total + Number(item.quantity || 1),
        0
      ),

      selectedTotalPrice: selectedCart.reduce(
        (total, item) =>
          total +
          Number(item.salePrice ?? item.price ?? 0) *
            Number(item.quantity || 1),
        0
      ),
    };
  }, [cart, selectedIds]);

  // Total Unique Products in Cart
  const totalProducts = cart.length;

  return (
    <>
      <Breadcrumb />

      <div className="container-fluid py-5">
        <div className="row px-xl-5">

          {/* CART PRODUCTS */}
          <div className="col-lg-8 table-responsive mb-5">

            <div className="d-flex justify-content-between align-items-center mb-4">

              <h4 className="font-weight-semi-bold">
                Shopping Cart ({totalProducts})
              </h4>

              {cart.length > 0 && (
                <button
                  className="btn btn-danger"
                  onClick={clearCart}
                >
                  <i className="fa fa-trash mr-2"></i>
                  Clear All
                </button>
              )}

            </div>

            {/* EMPTY CART */}
            {cart.length === 0 ? (
              <div className="bg-light text-center p-5">

                <i className="fa fa-shopping-cart fa-4x text-primary mb-3"></i>

                <h4>Your Cart is Empty!</h4>

                <p className="text-muted">
                  You haven't added any products yet.
                </p>

                <Link
                  to="/shop"
                  className="btn btn-primary"
                >
                  Continue Shopping
                </Link>

              </div>
            ) : (

              <table className="table table-bordered text-center mb-0">

                <thead className="bg-secondary text-dark">

                  <tr>
                    <th>
                      <input
                        type="checkbox"
                        checked={
                          cart.length > 0 &&
                          selectedIds.length === cart.length
                        }
                        onChange={handleSelectAll}
                      />
                    </th>

                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Remove</th>
                  </tr>

                </thead>

                <tbody className="align-middle">

                  {cart.map((item) => {

                    // Product Image
                    const image = Array.isArray(item.mainImage)
                      ? item.mainImage[0]
                      : item.mainImage;

                    // Product Price
                    const price = Number(
                      item.salePrice ?? item.price ?? 0
                    );

                    return (

                      <tr key={item._id}>

                        {/* SELECT PRODUCT */}
                        <td className="align-middle">

                          <input
                            type="checkbox"
                            checked={selectedIds.includes(item._id)}
                            onChange={() =>
                              handleSelectProduct(item._id)
                            }
                          />

                        </td>

                        {/* PRODUCT IMAGE + TITLE */}
                        <td className="align-middle">

                          <div className="d-flex align-items-center">

                            <img
                              src={image}
                              alt={item.title}
                              style={{
                                width: "70px",
                                height: "70px",
                                objectFit: "cover",
                              }}
                              className="mr-3"
                            />

                            <div className="text-left">

                              <Link
                                to={`/product/${item.slug}`}
                                className="text-dark font-weight-bold"
                              >
                                {item.title}
                              </Link>

                              <small className="d-block text-muted">
                                {item.category?.title ||
                                  item.category ||
                                  ""}
                              </small>

                            </div>

                          </div>

                        </td>

                        {/* PRICE */}
                        <td className="align-middle">

                          <h6 className="mb-0">
                            ₹{price}
                          </h6>

                          {item.salePrice && (
                            <small className="text-muted">
                              <del>₹{item.price}</del>
                            </small>
                          )}

                        </td>

                        {/* QUANTITY */}
                        <td className="align-middle">

                          <div className="d-flex align-items-center justify-content-center">

                            <button
                              type="button"
                              className="btn btn-sm btn-primary"
                              onClick={() =>
                                decrementCartItemQuantity(item)
                              }
                              disabled={item.quantity <= 1}
                            >
                              <i className="fa fa-minus"></i>
                            </button>

                            <span className="mx-3">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              className="btn btn-sm btn-primary"
                              onClick={() =>
                                incrementCartItemQuantity(item)
                              }
                            >
                              <i className="fa fa-plus"></i>
                            </button>

                          </div>

                        </td>

                        {/* SUBTOTAL */}
                        <td className="align-middle">

                          ₹{price * item.quantity}

                        </td>

                        {/* REMOVE PRODUCT */}
                        <td className="align-middle">

                          <button
                            type="button"
                            className="btn btn-sm btn-danger"
                            onClick={() =>
                              removeFromCart(item)
                            }
                          >
                            <i className="fa fa-times"></i>
                          </button>

                        </td>

                      </tr>

                    );

                  })}

                </tbody>

              </table>

            )}

          </div>

          {/* CART SUMMARY */}
          <CartSummry
            totalProducts={selectedProducts}
            totalItems={selectedItems}
            totalPrice={selectedTotalPrice}
          />

        </div>
      </div>
    </>
  );
}

export default CartPage;
