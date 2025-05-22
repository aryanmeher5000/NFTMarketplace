import { graphApiClient } from "./apiClients";
import { BasicNFTData } from "./interfaces";

type MarketplaceStats = {
  totalActiveListings: string;
  totalActiveAuctions: string;
};

type GraphDataBulk<G extends BasicNFTData = BasicNFTData> = {
  marketplace: MarketplaceStats;
} & {
  [entity: string]: G[];
} & {
  user?: {
    totalActiveListings?: string;
    totalActiveAuctions?: string;
    totalFailedListings?: string;
    totalFailedAuctions?: string;
    totalItemsSold?: string;
    totalItemsAuctioned?: string;
    totalListingsBought?: string;
    totalAuctionsWon?: string;
  };
};

type GraphResponse<T extends BasicNFTData> = { data: GraphDataBulk<T> };

export default async function fetchGraphDataBulk<T extends BasicNFTData>(
  query: string,
  variables: Record<string, string | number>,
  keyName: string
): Promise<GraphDataBulk<T> | undefined> {
  const graphEndpoint = "/marketplace-indexer/version/latest";

  try {
    const graphResponse = await graphApiClient.post<GraphResponse<T>>(
      graphEndpoint,
      { query, variables },
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    console.log(graphResponse.data);

    if (graphResponse?.data?.data?.[keyName] === null) return undefined;

    // Check data integrity with better error message
    if (!graphResponse?.data?.data) {
      console.error(graphResponse?.data);
      throw new Error(`Failed to fetch basic NFT data in bulk. Response: ${graphResponse.data}`);
    }

    return graphResponse.data.data;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`Error in fetchDataBulk: ${errorMessage}`, error);
    throw new Error(`Failed to fetch NFT data: ${errorMessage}`);
  }
}
