import { graphApiClient, metadataApiClient } from "./apiClients";
import { NFTMetadata } from "./interfaces";

interface InputProps {
  query: string;
  queryName: string;
  endpoint: string;
  variables?: Record<string, string | number>;
}

interface GraphResponseData<T> {
  [key: string]: ({ nftAddress: string; tokenId: string } & T)[];
}

async function fetchMarketplaceDataBulk<T>({ query, queryName, endpoint, variables }: InputProps) {
  let graphData: GraphResponseData<T>[string] | null, alchemyData: { nfts: NFTMetadata[] } | null;

  try {
    const res = await graphApiClient.post<{ data: GraphResponseData<T> }>(
      endpoint,
      { query, variables },
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    if (!res.data.data) return null;

    graphData = res.data.data[queryName];
  } catch (err) {
    console.log(err);
    return null;
  }

  try {
    if (graphData.length === 0) return [];
    const tokens = graphData?.map((item) => ({
      contractAddress: item.nftAddress,
      tokenId: item.tokenId,
      tokenType: "ERC721",
    }));
    const res = await metadataApiClient.post<{ nfts: NFTMetadata[] }>("/getNFTMetadataBatch", { tokens });
    if (!res.data) return null;

    alchemyData = res.data;
  } catch (err) {
    console.error(err);
    return null;
  }

  return alchemyData.nfts.map((item, index) => ({ ...graphData[index], metadata: item }));
}

export default fetchMarketplaceDataBulk;
