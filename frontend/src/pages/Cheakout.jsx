import React, { useState } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
// Backend API URL
const API_URL = "http://localhost:7000";

import { useCart } from "../context/CartProvider";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(
  "pk_test_51UcldnQtyL5c6vRokHmATvA8bycvb7K5JBMKufioOuhfYghrhLsUi48FkBAmnkQqD8rAhD6b0LjuqidOr8Yr3voo00vFZmLWoK",
);

// ===============================
// CUSTOMER VALIDATION
// ===============================

const customerSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required"),
  email: z.string().trim().email("Invalid email address"),
  mobile: z.string().min(10, "Enter valid mobile number"),
  address: z.string().trim().min(1, "Address is required"),
  country: z.string().min(1, "Country is required"),
  city: z.string().trim().min(1, "City is required"),
  state: z.string().trim().min(1, "State is required"),
  zipCode: z.string().min(6, "Enter valid ZIP code"),
});

// ===============================
// PAYMENT VALIDATION
// ===============================

const paymentSchema = z.object({
  paymentMethod: z.string().min(1, "Please select payment method"),
});

// Countries

const COUNTRIES = [
  "India",
  "United States",
  "Afghanistan",
  "Albania",
  "Algeria",
];

// Backend URL
// const API_URL = "http://localhost:7000/users/update"; // Replace with your backend URL

