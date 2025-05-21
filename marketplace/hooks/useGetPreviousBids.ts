import { graphApiClient } from "@/fetchers/helpers/apiClients";
import { useQuery } from "@tanstack/react-query";

export interface PreviousBids {
  id: string;
  highestBid: string;
  highestBidder: string;
  blockTimestamp: string;
}
interface ResponseData {
  newBidMades: PreviousBids[];
}

const graphQuery = `
  query GetPreviousBids($nftAddress: String!, $tokenId: String!, $txHash: String!) {
    newBidMades(
      where: {
        nftAddress: $nftAddress,
        tokenId: $tokenId,
        auctionTransactionHash: $txHash
      }
      first: 20
    ) {
      id
      newHighestBid
      newHighestBidder
      blockTimestamp
    }
  }
`;

function useGetPreviousBids(nftAddress: string, tokenId: string, txHash: string) {
  const endpoint = "/marketplace-indexer/version/latest";

  async function fetchPreviousBids(): Promise<ResponseData["newBidMades"]> {
    try {
      const res = await graphApiClient.post<{ data: ResponseData }>(
        endpoint,
        {
          query: graphQuery,
          variables: { nftAddress, tokenId, txHash },
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      const data = res?.data?.data;

      if (!data) {
        throw new Error(`No insights received from ${endpoint}`);
      }

      return data.newBidMades;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error(`Error in fetchPreviousBids: ${errorMessage}`, error);
      throw new Error(`Failed to fetch NFT data: ${errorMessage}`);
    }
  }

  return useQuery<ResponseData["newBidMades"], Error>({
    queryKey: ["previousBids", nftAddress, tokenId, txHash],
    queryFn: fetchPreviousBids,
    enabled: !!nftAddress && !!tokenId && !!txHash,
  });
}

export default useGetPreviousBids;
