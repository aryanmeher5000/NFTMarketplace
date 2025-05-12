import { graphApiClient, metadataApiClient } from "./apiClients";
import { BasicMetadata, BasicNFTData } from "./interfaces";

interface GraphData<T extends BasicNFTData> {
  [key: string]: T;
}

interface NFTMetadata {
  raw: BasicMetadata;
}

type ReturnData<T> = T & { metaData?: NFTMetadata["raw"] };

async function fetchData<G extends BasicNFTData>(
  endpoint: "listing" | "auction",
  query: string,
  keyName: string,
  variables: Record<string, string | number>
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

    //check data integrity
    if (!graphResponse?.data?.data) {
      console.error(graphResponse?.data);
      throw new Error(`Failed to fetch basic NFT data from ${queryEndpoint}. Response: ${JSON.stringify(graphResponse)}`);
    }

    //fetch metadata about the nft
    const { nftAddress, tokenId } = graphResponse.data.data[keyName];
    const metaData = await metadataApiClient.get<NFTMetadata>("/getNFTMetadata", {
      params: { nftAddress, tokenId },
      headers: { "Content-Type": "application/json", Accept: "application/json" },
    });

    //check data integrity
    if (!metaData.data) {
      console.error(metaData?.data);
      throw new Error("Failed to fetch NFT metadata batch. Invalid response structure.");
    }

    //return data in more convinient form
    const data: ReturnData<G> = { ...graphResponse.data.data[keyName], metaData: metaData.data.raw };
    return data;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`Error in fetchData: ${errorMessage}`, error);
    throw new Error(`Failed to fetch NFT data: ${errorMessage}`);
  }
}

export default fetchData;
