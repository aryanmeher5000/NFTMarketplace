import { Address, BigInt, Bytes, store } from "@graphprotocol/graph-ts";
import {
  AuctionCanceled as AuctionCanceledEvent,
  AuctionEnded as AuctionEndedEvent,
  AuctionIntervalsUpdated as AuctionIntervalsUpdatedEvent,
  AuctionSettled as AuctionSettledEvent,
  AuctionSettlementFailedMarketplaceApprovalRemoved as AuctionSettlementFailedMarketplaceApprovalRemovedEvent,
  AuctionStarted as AuctionStartedEvent,
  AutomationIntervalUpdated as AutomationIntervalUpdatedEvent,
  BalanceWithdrawn as BalanceWithdrawnEvent,
  MinBidIncrementUpdated as MinBidIncrementUpdatedEvent,
  MinContractBalanceUpdated as MinContractBalanceUpdatedEvent,
  NewBidMade as NewBidMadeEvent,
  OwnershipTransferred as OwnershipTransferredEvent,
  PlatformFeeUpdated as PlatformFeeUpdatedEvent,
} from "../generated/Marketplace_Auction/Marketplace_Auction";
import {
  AuctionCanceled,
  ActiveAuction,
  AuctionEnded,
  AuctionIntervalsUpdated,
  AuctionSettled,
  AuctionSettlementFailedMarketplaceApprovalRemoved,
  AuctionStarted,
  AutomationIntervalUpdated,
  BalanceWithdrawn,
  Collection,
  Marketplace,
  MinBidIncrementUpdated,
  MinContractBalanceUpdated,
  NewBidMade,
  OwnershipTransferred,
  PlatformFeeUpdated,
  User,
} from "../generated/schema";
import { MARKETPLACE_ID, ONE_BI, PERCENTAGE_BASIS } from "./constants";
import { getItemId, initializedCollection, initializedMarketplace, initializedUser } from "./helpers";

export function handleAuctionStarted(event: AuctionStartedEvent): void {
  let marketplace = Marketplace.load(MARKETPLACE_ID);
  if (!marketplace) marketplace = initializedMarketplace(MARKETPLACE_ID);
  marketplace.totalActiveAuctions = marketplace.totalActiveAuctions.plus(ONE_BI);

  let collection = Collection.load(event.params.nftAddress);
  if (!collection) {
    collection = initializedCollection(event.params.nftAddress, event.block.timestamp);
    marketplace.totalCollections = marketplace.totalCollections.plus(ONE_BI);
  }
  collection.totalActiveAuctions = collection.totalActiveAuctions.plus(ONE_BI);

  let user = User.load(event.params.seller);
  if (!user) {
    user = initializedUser(event.params.seller, event.block.timestamp);
    marketplace.totalUsers = marketplace.totalUsers.plus(ONE_BI);
  }
  user.totalActiveAuctions = user.totalActiveAuctions.plus(ONE_BI);

  let newActiveAuction = new ActiveAuction(getItemId(event.params.nftAddress, event.params.tokenId));
  newActiveAuction.nftAddress = event.params.nftAddress;
  newActiveAuction.tokenId = event.params.tokenId;
  newActiveAuction.startingPrice = event.params.startingPrice;
  newActiveAuction.seller = event.params.seller;
  newActiveAuction.endTime = event.params.endTime;
  newActiveAuction.highestBid = BigInt.fromI32(0);
  newActiveAuction.highestBidder = Address.zero();

  newActiveAuction.blockNumber = event.block.number;
  newActiveAuction.blockTimestamp = event.block.timestamp;
  newActiveAuction.transactionHash = event.transaction.hash;

  let newAuction = new AuctionStarted(event.transaction.hash.concatI32(event.logIndex.toI32()));
  newAuction.nftAddress = event.params.nftAddress;
  newAuction.tokenId = event.params.tokenId;
  newAuction.startingPrice = event.params.startingPrice;
  newAuction.seller = event.params.seller;
  newAuction.endTime = event.params.endTime;

  newAuction.blockNumber = event.block.number;
  newAuction.blockTimestamp = event.block.timestamp;
  newAuction.transactionHash = event.transaction.hash;

  marketplace.save();
  collection.save();
  user.save();
  newActiveAuction.save();
  newAuction.save();
}

