import fetchMarketplaceDataBulk from "./helpers/fetchMarketplaceDataBulk";
import { NFTMetadata } from "./helpers/interfaces";

const paramToQueryMap = {
  listing: {
    query: `query GetListingsByUser($walletAddress: String!) {
      itemListeds(where: { seller: $walletAddress }) {
        id 
        nftAddress
        tokenId
      }
    }`,
    endpoint: "/nft_marketplace_listing/version/latest",
    queryName: "itemListeds",
  },

  sold: {
    query: `query GetSellingsByUser($walletAddress: String!) {
      itemSolds(where: { seller: $walletAddress }) {
        id 
        nftAddress
        tokenId
      }
    }`,
    endpoint: "/nft_marketplace_listing/version/latest",
    queryName: "itemSolds",
  },

  auction: {
    query: `query GetAuctionsByUser($walletAddress: String!) {
      auctionStarteds(where: { seller: $walletAddress }) {
        id 
        nftAddress
        tokenId
      }
    }`,
    endpoint: "/nft_marketplace_auction/version/latest",
    queryName: "auctionStarteds",
  },

  auctioned: {
    query: `query GetAuctionedByUser($walletAddress: String!) {
      nftauctioneds(where: { seller: $walletAddress }) {
        id 
        nftAddress
        tokenId
      }
    }`,
    endpoint: "/nft_marketplace_auction/version/latest",
    queryName: "nftauctioneds",
  },

  unauctioned: {
    query: `query GetAuctionEndedByUser($walletAddress: String!) {
      auctionEndeds(where: { seller: $walletAddress }) {
        id 
        nftAddress
        tokenId
      }
    }`,
    endpoint: "/nft_marketplace_auction/version/latest",
    queryName: "auctionEndeds",
  },

  bought_listings: {
    query: `query GetBoughtByUser($walletAddress: String!) {
      itemSolds(where: { buyer: $walletAddress }) {
        id 
        nftAddress
        tokenId
      }
    }`,
    endpoint: "/nft_marketplace_listing/version/latest",
    queryName: "itemSolds",
  },
  bought_auctions: {
    query: `query GetBoughtByUser($walletAddress: String!) {
      nftauctioneds(where: { buyer: $walletAddress }) {
        id 
        nftAddress
        tokenId
      }
    }`,
    endpoint: "/nft_marketplace_auction/version/latest",
    queryName: "nftauctioneds",
  },
};

export interface OutputData {
  id: string;
  nftAddress: string;
  tokenId: string;
  metadata: NFTMetadata;
}

async function fetchDashboardData(
  type: "listing" | "auction" | "sold" | "auctioned" | "unauctioned" | "bought_listings" | "bought_auctions",
  walletAddress: string
): Promise<OutputData[] | null> {
  const { query, queryName, endpoint } = paramToQueryMap[type];
  try {
    return await fetchMarketplaceDataBulk({ query, queryName, endpoint, variables: { walletAddress } });
  } catch (err) {
    console.error(err);
    return null;
  }
}

export default fetchDashboardData;