export default function Cheakout() {
  const { cart } = useCart();

  // Customer ID State
  const [customerId, setCustomerId] = useState(null);

  // Shipping
  const shipping = 10;

  // Subtotal
  const subtotal = cart.reduce(
    (total, item) => total + (item.salePrice || item.price) * item.quantity,
    0,
  );

  // Grand Total
  const total = subtotal + shipping;

  // ===============================
  // REACT HOOK FORM
  // ===============================

  const {
    register,
    handleSubmit,
    getValues,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm({
    // IMPORTANT: Only customer validation
    resolver: zodResolver(customerSchema),

    defaultValues: {
      fullName: "",
      email: "",
      mobile: "",
      address: "",
      country: "India",
      city: "",
      state: "",
      zipCode: "",
      paymentMethod: "",
    },
  });

  // ===============================
  // STEP 1: SAVE CUSTOMER INFORMATION
  // ===============================

  const onInformationSubmit = async (data) => {
    try {
      if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
      }

      const items = cart.map((item) => ({
        productId: item._id,
        title: item.title || item.name,
        quantity: item.quantity,
        unitPrice: item.salePrice || item.price,
      }));

      // Customer information + Cart items
      const payload = {
        fullName: data.fullName,
        email: data.email,
        mobile: data.mobile,
        address: data.address,
        country: data.country,
        city: data.city,
        state: data.state,
        zipCode: data.zipCode,
        items,
      };

      console.log("Sending Data:", payload);

      const response = await fetch("http://localhost:7000/users/user/update", {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "User update failed");
      }

      // Save customer ID
      const savedCustomerId = result.user?._id || result.user?.id;

      if (savedCustomerId) {
        setCustomerId(savedCustomerId);
      }

      console.log("Updated User:", result.user);

      alert("Customer information saved successfully!");
    } catch (error) {
      console.error("User Update Error:", error);
      alert(error.message || "Something went wrong!");
    }
  };

  // ===============================
  // STEP 2: PLACE ORDER
  // ===============================

  const onSubmit = async () => {
    try {
      // Check customer information
      if (!customerId) {
        alert("Please submit customer information first!");
        return;
      }

      // Check cart
      if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
      }

      // Validate only payment method
      const paymentResult = paymentSchema.safeParse({
        paymentMethod: getValues("paymentMethod"),
      });

      if (!paymentResult.success) {
        setError("paymentMethod", {
          type: "manual",
          message: "Please select payment method",
        });
        return;
      }

      clearErrors("paymentMethod");

      const paymentMethod = paymentResult.data.paymentMethod;

      // Separate Order Data
      const orderData = {
        customerId: customerId,
        paymentMethod: paymentMethod,
        products: cart.map((item) => ({
          productId: item._id,
          quantity: item.quantity,
        })),
        subtotal: subtotal,
        shipping: shipping,
        total: total,
      };

      console.log("Order Data:", orderData);

      // STRIPE PAYMENT
      if (paymentMethod === "stripe") {
        const items = cart.map((item) => ({
          productId: item._id,
          title: item.title || item.name,
          quantity: item.quantity,
          unitPrice: item.salePrice || item.price,
        }));

        const response = await fetch(`${API_URL}/payments/checkout/sessions`, {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ items }),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Stripe payment failed");
        }

        // Redirect to Stripe
        window.location.href = result.url;
        return;
      }

      // OTHER PAYMENT METHODS
      const response = await fetch(`${API_URL}/orders`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Order placement failed");
      }

      console.log("Order Created:", result.order);

      alert("Order placed successfully!");
    } catch (error) {
      console.error("Order Error:", error);
      alert(error.message || "Something went wrong!");
    }
  };

  // ===============================
  // REUSABLE INPUT
  // ===============================

  const renderInput = (name, label, placeholder, type = "text") => (
    <div className="col-md-6 form-group" key={name}>
      <label>{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        className={`form-control ${errors[name] ? "is-invalid" : ""}`}
        {...register(name)}
      />

      {errors[name] && (
        <div className="invalid-feedback">{errors[name].message}</div>
      )}
    </div>
  );

  // ===============================
  // JSX
  // ===============================

  return (
    <div className="container-fluid">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="row px-xl-5">
          {/* BILLING ADDRESS */}

          <div className="col-lg-8">
            <h5 className="section-title position-relative text-uppercase mb-3">
              <span className="bg-secondary pr-3">Billing Address</span>
            </h5>

            <div className="bg-light p-30 mb-5">
              <div className="row">
                {renderInput("fullName", "Full Name", "Enter your full name")}

                {renderInput("email", "E-mail", "example@email.com", "email")}

                {renderInput("mobile", "Mobile No", "+91 9876543210")}

                {renderInput("address", "Address", "House No, Street, Area")}

                {/* COUNTRY */}

                <div className="col-md-6 form-group">
                  <label>Country</label>

                  <select
                    className={`custom-select ${
                      errors.country ? "is-invalid" : ""
                    }`}
                    {...register("country")}
                  >
                    {COUNTRIES.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>

                  {errors.country && (
                    <div className="invalid-feedback">
                      {errors.country.message}
                    </div>
                  )}
                </div>

                {renderInput("city", "City", "Enter your city")}

                {renderInput("state", "State", "Enter your state")}

                {renderInput("zipCode", "ZIP Code", "Enter ZIP code")}

                {/* SUBMIT INFORMATION */}

                <div className="col-12 mt-3">
                  <button
                    type="button"
                    onClick={handleSubmit(onInformationSubmit)}
                    disabled={isSubmitting}
                    className="btn btn-primary px-4 py-2"
                  >
                    {isSubmitting ? "Saving..." : "Submit Information"}
                  </button>

                  {customerId && (
                    <p className="text-success mt-2 mb-0">
                      Customer information saved successfully!
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ORDER TOTAL */}

          <div className="col-lg-4">
            <h5 className="section-title position-relative text-uppercase mb-3">
              <span className="bg-secondary pr-3">Order Total</span>
            </h5>

            <div className="bg-light p-30 mb-5">
              {/* PRODUCTS */}

              <div className="border-bottom">
                <h6 className="mb-3">Products</h6>

                {cart.length > 0 ? (
                  cart.map((item) => (
                    <div
                      key={item._id}
                      className="d-flex justify-content-between align-items-center mb-3"
                    >
                      <div
                        className="text-truncate pr-2"
                        style={{ maxWidth: "65%" }}
                        title={item.title || item.name}
                      >
                        <p className="mb-0 text-truncate">
                          {item.title || item.name}
                        </p>

                        <small className="text-muted">
                          Qty: {item.quantity}
                        </small>
                      </div>

                      <p className="mb-0 font-weight-medium">
                        ₹
                        {(
                          (item.salePrice || item.price) * item.quantity
                        ).toFixed(2)}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-muted">Your cart is empty.</p>
                )}
              </div>

              {/* SUBTOTAL AND SHIPPING */}

              <div className="border-bottom pt-3 pb-2">
                <div className="d-flex justify-content-between mb-3">
                  <h6>Subtotal</h6>

                  <h6>₹{subtotal.toFixed(2)}</h6>
                </div>

                <div className="d-flex justify-content-between">
                  <h6 className="font-weight-medium">Shipping</h6>

                  <h6 className="font-weight-medium">₹{shipping.toFixed(2)}</h6>
                </div>
              </div>

              {/* GRAND TOTAL */}

              <div className="pt-2">
                <div className="d-flex justify-content-between mt-2">
                  <h5>Total</h5>

                  <h5>₹{total.toFixed(2)}</h5>
                </div>
              </div>
            </div>

            {/* PAYMENT METHOD */}

            <div className="mb-5">
              <h5 className="section-title position-relative text-uppercase mb-3">
                <span className="bg-secondary pr-3">Payment</span>
              </h5>

              <div className="bg-light p-30">
                {/* PAYPAL */}

                <div className="form-group">
                  <div className="custom-control custom-radio">
                    <input
                      type="radio"
                      className="custom-control-input"
                      id="stripe-payment"
                      value="stripe"
                      {...register("paymentMethod", {
                        onChange: () => clearErrors("paymentMethod"),
                      })}
                    />

                    <label
                      className="custom-control-label"
                      htmlFor="stripe-payment"
                    >
                      Stripe
                    </label>
                  </div>
                </div>

                {/* DIRECT CHECK */}

                <div className="form-group">
                  <div className="custom-control custom-radio">
                    <input
                      type="radio"
                      className="custom-control-input"
                      id="paytem-payment"
                      value="directcheck"
                      {...register("paymentMethod", {
                        onChange: () => clearErrors("paymentMethod"),
                      })}
                    />

                    <label
                      className="custom-control-label"
                      htmlFor="paytem-payment"
                    >
                      Paytm
                    </label>
                  </div>
                </div>

                {/* BANK TRANSFER */}

                <div className="form-group mb-4">
                  <div className="custom-control custom-radio">
                    <input
                      type="radio"
                      className="custom-control-input"
                      id="banktransfer-payment"
                      value="banktransfer"
                      {...register("paymentMethod", {
                        onChange: () => clearErrors("paymentMethod"),
                      })}
                    />

                    <label
                      className="custom-control-label"
                      htmlFor="banktransfer-payment"
                    >
                      Bank Transfer
                    </label>
                  </div>
                </div>

                {/* PAYMENT ERROR */}

                {errors.paymentMethod && (
                  <p className="text-danger">{errors.paymentMethod.message}</p>
                )}

                {/* PLACE ORDER */}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-block btn-primary font-weight-bold py-3"
                >
                  {isSubmitting ? "Processing..." : "Place Order"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
