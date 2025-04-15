import { Bytes, log, store } from "@graphprotocol/graph-ts";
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
} from "../generated/marketplace_listing/marketplace_listing";
import {
  BalanceWithdrawn,
  ItemCurrentlyUnavailable,
  ItemDelisted,
  ItemListed,
  ItemPriceUpdated,
  ItemRelisted,
  ItemSold,
  MarketplaceApprovalRemoved,
  OwnershipTransferred,
  PlatformListingFeeUpdated,
  WithdrawalSuccessful,
} from "../generated/schema";

export function handleItemListed(event: ItemListedEvent): void {
  let entityId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32()));
  let entity = new ItemListed(entityId);

  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.seller = event.params.seller;
  entity.price = event.params.price;
  entity.isActive = true;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleItemPriceUpdated(event: ItemPriceUpdatedEvent): void {
  const entityId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32()));
  let listedItem = ItemListed.load(entityId);

  if (!listedItem) {
    log.warning(
      `Trying to update price of non-existant listing, nft_address: ${event.params.nftAddress}, token_id: ${event.params.tokenId}.`,
      [entityId.toHex()]
    );
    return;
  }

  listedItem.price = event.params.newPrice;
  listedItem.save();

  let entity = new ItemPriceUpdated(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.oldPrice = event.params.oldPrice;
  entity.newPrice = event.params.newPrice;
  entity.seller = listedItem.seller;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleItemDelisted(event: ItemDelistedEvent): void {
  const entityId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32()));
  store.remove("ItemListed", entityId.toHex());

  let entity = new ItemDelisted(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.seller = event.params.seller;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleItemSold(event: ItemSoldEvent): void {
  const entityId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32()));
  store.remove("ItemListed", entityId.toHex());

  let entity = new ItemSold(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.nftPrice = event.params.nftPrice;
  entity.seller = event.params.seller;
  entity.buyer = event.params.buyer;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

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

export function handleItemRelisted(event: ItemRelistedEvent): void {
  const entityId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32()));
  let listedItem = ItemListed.load(entityId);

  if (!listedItem) {
    log.warning(
      `Trying to relist non-existant listing, nft_address: ${event.params.nftAddress}, token_id: ${event.params.tokenId}`,
      [entityId.toHex()]
    );
    return;
  }

  listedItem.isActive = true;
  listedItem.save();

  let entity = new ItemRelisted(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.seller = event.params.seller;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleMarketplaceApprovalRemoved(event: MarketplaceApprovalRemovedEvent): void {
  const entityId = event.params.nftAddress.concat(Bytes.fromI32(event.params.tokenId.toI32()));
  let listedItem = ItemListed.load(entityId);

  if (!listedItem) {
    log.warning(
      `Trying to remove non-existant listing in approval removed, nft_address: ${event.params.nftAddress}, token_id: ${event.params.tokenId}`,
      [entityId.toHex()]
    );
    return;
  }

  listedItem.isActive = false;
  listedItem.save();

  let entity = new MarketplaceApprovalRemoved(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.nftAddress = event.params.nftAddress;
  entity.tokenId = event.params.tokenId;
  entity.seller = listedItem.seller;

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

export function handleOwnershipTransferred(event: OwnershipTransferredEvent): void {
  let entity = new OwnershipTransferred(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.previousOwner = event.params.previousOwner;
  entity.newOwner = event.params.newOwner;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handlePlatformListingFeeUpdated(event: PlatformListingFeeUpdatedEvent): void {
  let entity = new PlatformListingFeeUpdated(event.transaction.hash.concatI32(event.logIndex.toI32()));
  entity.newPlatformListingFeePercentage = event.params.newPlatformListingFeePercentage;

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
