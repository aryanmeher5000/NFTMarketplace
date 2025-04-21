import { graphApiClient, metadataApiClient } from "./apiClients";
import { NFTMetadata } from "./interfaces";

interface InputProps {
  query: string;
  queryName: string;
  endpoint: string;
  variables?: Record<string, string>;
}

interface GraphResponseData<T> {
  [key: string]: { nftAddress: string; tokenId: string } & T;
}

async function fetchMarketplaceData<T>({ query, queryName, endpoint, variables }: InputProps) {
  let graphData: GraphResponseData<T>[string] | null, alchemyData: NFTMetadata | null;
  try {
    const res = await graphApiClient.post<{ data: GraphResponseData<T> }>(
      endpoint,
      { query, variables },
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    if (!res.data) return null;

    graphData = res.data.data[queryName];
  } catch (err) {
    console.error(err);
    return null;
  }

  try {
    const res = await metadataApiClient.get<NFTMetadata>("/getNFTMetadata", {
      params: { contractAddress: graphData.nftAddress, tokenId: graphData.tokenId },
    });
    if (!res.data) return null;

    alchemyData = res.data;
  } catch (err) {
    console.error(err);
    return null;
  }

  return { ...graphData, metadata: alchemyData };
}

export default fetchMarketplaceData;
