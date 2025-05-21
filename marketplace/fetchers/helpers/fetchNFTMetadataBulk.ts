import { metadataApiClient } from "./apiClients";
import { BasicMetadata, Token } from "./interfaces";

interface NFTMetadataBulk {
  nfts: BasicMetadata[];
}

export async function fetchNFTMetadataBulk(tokenQueries: Token[]): Promise<BasicMetadata[] | undefined> {
  try {
    // Fetch metadata for NFTs
    const metadataResponse = await metadataApiClient.post<NFTMetadataBulk>(
      "/getNFTMetadataBatch",
      { tokens: tokenQueries },
      {
        headers: { "Content-Type": "application/json", Accept: "application/json" },
      }
    );

    // Check metadata response integrity
    if (!metadataResponse?.data?.nfts) {
      console.error(metadataResponse?.data);
      throw new Error("Failed to fetch NFT metadata batch. Invalid response structure.");
    }

    return metadataResponse.data.nfts;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`Error in fetchDataBulk: ${errorMessage}`, error);
    throw new Error(`Failed to fetch NFT data: ${errorMessage}`);
  }
}
