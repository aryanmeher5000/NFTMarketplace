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

const listingGraphQuery = `
  query GetListingInsights($nftAddress: String!, $tokenId: String!) {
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
  }   
`;

const auctionGraphQuery = `
  query GetAuctionInsights($nftAddress: String!, $tokenId: String!) { 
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
  }
`;

function useGetInsights(nftAddress: string, tokenId: string, type: "listing" | "auction") {
  const endpoint = `/marketplace_${type}/version/latest`;
  const query = type === "listing" ? listingGraphQuery : auctionGraphQuery;

  async function fetchInsights() {
    try {
      const res = await graphApiClient.post(
        endpoint,
        {
          query,
          variables: { nftAddress, tokenId },
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      const data = res?.data?.data;
      console.log(res.data);

      if (!data) {
        throw new Error(`No insights received from ${endpoint}`);
      }

      if (type === "listing") {
        return data.itemSolds as ListingInsight[];
      } else {
        return data.auctionSettleds as AuctionInsight[];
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
