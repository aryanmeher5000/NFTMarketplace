import { BigInt, Bytes, store } from "@graphprotocol/graph-ts";
import {
  BalanceWithdrawn as BalanceWithdrawnEvent,
  ItemCurrentlyUnavailable as ItemCurrentlyUnavailableEvent,
  ItemDelisted as ItemDelistedEvent,
  ItemListed as ItemListedEvent,
  ItemPriceUpdated as ItemPriceUpdatedEvent,
  ItemRelisted as ItemRelistedEvent,
  ItemSold as ItemSoldEvent,
  MarketplaceApprovalRemoved as MarketplaceApprovalRemovedEvent,
  OwnershipTransferred as OwnershipTransferredEvent,
  PlatformListingFeeUpdated as PlatformListingFeeUpdatedEvent,
  WithdrawalSuccessful as WithdrawalSuccessfulEvent,
} from "../generated/Marketplace_Listing/Marketplace_Listing";
import {
  BalanceWithdrawn,
  ItemCurrentlyUnavailable,
  ItemDelisted,
  ItemListed,
  ActiveListing,
  ItemPriceUpdated,
  ItemRelisted,
  ItemSold,
  MarketplaceApprovalRemoved,
  OwnershipTransferred,
  PlatformListingFeeUpdated,
  WithdrawalSuccessful,
  User,
  Marketplace,
  Collection,
} from "../generated/schema";
import { MARKETPLACE_ID, ONE_BI, PERCENTAGE_BASIS } from "./constants";
import { getItemId, initializedCollection, initializedMarketplace, initializedUser } from "./helpers";

export function handleItemListed(event: ItemListedEvent): void {
  let marketplace = Marketplace.load(MARKETPLACE_ID);
  if (!marketplace) marketplace = initializedMarketplace(MARKETPLACE_ID);
  marketplace.totalActiveListings = marketplace.totalActiveListings.plus(ONE_BI);

  let collection = Collection.load(event.params.nftAddress);
  if (!collection) {
    collection = initializedCollection(event.params.nftAddress, event.block.timestamp);
    marketplace.totalCollections = marketplace.totalCollections.plus(ONE_BI);
  }
  collection.totalActiveListings = collection.totalActiveListings.plus(ONE_BI);

  let user = User.load(event.params.seller);
  if (!user) {
    user = initializedUser(event.params.seller, event.block.timestamp);
    marketplace.totalUsers = marketplace.totalUsers.plus(ONE_BI);
  }
  user.totalActiveListings = user.totalActiveListings.plus(ONE_BI);

  let newActiveListing = new ActiveListing(getItemId(event.params.nftAddress, event.params.tokenId));
  newActiveListing.nftAddress = event.params.nftAddress;
  newActiveListing.tokenId = event.params.tokenId;
  newActiveListing.seller = event.params.seller;
  newActiveListing.price = event.params.price;
  newActiveListing.isActive = true;

  newActiveListing.blockNumber = event.block.number;
  newActiveListing.blockTimestamp = event.block.timestamp;
  newActiveListing.transactionHash = event.transaction.hash;

  let newListing = new ItemListed(event.transaction.hash.concatI32(event.logIndex.toI32()));
  newListing.nftAddress = event.params.nftAddress;
  newListing.tokenId = event.params.tokenId;
  newListing.seller = event.params.seller;
  newListing.price = event.params.price;

  newListing.blockNumber = event.block.number;
  newListing.blockTimestamp = event.block.timestamp;
  newListing.transactionHash = event.transaction.hash;

  marketplace.save();
  collection.save();
  user.save();
  newActiveListing.save();
  newListing.save();
}

