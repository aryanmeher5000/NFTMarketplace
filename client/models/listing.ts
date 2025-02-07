import mongoose from "mongoose";

const listingSchema = new mongoose.Schema(
  {
    nftAddress: {
      type: String,
      required: true,
      minLength: 42,
      maxLength: 42,
      lowercase: true,
      trim: true,
    },
    tokenId: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: function (v) {
          return /^\d+$/.test(v); // Validates that price contains only digits
        },
        message: "Price must be a numeric string",
      },
    },
    royaltyPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    owner: {
      type: String,
      required: true,
      minLength: 42,
      maxLength: 42,
      lowercase: true,
      trim: true,
    },
    seller: {
      type: String,
      required: true,
      minLength: 42,
      maxLength: 42,
      lowercase: true,
      trim: true,
    },
    listingTransactionHash: {
      type: String,
      minLength: 66,
      maxLength: 66,
      default: null,
      lowercase: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["PENDING", "ACTIVE", "CANCELLED", "FAILED"],
      default: "PENDING",
    },
    rejectionReason: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Create indexes for better query performance
listingSchema.index({ nftAddress: 1, tokenId: 1 }, { unique: true });
listingSchema.index({ owner: 1 });
listingSchema.index({ seller: 1 });
listingSchema.index({ status: 1 });

export const Listing = mongoose.model("Listing", listingSchema);