export function handleNewBidMade(event: NewBidMadeEvent): void {
  let marketplace = Marketplace.load(MARKETPLACE_ID);
  if (!marketplace) return;

  let user = User.load(event.params.newHighestBidder);
  if (!user) {
    user = initializedUser(event.params.newHighestBidder, event.block.timestamp);
    marketplace.totalUsers = marketplace.totalUsers.plus(ONE_BI);
  }
  user.totalBidsMade = user.totalBidsMade.plus(ONE_BI);

  let auction = ActiveAuction.load(event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32())));
  if (!auction) return;
  auction.highestBid = event.params.newHighestBid;
  auction.highestBidder = event.params.newHighestBidder;

  let entity = new NewBidMade(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.newHighestBidder = event.params.newHighestBidder;
  entity.newHighestBid = event.params.newHighestBid;
  entity.auctionTransactionHash = auction.transactionHash;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  marketplace.save();
  auction.save();
  user.save();
  entity.save();
}

export function handleAuctionSettled(event: AuctionSettledEvent): void {
  let marketplace = Marketplace.load(MARKETPLACE_ID);
  if (!marketplace) return;
  marketplace.totalVolume = marketplace.totalVolume.plus(event.params.highestBid);
  marketplace.totalActiveAuctions = marketplace.totalActiveAuctions.minus(ONE_BI);

  let collection = Collection.load(event.params.nftAddress);
  if (!collection) return;
  collection.totalItemsAuctioned = collection.totalItemsAuctioned.plus(ONE_BI);
  collection.totalCollectionVolume = collection.totalCollectionVolume.plus(event.params.highestBid);
  collection.totalActiveAuctions = collection.totalActiveAuctions.minus(ONE_BI);

  let seller = User.load(event.params.seller);
  if (!seller) return;
  seller.totalItemsAuctioned = seller.totalItemsAuctioned.plus(ONE_BI);
  let fee = event.params.highestBid.times(marketplace.marketplacePlatformAuctionFee).div(BigInt.fromI32(PERCENTAGE_BASIS));
  let netEarnings = event.params.highestBid.minus(fee);
  seller.totalAmountEarned = seller.totalAmountEarned.plus(netEarnings);
  seller.totalActiveAuctions = seller.totalActiveAuctions.minus(ONE_BI);

  let buyer = User.load(event.params.highestBidder);
  if (!buyer) {
    buyer = initializedUser(event.params.highestBidder, event.block.timestamp);
    marketplace.totalUsers = marketplace.totalUsers.plus(ONE_BI);
  }
  buyer.totalAuctionsWon = buyer.totalAuctionsWon.plus(ONE_BI);
  buyer.totalAmountSpent = buyer.totalAmountSpent.plus(event.params.highestBid);

  let auction = ActiveAuction.load(event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32())));
  if (!auction) return;
  store.remove("ActiveAuction", getItemId(event.params.nftAddress, event.params.tokenId).toHex());

  let entity = new AuctionSettled(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.highestBidder = event.params.highestBidder;
  entity.highestBid = event.params.highestBid;
  entity.startingPrice = auction.startingPrice;
  entity.seller = event.params.seller;
  entity.auctionTransactionHash = auction.transactionHash;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  marketplace.save();
  collection.save();
  seller.save();
  buyer.save();
  entity.save();
}

