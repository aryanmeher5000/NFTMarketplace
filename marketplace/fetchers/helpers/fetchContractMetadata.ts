import { metadataApiClient } from "./apiClients";
import { BasicContractMetdata } from "./interfaces";

export default async function fetchContractMetadata(contractAddress: string): Promise<BasicContractMetdata | undefined> {
  try {
    const metaData = await metadataApiClient.get<BasicContractMetdata>("/getContractMetadata", {
      params: { contractAddress },
      headers: { "Content-Type": "application/json", Accept: "application/json" },
    });

    if (!metaData.data) {
      console.error(metaData?.data);
      throw new Error("Failed to fetch NFT metadata batch. Invalid response structure.");
    }

    return metaData.data;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`Error in fetchData: ${errorMessage}`, error);
    throw new Error(`Failed to fetch NFT data: ${errorMessage}`);
  }
}
