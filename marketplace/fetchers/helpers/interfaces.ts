/*----- Basic Interfaces -----*/

interface BasicMetadata {
  contract: { address: string; name?: string; symbol?: string };
  description?: string;
  tokenId: string;
  tokenUri?: string;
  raw: { metadata: { name?: string; image?: string; attributes?: { value: string; trait_type: string }[] } };
  collection?: { name?: string; bannerImageUrl?: string };
}

interface BasicNFTData {
  id: string;
  nftAddress: string;
  tokenId: string;
}

interface NFTMetadata {
  raw: BasicMetadata;
}

interface Token {
  contractAddress: string;
  tokenId: string;
  tokenType: "ERC721";
}

/*----- Listing Related Interfaces -----*/

interface ListingData extends BasicNFTData {
  seller: string;
  price: string;
}

interface GraphListingData {
  itemListed: ListingData;
}

interface GraphListingDataBulk {
  itemListeds: ListingData[];
}

interface Listing extends ListingData {
  metadata: NFTMetadata;
}

interface ListingBulk extends ListingData {
  metadata: BasicMetadata;
}

/*----- Sold Listing Related Interfaces -----*/

interface ListingSoldData extends ListingData {
  buyer: string;
}

interface GraphListingSoldData {
  itemSold: ListingSoldData;
}

interface GraphListingSoldDataBulk {
  itemSolds: ListingSoldData[];
}

interface Sold extends ListingSoldData {
  metadata: NFTMetadata;
}

/*----- Auction Related Interfaces -----*/

interface AuctionData extends BasicNFTData {
  seller: string;
  startingPrice: string;
  endsAt: string;
  highestBid: string;
  highestBidder: string;
}

interface GraphAuctionData {
  auctionStarted: AuctionData;
  newBidMades: [
    {
      id: string;
      newHighestBid: string;
      newHighestBidder: string;
    }
  ];
}

interface GraphAuctionDataBulk {
  auctionStatrteds: AuctionData[];
}

interface Auction extends AuctionData {
  metadata: NFTMetadata;
}

/*----- Auctioned Related Data -----*/

interface AuctionedData extends BasicNFTData {
  seller: string;
  startingPrice: string;
  endsAt: string;
  price: string;
  buyer: string;
}

interface GraphAuctionedData {
  nftauctioned: AuctionData;
}

interface GraphAuctionedDataBulk {
  nftauctioneds: AuctionedData[];
}

interface Auctioned extends AuctionedData {
  metadata: NFTMetadata;
}

/*----- Export Things -----*/

export type {
  BasicMetadata,
  NFTMetadata,
  BasicNFTData,
  Token,
  ListingData,
  GraphListingData,
  GraphListingDataBulk,
  GraphListingSoldData,
  GraphListingSoldDataBulk,
  GraphAuctionData,
  GraphAuctionDataBulk,
  GraphAuctionedData,
  GraphAuctionedDataBulk,
  Listing,
  ListingBulk,
  Sold,
  Auction,
  Auctioned,
};
