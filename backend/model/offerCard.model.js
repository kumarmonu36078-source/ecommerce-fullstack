
import mongoose from "mongoose";

const offerCardSchema = new mongoose.Schema(
  {
    offerName: {
      type: String,
      required: true,
      trim: true,
    },
    discountType: {
      type: String,
      enum: ["percentage", "flat"],
      required: true,
    },
    discountValue: {
      type: Number,
      required: true,
      min: 1,
    },
    description: {
      type: String,
      default: "",
    },
    image: {
      public_id: String,
      secure_url: String,
    },
  },
  { timestamps: true }
);

const offerCard = mongoose.model("OfferCard", offerCardSchema);

export default offerCard;
