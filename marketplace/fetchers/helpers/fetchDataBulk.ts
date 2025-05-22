import fetchGraphDataBulk from "./fetchGraphdataBulk";
import { fetchNFTMetadataBulk } from "./fetchNFTMetadataBulk";
import { BasicMetadata, BasicNFTData, Token } from "./interfaces";

export type ReturnDataBulk<T extends BasicNFTData> = {
  [key in Exclude<string, ["marketplace", "user"]>]: Array<T & { metadata?: BasicMetadata }>;
} & {
  totalActiveListings: string;
  totalActiveAuctions: string;
} & {
  user?: {
    totalActiveListings?: string;
    totalActiveAuctions?: string;
    totalFailedListings?: string;
    totalFailedAuctions?: string;
    totalItemsSold?: string;
    totalItemsAuctioned?: string;
    totalListingsBought?: string;
    totalAuctionsWon?: string;
  };
};

async function fetchDataBulk<G extends BasicNFTData>(
  query: string,
  keyName: string,
  variables: Record<string, string | number>,
  includesUser: boolean = false
): Promise<ReturnDataBulk<G>> {
  try {
    // 1. Fetch data from The Graph
    const graphResponse = await fetchGraphDataBulk<G>(query, variables, keyName);

    const nftData: G[] = graphResponse?.[keyName] ?? [];
    const totalActiveListings = graphResponse?.marketplace?.totalActiveListings ?? "0";
    const totalActiveAuctions = graphResponse?.marketplace?.totalActiveAuctions ?? "0";

    // 2. If no data found, return early with empty array and totalActiveListings
    if (nftData.length === 0) {
      return {
        [keyName]: [],
        totalActiveListings,
        totalActiveAuctions,
      } as ReturnDataBulk<G>;
    }

    // 3. Prepare tokens for metadata fetch
    const tokens: Token[] = nftData.map(({ nftAddress, tokenId }) => ({
      contractAddress: nftAddress,
      tokenId,
      tokenType: "ERC721",
    }));

    const metadataArray = await fetchNFTMetadataBulk(tokens);

    // 4. Map metadata for quick lookup
    const metadataMap = new Map<string, BasicMetadata>();
    for (const meta of metadataArray ?? []) {
      const key = `${meta.contract.address}-${meta.tokenId}`.toLowerCase();
      metadataMap.set(key, meta);
    }

    // 5. Attach metadata to each NFT
    const enrichedNFTs: Array<G & { metadata?: BasicMetadata }> = nftData.map((item) => {
      const metadataKey = `${item.nftAddress}-${item.tokenId}`.toLowerCase();
      return {
        ...item,
        metadata: metadataMap.get(metadataKey),
        ...(includesUser ? { user: graphResponse?.user } : {}),
      };
    });

    return {
      [keyName]: enrichedNFTs,
      totalActiveListings,
      totalActiveAuctions,
    } as ReturnDataBulk<G>;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Error in fetchDataBulk:", message);
    throw new Error(`Failed to fetch NFT data: ${message}`);
  }
}

export default fetchDataBulk;
