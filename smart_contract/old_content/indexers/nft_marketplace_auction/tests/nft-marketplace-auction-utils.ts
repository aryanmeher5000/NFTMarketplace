import { newMockEvent } from "matchstick-as"
import { ethereum, Address, BigInt } from "@graphprotocol/graph-ts"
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
  PlatformFeeUpdated1
} from "../generated/NFT_Marketplace_Auction/NFT_Marketplace_Auction"

export function createAuctionCanceledEvent(
  nftAddress: Address,
  tokenId: BigInt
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

  return auctionCanceledEvent
}

export function createAuctionEndedEvent(
  nftAddress: Address,
  tokenId: BigInt,
  seller: Address,
  minAskedPrice: BigInt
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
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )
  auctionEndedEvent.parameters.push(
    new ethereum.EventParam(
      "minAskedPrice",
      ethereum.Value.fromUnsignedBigInt(minAskedPrice)
    )
  )

  return auctionEndedEvent
}

export function createAuctionStartedEvent(
  nftAddress: Address,
  tokenId: BigInt,
  seller: Address,
  minimumPrice: BigInt,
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
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )
  auctionStartedEvent.parameters.push(
    new ethereum.EventParam(
      "minimumPrice",
      ethereum.Value.fromUnsignedBigInt(minimumPrice)
    )
  )
  auctionStartedEvent.parameters.push(
    new ethereum.EventParam(
      "endTime",
      ethereum.Value.fromUnsignedBigInt(endTime)
    )
  )

  return auctionStartedEvent
}

export function createBalanceWithdrawnEvent(
  account: Address,
  amount: BigInt
): BalanceWithdrawn {
  let balanceWithdrawnEvent = changetype<BalanceWithdrawn>(newMockEvent())

  balanceWithdrawnEvent.parameters = new Array()

  balanceWithdrawnEvent.parameters.push(
    new ethereum.EventParam("account", ethereum.Value.fromAddress(account))
  )
  balanceWithdrawnEvent.parameters.push(
    new ethereum.EventParam("amount", ethereum.Value.fromUnsignedBigInt(amount))
  )

  return balanceWithdrawnEvent
}

export function createMarketplaceNotApprovedAuctionSettlementFailedEvent(
  nftAddress: Address,
  tokenId: BigInt,
  seller: Address,
  bidder: Address
): MarketplaceNotApprovedAuctionSettlementFailed {
  let marketplaceNotApprovedAuctionSettlementFailedEvent =
    changetype<MarketplaceNotApprovedAuctionSettlementFailed>(newMockEvent())

  marketplaceNotApprovedAuctionSettlementFailedEvent.parameters = new Array()

  marketplaceNotApprovedAuctionSettlementFailedEvent.parameters.push(
    new ethereum.EventParam(
      "nftAddress",
      ethereum.Value.fromAddress(nftAddress)
    )
  )
  marketplaceNotApprovedAuctionSettlementFailedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  marketplaceNotApprovedAuctionSettlementFailedEvent.parameters.push(
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )
  marketplaceNotApprovedAuctionSettlementFailedEvent.parameters.push(
    new ethereum.EventParam("bidder", ethereum.Value.fromAddress(bidder))
  )

  return marketplaceNotApprovedAuctionSettlementFailedEvent
}

export function createNFTAuctionedEvent(
  nftAddress: Address,
  tokenId: BigInt,
  seller: Address,
  owner: Address,
  buyer: Address,
  price: BigInt,
  royaltyAmount: BigInt,
  platformFee: BigInt
): NFTAuctioned {
  let nftAuctionedEvent = changetype<NFTAuctioned>(newMockEvent())

  nftAuctionedEvent.parameters = new Array()

  nftAuctionedEvent.parameters.push(
    new ethereum.EventParam(
      "nftAddress",
      ethereum.Value.fromAddress(nftAddress)
    )
  )
  nftAuctionedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  nftAuctionedEvent.parameters.push(
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )
  nftAuctionedEvent.parameters.push(
    new ethereum.EventParam("owner", ethereum.Value.fromAddress(owner))
  )
  nftAuctionedEvent.parameters.push(
    new ethereum.EventParam("buyer", ethereum.Value.fromAddress(buyer))
  )
  nftAuctionedEvent.parameters.push(
    new ethereum.EventParam("price", ethereum.Value.fromUnsignedBigInt(price))
  )
  nftAuctionedEvent.parameters.push(
    new ethereum.EventParam(
      "royaltyAmount",
      ethereum.Value.fromUnsignedBigInt(royaltyAmount)
    )
  )
  nftAuctionedEvent.parameters.push(
    new ethereum.EventParam(
      "platformFee",
      ethereum.Value.fromUnsignedBigInt(platformFee)
    )
  )

  return nftAuctionedEvent
}

export function createNewBidMadeEvent(
  nftAddress: Address,
  tokenId: BigInt,
  bidder: Address,
  biddingAmount: BigInt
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
    new ethereum.EventParam("bidder", ethereum.Value.fromAddress(bidder))
  )
  newBidMadeEvent.parameters.push(
    new ethereum.EventParam(
      "biddingAmount",
      ethereum.Value.fromUnsignedBigInt(biddingAmount)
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
  newFee: BigInt
): PlatformFeeUpdated {
  let platformFeeUpdatedEvent = changetype<PlatformFeeUpdated>(newMockEvent())

  platformFeeUpdatedEvent.parameters = new Array()

  platformFeeUpdatedEvent.parameters.push(
    new ethereum.EventParam("newFee", ethereum.Value.fromUnsignedBigInt(newFee))
  )

  return platformFeeUpdatedEvent
}

export function createPlatformFeeUpdated1Event(
  newFee: BigInt
): PlatformFeeUpdated1 {
  let platformFeeUpdated1Event = changetype<PlatformFeeUpdated1>(newMockEvent())

  platformFeeUpdated1Event.parameters = new Array()

  platformFeeUpdated1Event.parameters.push(
    new ethereum.EventParam("newFee", ethereum.Value.fromUnsignedBigInt(newFee))
  )

  return platformFeeUpdated1Event
}
