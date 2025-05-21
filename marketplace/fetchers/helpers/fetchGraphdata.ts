import { graphApiClient } from "./apiClients";
import { BasicNFTData } from "./interfaces";

interface GraphData<T extends BasicNFTData> {
  [key: string]: T;
}

interface GraphResponse<T extends BasicNFTData> {
  data: GraphData<T>;
}

export default async function fetchGraphData<T extends BasicNFTData>(
  query: string,
  variables: Record<string, string | number>,
  keyName: string
): Promise<GraphData<T> | undefined> {
  const graphEndpoint = "/marketplace-indexer/version/latest";

  try {
    const graphResponse = await graphApiClient.post<GraphResponse<T>>(
      graphEndpoint,
      { query, variables },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    //if the response is successful but null then result was not found - 404
    if (graphResponse?.data?.data[keyName] === null) return undefined;

    //check data integrity and if not valid throw error for error fallback to act in components
    if (!graphResponse?.data?.data[keyName]) {
      console.error(graphResponse?.data);
      throw new Error(`Failed to fetch basic NFT data. Response: ${JSON.stringify(graphResponse.data)}`);
    }

    return graphResponse.data.data;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`Error in fetchData: ${errorMessage}`, error);
    throw new Error(`Failed to fetch NFT data: ${errorMessage}`);
  }
}
