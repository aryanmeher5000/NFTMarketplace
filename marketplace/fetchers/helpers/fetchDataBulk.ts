import fetchGraphDataBulk from "./fetchGraphdataBulk";
import { fetchNFTMetadataBulk } from "./fetchNFTMetadataBulk";
import { BasicMetadata, BasicNFTData, Token } from "./interfaces";

type ReturnDataBulk<T extends BasicNFTData> = Array<T & { metadata?: BasicMetadata }>;

async function fetchDataBulk<G extends BasicNFTData>(
  query: string,
  keyName: string,
  variables: Record<string, string | number>
): Promise<ReturnDataBulk<G>> {
  try {
    // Fetch basic NFT data
    const graphResponse = await fetchGraphDataBulk<G>(query, variables, keyName);
    if (!graphResponse || graphResponse[keyName]?.length === 0) return [];

    // Prepare token data for metadata batch request
    const tokenQueries: Token[] = graphResponse[keyName].map((item) => ({
      contractAddress: item.nftAddress,
      tokenId: item.tokenId,
      tokenType: "ERC721",
    }));

    const metadata = await fetchNFTMetadataBulk(tokenQueries);
    if (!metadata) return graphResponse[keyName];

    // Index metadata for faster retrieval
    const metadataMap = new Map<string, BasicMetadata>();
    metadata.forEach((nft) => {
      const key = `${nft.contract.address}-${nft.tokenId}`;
      metadataMap.set(key.toLowerCase(), nft);
    });

    // Combine NFT data with metadata
    return graphResponse[keyName].map((item) => {
      const metadataKey = `${item.nftAddress}-${item.tokenId}`.toLowerCase();
      return { ...item, metadata: metadataMap.get(metadataKey) };
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`Error in fetchDataBulk: ${errorMessage}`, error);
    throw new Error(`Failed to fetch NFT data: ${errorMessage}`);
  }
}

export default fetchDataBulk;
