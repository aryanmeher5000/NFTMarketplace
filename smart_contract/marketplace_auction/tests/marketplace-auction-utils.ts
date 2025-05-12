import { newMockEvent } from "matchstick-as"
import { ethereum, Address, BigInt } from "@graphprotocol/graph-ts"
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
  PlatformFeeUpdated
} from "../generated/marketplace_auction/marketplace_auction"

export function createAuctionCanceledEvent(
  nftAddress: Address,
  tokenId: BigInt,
  seller: Address
): AuctionCanceled {
  let auctionCanceledEvent = changetype<AuctionCanceled>(newMockEvent())

  auctionCanceledEvent.parameters = new Array()

  auctionCanceledEvent.parameters.push(
    new ethereum.EventParam(
      "nftAddress",
      ethereum.Value.fromAddress(nftAddress)
    )
  )
  auctionCanceledEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  auctionCanceledEvent.parameters.push(
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )

  return auctionCanceledEvent
}

export function createAuctionEndedEvent(
  nftAddress: Address,
  tokenId: BigInt,
  highestBidder: Address,
  highestBid: BigInt,
  seller: Address
): AuctionEnded {
  let auctionEndedEvent = changetype<AuctionEnded>(newMockEvent())

  auctionEndedEvent.parameters = new Array()

  auctionEndedEvent.parameters.push(
    new ethereum.EventParam(
      "nftAddress",
      ethereum.Value.fromAddress(nftAddress)
    )
  )
  auctionEndedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  auctionEndedEvent.parameters.push(
    new ethereum.EventParam(
      "highestBidder",
      ethereum.Value.fromAddress(highestBidder)
    )
  )
  auctionEndedEvent.parameters.push(
    new ethereum.EventParam(
      "highestBid",
      ethereum.Value.fromUnsignedBigInt(highestBid)
    )
  )
  auctionEndedEvent.parameters.push(
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )

  return auctionEndedEvent
}

export function createAuctionIntervalsUpdatedEvent(
  oldMin: BigInt,
  oldMax: BigInt,
  newMin: BigInt,
  newMax: BigInt
): AuctionIntervalsUpdated {
  let auctionIntervalsUpdatedEvent =
    changetype<AuctionIntervalsUpdated>(newMockEvent())

  auctionIntervalsUpdatedEvent.parameters = new Array()

  auctionIntervalsUpdatedEvent.parameters.push(
    new ethereum.EventParam("oldMin", ethereum.Value.fromUnsignedBigInt(oldMin))
  )
  auctionIntervalsUpdatedEvent.parameters.push(
    new ethereum.EventParam("oldMax", ethereum.Value.fromUnsignedBigInt(oldMax))
  )
  auctionIntervalsUpdatedEvent.parameters.push(
    new ethereum.EventParam("newMin", ethereum.Value.fromUnsignedBigInt(newMin))
  )
  auctionIntervalsUpdatedEvent.parameters.push(
    new ethereum.EventParam("newMax", ethereum.Value.fromUnsignedBigInt(newMax))
  )

  return auctionIntervalsUpdatedEvent
}

export function createAuctionSettledEvent(
  nftAddress: Address,
  tokenId: BigInt,
  highestBidder: Address,
  highestBid: BigInt,
  seller: Address
): AuctionSettled {
  let auctionSettledEvent = changetype<AuctionSettled>(newMockEvent())

  auctionSettledEvent.parameters = new Array()

  auctionSettledEvent.parameters.push(
    new ethereum.EventParam(
      "nftAddress",
      ethereum.Value.fromAddress(nftAddress)
    )
  )
  auctionSettledEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  auctionSettledEvent.parameters.push(
    new ethereum.EventParam(
      "highestBidder",
      ethereum.Value.fromAddress(highestBidder)
    )
  )
  auctionSettledEvent.parameters.push(
    new ethereum.EventParam(
      "highestBid",
      ethereum.Value.fromUnsignedBigInt(highestBid)
    )
  )
  auctionSettledEvent.parameters.push(
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )

  return auctionSettledEvent
}

export function createAuctionSettlementFailedMarketplaceApprovalRemovedEvent(
  nftAddress: Address,
  tokenId: BigInt,
  highestBidder: Address,
  highestBid: BigInt,
  seller: Address
): AuctionSettlementFailedMarketplaceApprovalRemoved {
  let auctionSettlementFailedMarketplaceApprovalRemovedEvent =
    changetype<AuctionSettlementFailedMarketplaceApprovalRemoved>(
      newMockEvent()
    )

  auctionSettlementFailedMarketplaceApprovalRemovedEvent.parameters =
    new Array()

  auctionSettlementFailedMarketplaceApprovalRemovedEvent.parameters.push(
    new ethereum.EventParam(
      "nftAddress",
      ethereum.Value.fromAddress(nftAddress)
    )
  )
  auctionSettlementFailedMarketplaceApprovalRemovedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  auctionSettlementFailedMarketplaceApprovalRemovedEvent.parameters.push(
    new ethereum.EventParam(
      "highestBidder",
      ethereum.Value.fromAddress(highestBidder)
    )
  )
  auctionSettlementFailedMarketplaceApprovalRemovedEvent.parameters.push(
    new ethereum.EventParam(
      "highestBid",
      ethereum.Value.fromUnsignedBigInt(highestBid)
    )
  )
  auctionSettlementFailedMarketplaceApprovalRemovedEvent.parameters.push(
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )

  return auctionSettlementFailedMarketplaceApprovalRemovedEvent
}

