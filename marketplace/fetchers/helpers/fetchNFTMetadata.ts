import { metadataApiClient } from "./apiClients";
import { BasicMetadata } from "./interfaces";

export default async function fetchNFTMetadata(
  contractAddress: string,
  tokenId: string
): Promise<BasicMetadata | undefined> {
  try {
    const metaData = await metadataApiClient.get<BasicMetadata>("/getNFTMetadata", {
      params: { contractAddress, tokenId },
      headers: { "Content-Type": "application/json", Accept: "application/json" },
    });

    //check data integrity
    if (!metaData.data) {
      throw new Error("Failed to fetch NFT metadata batch. Invalid response structure.");
    }

    return metaData.data;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to fetch NFT data: ${errorMessage}`);
  }
}