export function handleItemPriceUpdated(event: ItemPriceUpdatedEvent): void {
  let listing = ActiveListing.load(getItemId(event.params.nftAddress, event.params.tokenId));
  if (!listing) return;
  listing.price = event.params.newPrice;

  let entity = new ItemPriceUpdated(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.oldPrice = event.params.oldPrice;
  entity.newPrice = event.params.newPrice;
  entity.seller = listing.seller;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  listing.save();
  entity.save();
}

export function handleItemSold(event: ItemSoldEvent): void {
  let marketplace = Marketplace.load(MARKETPLACE_ID);
  if (!marketplace) return;
  marketplace.totalVolume = marketplace.totalVolume.plus(event.params.nftPrice);
  marketplace.totalActiveListings = marketplace.totalActiveListings.minus(ONE_BI);

  let collection = Collection.load(event.params.nftAddress);
  if (!collection) return;
  collection.totalItemsSold = collection.totalItemsSold.plus(ONE_BI);
  collection.totalCollectionVolume = collection.totalCollectionVolume.plus(event.params.nftPrice);
  collection.totalActiveListings = collection.totalActiveListings.minus(ONE_BI);

  let seller = User.load(event.params.seller);
  if (!seller) return;
  seller.totalItemsSold = seller.totalItemsSold.plus(ONE_BI);
  seller.totalActiveListings = seller.totalActiveListings.minus(ONE_BI);

  let fee = event.params.nftPrice.times(marketplace.marketplacePlatformListingFee).div(BigInt.fromI32(PERCENTAGE_BASIS));
  let netEarnings = event.params.nftPrice.minus(fee);
  seller.totalAmountEarned = seller.totalAmountEarned.plus(netEarnings);

  let buyer = User.load(event.params.buyer);
  if (!buyer) {
    buyer = initializedUser(event.params.buyer, event.block.timestamp);
    marketplace.totalUsers = marketplace.totalUsers.plus(ONE_BI);
  }
  buyer.totalListingsBought = buyer.totalListingsBought.plus(ONE_BI);
  buyer.totalAmountSpent = buyer.totalAmountSpent.plus(event.params.nftPrice);

  store.remove("ActiveListing", getItemId(event.params.nftAddress, event.params.tokenId).toHex());

  let entity = new ItemSold(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.price = event.params.nftPrice;
  entity.seller = event.params.seller;
  entity.buyer = event.params.buyer;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  marketplace.save();
  collection.save();
  seller.save();
  buyer.save();
  entity.save();
}

export function handleItemDelisted(event: ItemDelistedEvent): void {
  let marketplace = Marketplace.load(MARKETPLACE_ID);
  if (!marketplace) return;
  marketplace.totalActiveListings = marketplace.totalActiveListings.minus(ONE_BI);

  let collection = Collection.load(event.params.nftAddress);
  if (!collection) return;
  collection.totalActiveListings = collection.totalActiveListings.minus(ONE_BI);

  let user = User.load(event.params.seller);
  if (!user) return;
  user.totalActiveListings = user.totalActiveListings.minus(ONE_BI);

  let listingId = getItemId(event.params.nftAddress, event.params.tokenId);
  let listing = ActiveListing.load(listingId);
  if (!listing) return;
  store.remove("ActiveListing", listingId.toHex());

  let entity = new ItemDelisted(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.seller = event.params.seller;
  entity.price = listing.price;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  marketplace.save();
  collection.save();
  user.save();
  listing.save();
  entity.save();
}

export function handleItemRelisted(event: ItemRelistedEvent): void {
  let marketplace = Marketplace.load(MARKETPLACE_ID);
  if (!marketplace) return;
  marketplace.totalActiveListings = marketplace.totalActiveListings.plus(ONE_BI);

  let collection = Collection.load(event.params.nftAddress);
  if (!collection) return;
  collection.totalActiveListings = collection.totalActiveListings.plus(ONE_BI);

  let user = User.load(event.params.seller);
  if (!user) return;
  user.totalActiveListings = user.totalActiveListings.plus(ONE_BI);

  let listing = ActiveListing.load(getItemId(event.params.nftAddress, event.params.tokenId));
  if (!listing) return;
  listing.isActive = true;

  let entity = new ItemRelisted(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.seller = event.params.seller;
  entity.price = listing.price;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  listing.save();
  marketplace.save();
  collection.save();
  user.save();
  entity.save();
}

export function handleMarketplaceApprovalRemoved(event: MarketplaceApprovalRemovedEvent): void {
  let marketplace = Marketplace.load(MARKETPLACE_ID);
  if (!marketplace) return;
  marketplace.totalActiveListings = marketplace.totalActiveListings.minus(ONE_BI);

  let collection = Collection.load(event.params.nftAddress);
  if (!collection) return;
  collection.totalActiveListings = collection.totalActiveListings.minus(ONE_BI);

  let listing = ActiveListing.load(getItemId(event.params.nftAddress, event.params.tokenId));
  if (!listing) return;
  listing.isActive = false;

  let user = User.load(listing.seller);
  if (!user) return;
  user.totalActiveListings = user.totalActiveListings.minus(ONE_BI);
  user.totalFailedListings = user.totalFailedListings.plus(ONE_BI);

  let entity = new MarketplaceApprovalRemoved(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.seller = listing.seller;
  entity.price = listing.price;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  marketplace.save();
  collection.save();
  listing.save();
  user.save();
  entity.save();
}

export function handleItemCurrentlyUnavailable(event: ItemCurrentlyUnavailableEvent): void {
  let entity = new ItemCurrentlyUnavailable(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.buyer = event.params.buyer;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handlePlatformListingFeeUpdated(event: PlatformListingFeeUpdatedEvent): void {
  let marketplace = Marketplace.load(MARKETPLACE_ID);
  if (!marketplace) return;
  marketplace.marketplacePlatformListingFee = event.params.newPlatformListingFeePercentage;

  let entity = new PlatformListingFeeUpdated(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.newPlatformListingFeePercentage = event.params.newPlatformListingFeePercentage;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  marketplace.save();
  entity.save();
}

export function handleOwnershipTransferred(event: OwnershipTransferredEvent): void {
  let entity = new OwnershipTransferred(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.previousOwner = event.params.previousOwner;
  entity.newOwner = event.params.newOwner;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleBalanceWithdrawn(event: BalanceWithdrawnEvent): void {
  let entity = new BalanceWithdrawn(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.amount = event.params.amount;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleWithdrawalSuccessful(event: WithdrawalSuccessfulEvent): void {
  let entity = new WithdrawalSuccessful(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.owner = event.params.owner;
  entity.amount = event.params.amount;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}
