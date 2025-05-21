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
    collectionName: "foo";
    imageUrl: "foo";
    description: "foo";
    externalUrl: "foo";
  };
}

interface Token {
  contractAddress: string;
  tokenId: string;
  tokenType: "ERC721";
}

/*----- Listing Related Interfaces -----*/
interface ListingGraphdata extends BasicNFTData {
  price: string;
}

interface ListingData extends ListingGraphdata {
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

/*----- Export Things -----*/

export type {
  BasicNFTData,
  BasicMetadata,
  BasicContractMetdata,
  Token,
  ListingGraphdata,
  ListingData,
  AuctionGraphdata,
  AuctionData,
};
