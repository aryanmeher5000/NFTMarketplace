import { Bytes, store } from "@graphprotocol/graph-ts";
import {
  AuctionCanceled as AuctionCanceledEvent,
  AuctionEnded as AuctionEndedEvent,
  AuctionStarted as AuctionStartedEvent,
  BalanceWithdrawn as BalanceWithdrawnEvent,
  MarketplaceNotApprovedAuctionSettlementFailed as MarketplaceNotApprovedAuctionSettlementFailedEvent,
  NFTAuctioned as NFTAuctionedEvent,
  NewBidMade as NewBidMadeEvent,
  OwnershipTransferred as OwnershipTransferredEvent,
  PlatformFeeUpdated as PlatformFeeUpdatedEvent,
  PlatformFeeUpdated1 as PlatformFeeUpdated1Event,
} from "../generated/NFT_Marketplace_Auction/NFT_Marketplace_Auction";
import {
  AuctionCanceled,
  AuctionEnded,
  AuctionStarted,
  BalanceWithdrawn,
  MarketplaceNotApprovedAuctionSettlementFailed,
  NFTAuctioned,
  NewBidMade,
  OwnershipTransferred,
  PlatformFeeUpdated,
  PlatformFeeUpdated1,
} from "../generated/schema";

export function handleAuctionStarted(event: AuctionStartedEvent): void {
  let entityId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32()));
  let entity = new AuctionStarted(entityId);

  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.seller = event.params.seller;
  entity.minimumPrice = event.params.minimumPrice;
  entity.endTime = event.params.endTime;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleAuctionCanceled(event: AuctionCanceledEvent): void {
  let entityId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32())).toHex();
  store.remove("AuctionStarted", entityId);
}

export function handleAuctionEnded(event: AuctionEndedEvent): void {
  let entityId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32())).toHex();
  store.remove("AuctionStarted", entityId);

  let entityIdNew = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32()));
  let entity = new AuctionEnded(entityIdNew);
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.seller = event.params.seller;
  entity.minAskedPrice = event.params.minAskedPrice;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleNFTAuctioned(event: NFTAuctionedEvent): void {
  let entityId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32())).toHex();
  store.remove("AuctionStarted", entityId);

  let entityIdNew = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32()));
  let entity = new NFTAuctioned(entityIdNew);
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.seller = event.params.seller;
  entity.owner = event.params.owner;
  entity.buyer = event.params.buyer;
  entity.price = event.params.price;
  entity.royaltyAmount = event.params.royaltyAmount;
  entity.platformFee = event.params.platformFee;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleMarketplaceNotApprovedAuctionSettlementFailed(
  event: MarketplaceNotApprovedAuctionSettlementFailedEvent
): void {
  let entity = new MarketplaceNotApprovedAuctionSettlementFailed(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.seller = event.params.seller;
  entity.bidder = event.params.bidder;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleBalanceWithdrawn(event: BalanceWithdrawnEvent): void {
  let entity = new BalanceWithdrawn(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.account = event.params.account;
  entity.amount = event.params.amount;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleNewBidMade(event: NewBidMadeEvent): void {
  let entity = new NewBidMade(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.bidder = event.params.bidder;
  entity.biddingAmount = event.params.biddingAmount;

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

export function handlePlatformFeeUpdated(event: PlatformFeeUpdatedEvent): void {
  let entity = new PlatformFeeUpdated(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.newFee = event.params.newFee;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handlePlatformFeeUpdated1(event: PlatformFeeUpdated1Event): void {
  let entity = new PlatformFeeUpdated1(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.newFee = event.params.newFee;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}
