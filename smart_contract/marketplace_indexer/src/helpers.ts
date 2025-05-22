import { BigInt, Bytes } from "@graphprotocol/graph-ts";
import { Collection, Marketplace, User } from "../generated/schema";
import { minBidIncrementPercentage, platformAuctionFee, platformListingFee, ZERO_BI } from "./constants";

export function initializedMarketplace(marketplaceId: string): Marketplace {
  let marketplace = new Marketplace(marketplaceId);
  marketplace.auctionMinBidIncrement = BigInt.fromI32(minBidIncrementPercentage);
  marketplace.marketplacePlatformListingFee = BigInt.fromI32(platformListingFee);
  marketplace.marketplacePlatformAuctionFee = BigInt.fromI32(platformAuctionFee);

  marketplace.totalActiveListings = ZERO_BI;
  marketplace.totalActiveAuctions = ZERO_BI;
  marketplace.totalUsers = ZERO_BI;
  marketplace.totalVolume = ZERO_BI;
  marketplace.totalCollections = ZERO_BI;

  return marketplace;
}

export function initializedCollection(collectionId: Bytes, timestamp: BigInt): Collection {
  let collection = new Collection(collectionId);

  collection.totalActiveListings = ZERO_BI;
  collection.totalActiveAuctions = ZERO_BI;
  collection.totalItemsSold = ZERO_BI;
  collection.totalItemsAuctioned = ZERO_BI;
  collection.totalCollectionVolume = ZERO_BI;
  collection.blockTimestamp = timestamp;

  return collection;
}

export function initializedUser(userId: Bytes, timestamp: BigInt): User {
  let user = new User(userId);

  user.totalActiveListings = ZERO_BI;
  user.totalActiveAuctions = ZERO_BI;
  user.totalItemsSold = ZERO_BI;
  user.totalItemsAuctioned = ZERO_BI;
  user.totalFailedListings = ZERO_BI;
  user.totalFailedAuctions = ZERO_BI;
  user.totalListingsBought = ZERO_BI;
  user.totalAuctionsWon = ZERO_BI;
  user.totalBidsMade = ZERO_BI;
  user.totalAmountSpent = ZERO_BI;
  user.totalAmountEarned = ZERO_BI;
  user.blockTimestamp = timestamp;

  return user;
}

export function getItemId(nftAddress: Bytes, tokenId: BigInt): Bytes {
  return nftAddress.concat(Bytes.fromByteArray(Bytes.fromBigInt(tokenId)));
}
