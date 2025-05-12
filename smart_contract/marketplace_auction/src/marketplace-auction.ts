import { Address, BigInt, bigInt, Bytes, log, store } from "@graphprotocol/graph-ts";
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
} from "../generated/marketplace_auction/marketplace_auction";
import {
  AuctionCanceled,
  AuctionEnded,
  AuctionIntervalsUpdated,
  AuctionSettled,
  AuctionSettlementFailedMarketplaceApprovalRemoved,
  AuctionStarted,
  AutomationIntervalUpdated,
  BalanceWithdrawn,
  MinBidIncrementUpdated,
  MinContractBalanceUpdated,
  NewBidMade,
  OwnershipTransferred,
  PlatformFeeUpdated,
} from "../generated/schema";

export function handleAuctionStarted(event: AuctionStartedEvent): void {
  let entityId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32()));
  let entity = new AuctionStarted(entityId);

  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.startingPrice = event.params.startingPrice;
  entity.seller = event.params.seller;
  entity.endTime = event.params.endTime;
  entity.highestBidder = Address.fromString("0x0000000000000000000000000000000000000000");
  entity.highestBid = BigInt.fromI32(0);

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleAuctionCanceled(event: AuctionCanceledEvent): void {
  let auctionId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32()));
  store.remove("AuctionStarted", auctionId.toHex());

  let entity = new AuctionCanceled(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.seller = event.params.seller;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleAuctionEnded(event: AuctionEndedEvent): void {
  let auctionId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32()));
  store.remove("AuctionStarted", auctionId.toHex());

  let entity = new AuctionEnded(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.highestBidder = event.params.highestBidder;
  entity.highestBid = event.params.highestBid;
  entity.seller = event.params.seller;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleAuctionSettled(event: AuctionSettledEvent): void {
  let auctionId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32()));
  store.remove("AuctionStarted", auctionId.toHex());

  let entity = new AuctionSettled(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.highestBidder = event.params.highestBidder;
  entity.highestBid = event.params.highestBid;
  entity.seller = event.params.seller;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleAuctionSettlementFailedMarketplaceApprovalRemoved(
  event: AuctionSettlementFailedMarketplaceApprovalRemovedEvent
): void {
  let auctionId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32()));
  store.remove("AuctionStarted", auctionId.toHex());

  let entity = new AuctionSettlementFailedMarketplaceApprovalRemoved(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.highestBidder = event.params.highestBidder;
  entity.highestBid = event.params.highestBid;
  entity.seller = event.params.seller;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleNewBidMade(event: NewBidMadeEvent): void {
  let auctionId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32()));
  let auctionItem = AuctionStarted.load(auctionId);

  if (!auctionItem) {
    log.warning(
      `Trying to bid on a non-existant auction, nft_address: ${event.params.nftAddress}, token_id: ${event.params.tokenId}`,
      [auctionId.toHexString()]
    );
    return;
  }

  auctionItem.highestBid = event.params.newHighestBid;
  auctionItem.highestBidder = event.params.newHighestBidder;
  auctionItem.save();

  let entity = new NewBidMade(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.newHighestBidder = event.params.newHighestBidder;
  entity.newHighestBid = event.params.newHighestBid;
  entity.auctionTransactionHash = auctionItem.transactionHash;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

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

export function handleMinBidIncrementUpdated(event: MinBidIncrementUpdatedEvent): void {
  let entity = new MinBidIncrementUpdated(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.oldIncrement = event.params.oldIncrement;
  entity.newIncrement = event.params.newIncrement;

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

export function handlePlatformFeeUpdated(event: PlatformFeeUpdatedEvent): void {
  let entity = new PlatformFeeUpdated(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.oldFee = event.params.oldFee;
  entity.newFee = event.params.newFee;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}
