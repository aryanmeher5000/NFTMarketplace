import mongoose from "mongoose";

const nftSchema = new mongoose.Schema({
  nftAddress: {
    type: String,
    required: true,
    minLength: 42,
    maxLength: 42,
  },
  tokenId: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  royaltyPercentage: {
    type: Number,
    default: 0,
  },
  seller: {
    type: String,
    required: true,
    minLength: 42,
    maxLength: 42,
  },
  buyer: {
    type: String,
    minLength: 42,
    maxLength: 42,
    default: null,
  },
  transactionHash: {
    type: String,
    minLength: 66,
    maxLength: 66,
    default: null,
  },
  platformFee: {
    type: String,
  },
  royaltyAmount: {
    type: String,
  },
  isSold: {
    type: Boolean,
    default: false,
  },
});

const Listings = mongoose.model("Listings", nftSchema);

export default Listings;
