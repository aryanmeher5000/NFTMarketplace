/*----- Basic Interfaces -----*/
interface BasicNFTData {
  id: string;
  nftAddress: string;
  tokenId: string;
  seller: string;
  blockTimestamp: string;
}

interface BasicMetadata {
  contract: { address: string; name?: string; symbol?: string };
  description?: string;
  tokenId: string;
  tokenUri?: string;
  raw: { metadata: { name?: string; image?: string; attributes?: { value: string; trait_type: string }[] } };
  collection?: { name?: string; bannerImageUrl?: string };
}

interface BasicContractMetdata {
  address: string;
  name: string;
  symbol: string;
  totalSupply: string;
  contractDeployer: string;
  openseaMetadata: {
    collectionName: string;
    imageUrl: string;
    description: string;
    externalUrl: string;
  };
}

interface BasicTransactionData {
  id: string;
  nftAddress: string;
  tokenId: string;
  blockNumber: string;
  blockTimestamp: string;
  transactionHash: string;
}

interface Token {
  contractAddress: string;
  tokenId: string;
  tokenType: "ERC721";
}

interface MarketplaceInsights {
  totalActiveListings: string;
  totalActiveAuctions: string;
  totalVolume: string;
  totalUsers: string;
  totalCollections: string;
}

/*----- Listing Related Interfaces -----*/
interface ListingGraphdata extends BasicNFTData {
  price: string;
}

interface ListingData extends ListingGraphdata {
  metadata?: BasicMetadata;
}

interface SoldGraphdata extends BasicNFTData {
  buyer: string;
  price: string;
}

interface SoldData extends SoldGraphdata {
  metadata?: BasicMetadata;
}

interface DelistingGraphdata extends BasicNFTData {
  price: string;
}

interface DelistingData extends DelistingGraphdata {
  metadata?: BasicMetadata;
}

interface RelistingGraphdata extends BasicNFTData {
  price: string;
}

interface RelistingData extends RelistingGraphdata {
  metadata?: BasicMetadata;
}

interface ListingFailedGraphdata extends BasicNFTData {
  price: string;
}

interface ListingFailedData extends ListingFailedGraphdata {
  metadata?: BasicMetadata;
}

/*----- Auction Related Interfaces -----*/
interface AuctionGraphdata extends BasicNFTData {
  highestBid: string;
  highestBidder: string;
  startingPrice: string;
  transactionHash: string;
  endTime: string;
}

interface AuctionData extends AuctionGraphdata {
  metadata?: BasicMetadata;
}

interface AuctionedGraphdata extends BasicNFTData {
  highestBid: string;
  highestBidder: string;
  startingPrice: string;
  auctionTransactionHash: string;
}

interface AuctionedData extends AuctionedGraphdata {
  metadata?: BasicMetadata;
}

interface AuctionEndedGraphdata extends BasicNFTData {
  startingPrice: string;
}

interface AuctionEndedData extends AuctionEndedGraphdata {
  metadata?: BasicMetadata;
}

interface AuctionCanceledGraphdata extends BasicNFTData {
  startingPrice: string;
}

interface AuctionCanceledData extends AuctionCanceledGraphdata {
  metadata?: BasicMetadata;
}

interface AuctionFailedGraphdata extends BasicNFTData {
  highestBid: string;
  highestBidder: string;
  auctionTransactionHash: string;
}

interface AuctionFailedData extends AuctionFailedGraphdata {
  metadata?: BasicMetadata;
}

/*----- Export Things -----*/

export type {
  BasicNFTData,
  BasicMetadata,
  BasicContractMetdata,
  BasicTransactionData,
  Token,
  MarketplaceInsights,
  ListingGraphdata,
  ListingData,
  AuctionGraphdata,
  AuctionData,
  SoldGraphdata,
  SoldData,
  AuctionedGraphdata,
  AuctionedData,
  DelistingGraphdata,
  DelistingData,
  AuctionEndedGraphdata,
  AuctionEndedData,
  AuctionCanceledGraphdata,
  AuctionCanceledData,
  AuctionFailedGraphdata,
  AuctionFailedData,
  RelistingGraphdata,
  RelistingData,
  ListingFailedGraphdata,
  ListingFailedData,
};
