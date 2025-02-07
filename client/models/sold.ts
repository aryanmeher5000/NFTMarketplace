import mongoose from "mongoose";

const soldSchema = new mongoose.Schema({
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
  listedOn: {
    type: Date,
    required: true,
  },
  soldOn: {
    type: Date,
    required: true,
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
  buyer: {
    type: String,
    required: true,
    minLength: 42,
    maxLength: 42,
    lowercase: true,
    trim: true,
  },
  platformFee: {
    type: String,
    required: true,
    default: "0",
  },
  royaltyAmount: {
    type: String,
    required: true,
    default: "0",
  },
  saleType: {
    type: String,
    enum: ["LISTING", "AUCTION"],
    required: true,
  },
  transactionHash: {
    type: String,
    required: true,
    minLength: 66,
    maxLength: 66,
    lowercase: true,
    trim: true,
  },
});

soldSchema.index({ nftAddress: 1, tokenId: 1 });
soldSchema.index({ seller: 1 });
soldSchema.index({ buyer: 1 });

export const SoldItem = mongoose.model("SoldItem", soldSchema);
