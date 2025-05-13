import { graphApiClient, metadataApiClient } from "./apiClients";
import { BasicMetadata, BasicNFTData } from "./interfaces";

interface GraphData<T extends BasicNFTData> {
  [key: string]: T;
}

async function fetchData<G extends BasicNFTData>(
  endpoint: "listing" | "auction",
  query: string,
  keyName: string,
  variables: Record<string, string | number>,
  extraDataKeyName?: string
) {
  const queryEndpoint = `/marketplace_${endpoint}/version/latest`;
  try {
    //fetch basic nft data
    const graphResponse = await graphApiClient.post<{ data: GraphData<G> }>(
      queryEndpoint,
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
      throw new Error(
        `Failed to fetch basic NFT data from ${queryEndpoint}. Response: ${JSON.stringify(graphResponse.data)}`
      );
    }

    //fetch metadata about the nft
    const { nftAddress, tokenId } = graphResponse.data.data[keyName];
    const metaData = await metadataApiClient.get<BasicMetadata>("/getNFTMetadata", {
      params: { contractAddress: nftAddress, tokenId },
      headers: { "Content-Type": "application/json", Accept: "application/json" },
    });

    //check data integrity
    console.log(metaData?.data);
    if (!metaData.data) {
      console.error(metaData?.data);
      throw new Error("Failed to fetch NFT metadata batch. Invalid response structure.");
    }

    //return data in more convinient form
    return {
      ...graphResponse.data.data[keyName],
      metaData: metaData.data,
      ...(extraDataKeyName ? { [extraDataKeyName]: graphResponse.data.data[extraDataKeyName] } : {}),
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`Error in fetchData: ${errorMessage}`, error);
    throw new Error(`Failed to fetch NFT data: ${errorMessage}`);
  }
}

export default fetchData;
