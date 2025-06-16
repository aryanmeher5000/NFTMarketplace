import { newMockEvent } from "matchstick-as"
import { ethereum, BigInt, Address } from "@graphprotocol/graph-ts"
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
  WithdrawalSuccessful
} from "../generated/Marketplace_Listing/Marketplace_Listing"

export function createBalanceWithdrawnEvent(amount: BigInt): BalanceWithdrawn {
  let balanceWithdrawnEvent = changetype<BalanceWithdrawn>(newMockEvent())

  balanceWithdrawnEvent.parameters = new Array()

  balanceWithdrawnEvent.parameters.push(
    new ethereum.EventParam("amount", ethereum.Value.fromUnsignedBigInt(amount))
  )

  return balanceWithdrawnEvent
}

export function createItemCurrentlyUnavailableEvent(
  nftAddress: Address,
  tokenId: BigInt,
  buyer: Address
): ItemCurrentlyUnavailable {
  let itemCurrentlyUnavailableEvent =
    changetype<ItemCurrentlyUnavailable>(newMockEvent())

  itemCurrentlyUnavailableEvent.parameters = new Array()

  itemCurrentlyUnavailableEvent.parameters.push(
    new ethereum.EventParam(
      "nftAddress",
      ethereum.Value.fromAddress(nftAddress)
    )
  )
  itemCurrentlyUnavailableEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  itemCurrentlyUnavailableEvent.parameters.push(
    new ethereum.EventParam("buyer", ethereum.Value.fromAddress(buyer))
  )

  return itemCurrentlyUnavailableEvent
}

export function createItemDelistedEvent(
  nftAddress: Address,
  tokenId: BigInt,
  seller: Address
): ItemDelisted {
  let itemDelistedEvent = changetype<ItemDelisted>(newMockEvent())

  itemDelistedEvent.parameters = new Array()

  itemDelistedEvent.parameters.push(
    new ethereum.EventParam(
      "nftAddress",
      ethereum.Value.fromAddress(nftAddress)
    )
  )
  itemDelistedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  itemDelistedEvent.parameters.push(
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )

  return itemDelistedEvent
}

export function createItemListedEvent(
  nftAddress: Address,
  tokenId: BigInt,
  seller: Address,
  price: BigInt
): ItemListed {
  let itemListedEvent = changetype<ItemListed>(newMockEvent())

  itemListedEvent.parameters = new Array()

  itemListedEvent.parameters.push(
    new ethereum.EventParam(
      "nftAddress",
      ethereum.Value.fromAddress(nftAddress)
    )
  )
  itemListedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  itemListedEvent.parameters.push(
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )
  itemListedEvent.parameters.push(
    new ethereum.EventParam("price", ethereum.Value.fromUnsignedBigInt(price))
  )

  return itemListedEvent
}

export function createItemPriceUpdatedEvent(
  nftAddress: Address,
  tokenId: BigInt,
  oldPrice: BigInt,
  newPrice: BigInt
): ItemPriceUpdated {
  let itemPriceUpdatedEvent = changetype<ItemPriceUpdated>(newMockEvent())

  itemPriceUpdatedEvent.parameters = new Array()

  itemPriceUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "nftAddress",
      ethereum.Value.fromAddress(nftAddress)
    )
  )
  itemPriceUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  itemPriceUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "oldPrice",
      ethereum.Value.fromUnsignedBigInt(oldPrice)
    )
  )
  itemPriceUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "newPrice",
      ethereum.Value.fromUnsignedBigInt(newPrice)
    )
  )

  return itemPriceUpdatedEvent
}

export function createItemRelistedEvent(
  nftAddress: Address,
  tokenId: BigInt,
  seller: Address
): ItemRelisted {
  let itemRelistedEvent = changetype<ItemRelisted>(newMockEvent())

  itemRelistedEvent.parameters = new Array()

  itemRelistedEvent.parameters.push(
    new ethereum.EventParam(
      "nftAddress",
      ethereum.Value.fromAddress(nftAddress)
    )
  )
  itemRelistedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  itemRelistedEvent.parameters.push(
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )

  return itemRelistedEvent
}

export function createItemSoldEvent(
  nftAddress: Address,
  tokenId: BigInt,
  nftPrice: BigInt,
  seller: Address,
  buyer: Address
): ItemSold {
  let itemSoldEvent = changetype<ItemSold>(newMockEvent())

  itemSoldEvent.parameters = new Array()

  itemSoldEvent.parameters.push(
    new ethereum.EventParam(
      "nftAddress",
      ethereum.Value.fromAddress(nftAddress)
    )
  )
  itemSoldEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  itemSoldEvent.parameters.push(
    new ethereum.EventParam(
      "nftPrice",
      ethereum.Value.fromUnsignedBigInt(nftPrice)
    )
  )
  itemSoldEvent.parameters.push(
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )
  itemSoldEvent.parameters.push(
    new ethereum.EventParam("buyer", ethereum.Value.fromAddress(buyer))
  )

  return itemSoldEvent
}

export function createMarketplaceApprovalRemovedEvent(
  nftAddress: Address,
  tokenId: BigInt
): MarketplaceApprovalRemoved {
  let marketplaceApprovalRemovedEvent =
    changetype<MarketplaceApprovalRemoved>(newMockEvent())

  marketplaceApprovalRemovedEvent.parameters = new Array()

  marketplaceApprovalRemovedEvent.parameters.push(
    new ethereum.EventParam(
      "nftAddress",
      ethereum.Value.fromAddress(nftAddress)
    )
  )
  marketplaceApprovalRemovedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )

  return marketplaceApprovalRemovedEvent
}

export function createOwnershipTransferredEvent(
  previousOwner: Address,
  newOwner: Address
): OwnershipTransferred {
  let ownershipTransferredEvent =
    changetype<OwnershipTransferred>(newMockEvent())

  ownershipTransferredEvent.parameters = new Array()

  ownershipTransferredEvent.parameters.push(
    new ethereum.EventParam(
      "previousOwner",
      ethereum.Value.fromAddress(previousOwner)
    )
  )
  ownershipTransferredEvent.parameters.push(
    new ethereum.EventParam("newOwner", ethereum.Value.fromAddress(newOwner))
  )

  return ownershipTransferredEvent
}

export function createPlatformListingFeeUpdatedEvent(
  newPlatformListingFeePercentage: BigInt
): PlatformListingFeeUpdated {
  let platformListingFeeUpdatedEvent =
    changetype<PlatformListingFeeUpdated>(newMockEvent())

  platformListingFeeUpdatedEvent.parameters = new Array()

  platformListingFeeUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "newPlatformListingFeePercentage",
      ethereum.Value.fromUnsignedBigInt(newPlatformListingFeePercentage)
    )
  )

  return platformListingFeeUpdatedEvent
}

export function createWithdrawalSuccessfulEvent(
  owner: Address,
  amount: BigInt
): WithdrawalSuccessful {
  let withdrawalSuccessfulEvent =
    changetype<WithdrawalSuccessful>(newMockEvent())

  withdrawalSuccessfulEvent.parameters = new Array()

  withdrawalSuccessfulEvent.parameters.push(
    new ethereum.EventParam("owner", ethereum.Value.fromAddress(owner))
  )
  withdrawalSuccessfulEvent.parameters.push(
    new ethereum.EventParam("amount", ethereum.Value.fromUnsignedBigInt(amount))
  )

  return withdrawalSuccessfulEvent
}
