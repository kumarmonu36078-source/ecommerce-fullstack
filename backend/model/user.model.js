import mongoose from "mongoose";

// ===============================
// ADDRESS
// ===============================

const addressSchema = new mongoose.Schema({
  street: {
    type: String,
  },

  city: {
    type: String,
  },

  state: {
    type: String,
  },

  zipCode: {
    type: String,
  },
});


// ===============================
// PAYMENT
// ===============================

const PaymentSchema = new mongoose.Schema({
  cardNumber: {
    type: String,
  },

  expirationDate: {
    type: String,
  },

  cvv: {
    type: String,
  },
});


// ===============================
// USER
// ===============================

const UserSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    phoneNumber: {
      type: String,
    },

    avatar: {
      type: String,
    },

    role: {
      type: String,
      enum: ["customer", "admin", "moderator"],
      default: "customer",
    },

    address: {
      type: addressSchema,
    },

    payment: {
      type: PaymentSchema,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    wishlist: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
    ],

    cart: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
    ],
  },

  {
    timestamps: true,
  }
);


// ===============================
// MODEL
// ===============================

const User =
  mongoose.models.User ||
  mongoose.model("User", UserSchema);


// ===============================
// EXPORT
// ===============================

export default User;