export function createAuctionStartedEvent(
  nftAddress: Address,
  tokenId: BigInt,
  startingPrice: BigInt,
  seller: Address,
  endTime: BigInt
): AuctionStarted {
  let auctionStartedEvent = changetype<AuctionStarted>(newMockEvent())

  auctionStartedEvent.parameters = new Array()

  auctionStartedEvent.parameters.push(
    new ethereum.EventParam(
      "nftAddress",
      ethereum.Value.fromAddress(nftAddress)
    )
  )
  auctionStartedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  auctionStartedEvent.parameters.push(
    new ethereum.EventParam(
      "startingPrice",
      ethereum.Value.fromUnsignedBigInt(startingPrice)
    )
  )
  auctionStartedEvent.parameters.push(
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )
  auctionStartedEvent.parameters.push(
    new ethereum.EventParam(
      "endTime",
      ethereum.Value.fromUnsignedBigInt(endTime)
    )
  )

  return auctionStartedEvent
}

export function createAutomationIntervalUpdatedEvent(
  oldInterval: BigInt,
  newInterval: BigInt
): AutomationIntervalUpdated {
  let automationIntervalUpdatedEvent =
    changetype<AutomationIntervalUpdated>(newMockEvent())

  automationIntervalUpdatedEvent.parameters = new Array()

  automationIntervalUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "oldInterval",
      ethereum.Value.fromUnsignedBigInt(oldInterval)
    )
  )
  automationIntervalUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "newInterval",
      ethereum.Value.fromUnsignedBigInt(newInterval)
    )
  )

  return automationIntervalUpdatedEvent
}

export function createBalanceWithdrawnEvent(amount: BigInt): BalanceWithdrawn {
  let balanceWithdrawnEvent = changetype<BalanceWithdrawn>(newMockEvent())

  balanceWithdrawnEvent.parameters = new Array()

  balanceWithdrawnEvent.parameters.push(
    new ethereum.EventParam("amount", ethereum.Value.fromUnsignedBigInt(amount))
  )

  return balanceWithdrawnEvent
}

export function createMinBidIncrementUpdatedEvent(
  oldIncrement: BigInt,
  newIncrement: BigInt
): MinBidIncrementUpdated {
  let minBidIncrementUpdatedEvent =
    changetype<MinBidIncrementUpdated>(newMockEvent())

  minBidIncrementUpdatedEvent.parameters = new Array()

  minBidIncrementUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "oldIncrement",
      ethereum.Value.fromUnsignedBigInt(oldIncrement)
    )
  )
  minBidIncrementUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "newIncrement",
      ethereum.Value.fromUnsignedBigInt(newIncrement)
    )
  )

  return minBidIncrementUpdatedEvent
}

export function createMinContractBalanceUpdatedEvent(
  newMinContractBalance: BigInt
): MinContractBalanceUpdated {
  let minContractBalanceUpdatedEvent =
    changetype<MinContractBalanceUpdated>(newMockEvent())

  minContractBalanceUpdatedEvent.parameters = new Array()

  minContractBalanceUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "newMinContractBalance",
      ethereum.Value.fromUnsignedBigInt(newMinContractBalance)
    )
  )

  return minContractBalanceUpdatedEvent
}

export function createNewBidMadeEvent(
  nftAddress: Address,
  tokenId: BigInt,
  newHighestBidder: Address,
  newHighestBid: BigInt
): NewBidMade {
  let newBidMadeEvent = changetype<NewBidMade>(newMockEvent())

  newBidMadeEvent.parameters = new Array()

  newBidMadeEvent.parameters.push(
    new ethereum.EventParam(
      "nftAddress",
      ethereum.Value.fromAddress(nftAddress)
    )
  )
  newBidMadeEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  newBidMadeEvent.parameters.push(
    new ethereum.EventParam(
      "newHighestBidder",
      ethereum.Value.fromAddress(newHighestBidder)
    )
  )
  newBidMadeEvent.parameters.push(
    new ethereum.EventParam(
      "newHighestBid",
      ethereum.Value.fromUnsignedBigInt(newHighestBid)
    )
  )

  return newBidMadeEvent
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

export function createPlatformFeeUpdatedEvent(
  oldFee: BigInt,
  newFee: BigInt
): PlatformFeeUpdated {
  let platformFeeUpdatedEvent = changetype<PlatformFeeUpdated>(newMockEvent())

  platformFeeUpdatedEvent.parameters = new Array()

  platformFeeUpdatedEvent.parameters.push(
    new ethereum.EventParam("oldFee", ethereum.Value.fromUnsignedBigInt(oldFee))
  )
  platformFeeUpdatedEvent.parameters.push(
    new ethereum.EventParam("newFee", ethereum.Value.fromUnsignedBigInt(newFee))
  )

  return platformFeeUpdatedEvent
}