export function handleAuctionCanceled(event: AuctionCanceledEvent): void {
  let marketplace = Marketplace.load(MARKETPLACE_ID);
  if (!marketplace) return;
  marketplace.totalActiveAuctions = marketplace.totalActiveAuctions.minus(ONE_BI);

  let collection = Collection.load(event.params.nftAddress);
  if (!collection) return;
  collection.totalActiveAuctions = collection.totalActiveAuctions.minus(ONE_BI);

  let user = User.load(event.params.seller);
  if (!user) return;
  user.totalActiveAuctions = user.totalActiveAuctions.minus(ONE_BI);

  let auctionId = getItemId(event.params.nftAddress, event.params.tokenId);
  let auction = ActiveAuction.load(auctionId);
  if (!auction) return;
  store.remove("ActiveAuction", auctionId.toHex());

  let entity = new AuctionCanceled(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.seller = event.params.seller;
  entity.startingPrice = auction.startingPrice;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  marketplace.save();
  collection.save();
  user.save();
  entity.save();
}

export function handleAuctionEnded(event: AuctionEndedEvent): void {
  let marketplace = Marketplace.load(MARKETPLACE_ID);
  if (!marketplace) return;
  marketplace.totalActiveAuctions = marketplace.totalActiveAuctions.minus(ONE_BI);

  let collection = Collection.load(event.params.nftAddress);
  if (!collection) return;
  collection.totalActiveAuctions = collection.totalActiveAuctions.minus(ONE_BI);

  let user = User.load(event.params.seller);
  if (!user) return;
  user.totalActiveAuctions = user.totalActiveAuctions.minus(ONE_BI);

  let auctionId = getItemId(event.params.nftAddress, event.params.tokenId);
  let auction = ActiveAuction.load(auctionId);
  if (!auction) return;
  store.remove("ActiveAuction", auctionId.toHex());

  let entity = new AuctionEnded(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.startingPrice = auction.startingPrice;
  entity.seller = event.params.seller;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  marketplace.save();
  collection.save();
  user.save();
  entity.save();
}

export function handleAuctionSettlementFailedMarketplaceApprovalRemoved(
  event: AuctionSettlementFailedMarketplaceApprovalRemovedEvent
): void {
  let marketplace = Marketplace.load(MARKETPLACE_ID);
  if (!marketplace) return;
  marketplace.totalActiveAuctions = marketplace.totalActiveAuctions.minus(ONE_BI);

  let collection = Collection.load(event.params.nftAddress);
  if (!collection) return;
  collection.totalActiveAuctions = collection.totalActiveAuctions.minus(ONE_BI);

  let user = User.load(event.params.seller);
  if (!user) return;
  user.totalActiveAuctions = user.totalActiveAuctions.minus(ONE_BI);
  user.totalFailedAuctions = user.totalFailedAuctions.plus(ONE_BI);

  let auction = ActiveAuction.load(getItemId(event.params.nftAddress, event.params.tokenId));
  if (!auction) return;
  store.remove("ActiveAuction", getItemId(event.params.nftAddress, event.params.tokenId).toHex());

  let entity = new AuctionSettlementFailedMarketplaceApprovalRemoved(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.highestBidder = event.params.highestBidder;
  entity.highestBid = event.params.highestBid;
  entity.seller = event.params.seller;
  entity.auctionTransactionHash = auction.transactionHash;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  marketplace.save();
  collection.save();
  user.save();
  entity.save();
}

export function handlePlatformFeeUpdated(event: PlatformFeeUpdatedEvent): void {
  let marketplace = Marketplace.load(MARKETPLACE_ID);
  if (!marketplace) return;
  marketplace.marketplacePlatformAuctionFee = event.params.newFee;

  let entity = new PlatformFeeUpdated(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.oldFee = event.params.oldFee;
  entity.newFee = event.params.newFee;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  marketplace.save();
  entity.save();
}

export function handleMinBidIncrementUpdated(event: MinBidIncrementUpdatedEvent): void {
  let marketplace = Marketplace.load(MARKETPLACE_ID);
  if (!marketplace) return;
  marketplace.auctionMinBidIncrement = event.params.newIncrement;

  let entity = new MinBidIncrementUpdated(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.oldIncrement = event.params.oldIncrement;
  entity.newIncrement = event.params.newIncrement;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  marketplace.save();
  entity.save();
}

export function handleAuctionIntervalsUpdated(event: AuctionIntervalsUpdatedEvent): void {
  let entity = new AuctionIntervalsUpdated(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.oldMin = event.params.oldMin;
  entity.oldMax = event.params.oldMax;
  entity.newMin = event.params.newMin;
  entity.newMax = event.params.newMax;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleAutomationIntervalUpdated(event: AutomationIntervalUpdatedEvent): void {
  let entity = new AutomationIntervalUpdated(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.oldInterval = event.params.oldInterval;
  entity.newInterval = event.params.newInterval;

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

export function handleMinContractBalanceUpdated(event: MinContractBalanceUpdatedEvent): void {
  let entity = new MinContractBalanceUpdated(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.newMinContractBalance = event.params.newMinContractBalance;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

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
