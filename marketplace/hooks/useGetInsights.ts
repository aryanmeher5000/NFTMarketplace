import { graphApiClient } from "@/fetchers/helpers/apiClients";
import { useQuery } from "@tanstack/react-query";

export interface ListingInsight {
  id: string;
  seller: string;
  buyer: string;
  nftPrice: string;
  blockTimestamp: string;
}

export interface AuctionInsight {
  id: string;
  seller: string;
  highestBidder: string;
  highestBid: string;
  blockTimestamp: string;
}

export interface UserStats {
  totalItemsSold: string;
  totalItemsAuctioned: string;
  totalFailedListings: string;
  totalFailedAuctions: string;
}

export interface ListingInsightResponse {
  itemSolds: ListingInsight[];
  user: UserStats;
}

export interface AuctionInsightResponse {
  auctionSettleds: AuctionInsight[];
  user: UserStats;
}

const listingGraphQuery = `
  query GetListingInsights($nftAddress: String!, $tokenId: String!, sellerId: Bytes!) {
    itemSolds(
      where: {
        nftAddress: $nftAddress,
        tokenId: $tokenId
      },
      first: 20
    ) {
      id
      seller
      buyer
      nftPrice
      blockTimestamp
    }
    user(id: $sellerId){
      totalItemsSold
      totalItemsAuctioned
      totalFailedListings
      totalFailedAuctions
    }
  }   
`;

const auctionGraphQuery = `
  query GetAuctionInsights($nftAddress: String!, $tokenId: String!, sellerId: Bytes!) { 
    auctionSettleds(
      where: {
        nftAddress: $nftAddress,
        tokenId: $tokenId
      },
      first: 20
    ) {
      id
      seller
      highestBid
      highestBidder
      blockTimestamp
    }
    user(id: $sellerId){
      totalItemsSold
      totalItemsAuctioned
      totalFailedListings
      totalFailedAuctions
    }
  }
`;

function useGetInsights(type: "listing" | "auction", nftAddress?: string, tokenId?: string, sellerId?: string) {
  const endpoint = `/marketplace-indexer/version/latest`;
  const query = type === "listing" ? listingGraphQuery : auctionGraphQuery;

  async function fetchInsights() {
    try {
      const res = await graphApiClient.post(
        endpoint,
        {
          query,
          variables: { nftAddress, tokenId, sellerId },
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      const data = res?.data?.data;

      if (!data) throw new Error(`No insights received from ${endpoint}`);

      if (type === "listing") {
        return data as ListingInsightResponse;
      } else {
        return data as AuctionInsightResponse;
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error(`Error in fetchInsights: ${errorMessage}`, error);
      throw new Error(`Failed to fetch NFT data: ${errorMessage}`);
    }
  }

  return useQuery({
    queryKey: ["insights", nftAddress, tokenId, type],
    queryFn: fetchInsights,
    enabled: !!nftAddress && !!tokenId,
  });
}

export default useGetInsights;
