import mongoose from "mongoose";

const auctionSchema = new mongoose.Schema(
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
    minimumPrice: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: function (v) {
          return /^\d+$/.test(v);
        },
        message: "Minimum price must be a number",
      },
    },
    currentBid: {
      amount: {
        type: String,
        default: "0",
      },
      bidder: {
        type: String,
        minLength: 42,
        maxLength: 42,
        lowercase: true,
      },
    },
    bids: [
      {
        bidder: {
          type: String,
          required: true,
          minLength: 42,
          maxLength: 42,
          lowercase: true,
        },
        amount: {
          type: String,
          required: true,
        },
        transactionHash: {
          type: String,
          minLength: 66,
          maxLength: 66,
        },
      },
    ],
    endTime: {
      type: Date,
      required: true,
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
    auctionTransactionHash: {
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

auctionSchema.index({ nftAddress: 1, tokenId: 1 }, { unique: true });
auctionSchema.index({ owner: 1 });
auctionSchema.index({ seller: 1 });
auctionSchema.index({ status: 1 });
auctionSchema.index({ endTime: 1 });

export const Auction = mongoose.model("Auction", auctionSchema);
