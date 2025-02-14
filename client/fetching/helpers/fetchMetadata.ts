import { metadataApiClient } from "./apiClients";
import { NFTMetadata } from "./interfaces";

async function fetchData(contractAddress: string, tokenId: string) {
  try {
    const res = await metadataApiClient.get<NFTMetadata>("/getNFTMetadata", {
      params: { contractAddress, tokenId },
      headers: { "Content-Type": "application/json", Accept: "application/json" },
    });
    return res.data;
  } catch (err) {
    console.error("Error fetching data from GraphQL Endpoint:", err);
    return null;
  }
}

export default fetchData;
