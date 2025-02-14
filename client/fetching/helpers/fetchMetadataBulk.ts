import { metadataApiClient } from "./apiClients";
import { NFTMetadata, Token } from "./interfaces";

async function fetchData(queryData: Token[]) {
  try {
    const res = await metadataApiClient.post<{ nfts: NFTMetadata[] }>(
      "/getNFTMetadataBatch",
      { tokens: queryData },
      {
        headers: { "Content-Type": "application/json", Accept: "application/json" },
      }
    );
    return res.data;
  } catch (err) {
    console.error("Error fetching data from GraphQL Endpoint:", err);
    return null;
  }
}

export default fetchData;
