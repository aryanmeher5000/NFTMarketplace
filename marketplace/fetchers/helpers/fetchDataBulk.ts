import { graphApiClient, metadataApiClient } from "./apiClients";
import { BasicNFTData, NFTMetadata, NFTMetadataBulk, Token } from "./interfaces";

interface GraphDataBulk<T extends BasicNFTData> {
  [key: string]: T[];
}

type ReturnData<T> = T & { metaData?: NFTMetadata["raw"] };

/**
 * Fetches NFT data and metadata in bulk
 * @param endpoint The API endpoint type ("listing" or "auction")
 * @param query GraphQL query string
 * @param keyName Key name in the response that contains the NFT data
 * @param variables Variables for the GraphQL query
 * @returns Combined NFT data with metadata
 */
async function fetchDataBulk<G extends BasicNFTData>(
  endpoint: "listing" | "auction",
  query: string,
  keyName: string,
  variables: Record<string, string | number>
): Promise<ReturnData<G>[]> {
  const queryEndpoint = `/marketplace_${endpoint}/version/latest`;

  try {
    // Fetch basic NFT data
    const graphResponse = await graphApiClient.post<{ data: GraphDataBulk<G> }>(
      queryEndpoint,
      { query, variables },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    // Check data integrity with better error message
    console.log(graphResponse.data.data[keyName]);
    if (!graphResponse?.data?.data) {
      console.error(graphResponse?.data);
      throw new Error(`Failed to fetch basic NFT data from ${queryEndpoint}. Response: ${JSON.stringify(graphResponse)}`);
    }

    const nftData = graphResponse.data.data[keyName];

    // Handle empty result case gracefully
    if (!nftData || nftData.length === 0) {
      return [];
    }

    // Prepare token data for metadata batch request
    const tokenQueries: Token[] = nftData.map((item) => ({
      contractAddress: item.nftAddress,
      tokenId: item.tokenId,
      tokenType: "ERC721",
    }));

    // Fetch metadata for NFTs
    const metadataResponse = await metadataApiClient.post<NFTMetadataBulk>(
      "/getNFTMetadataBatch",
      { tokens: tokenQueries },
      {
        headers: { "Content-Type": "application/json", Accept: "application/json" },
      }
    );

    // Check metadata response integrity
    console.log(metadataResponse.data.nfts[0].contract);
    if (!metadataResponse?.data?.nfts) {
      console.error(metadataResponse?.data);
      throw new Error("Failed to fetch NFT metadata batch. Invalid response structure.");
    }

    // Index metadata for faster retrieval
    const metadataMap = new Map<string, NFTMetadata["raw"]>();
    metadataResponse.data.nfts.forEach((nft) => {
      const key = `${nft.contract.address}-${nft.tokenId}`;
      metadataMap.set(key.toLowerCase(), nft);
    });

    // Combine NFT data with metadata
    return nftData.map((item) => {
      const metadataKey = `${item.nftAddress}-${item.tokenId}`.toLowerCase();
      const metadata = metadataMap.get(metadataKey);
      return { ...item, metaData: metadata };
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`Error in fetchDataBulk: ${errorMessage}`, error);
    throw new Error(`Failed to fetch NFT data: ${errorMessage}`);
  }
}

export default fetchDataBulk;
