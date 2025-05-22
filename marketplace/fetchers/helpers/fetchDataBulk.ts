import fetchGraphDataBulk from "./fetchGraphdataBulk";
import { fetchNFTMetadataBulk } from "./fetchNFTMetadataBulk";
import { BasicMetadata, BasicNFTData, Token } from "./interfaces";

export type ReturnDataBulk<T extends BasicNFTData> = {
  [key: string]: Array<T & { metadata?: BasicMetadata }>;
} & {
  marketplace?: {
    totalActiveListings: string;
    totalActiveAuctions: string;
  };
  user?: {
    totalActiveListings: string;
    totalActiveAuctions: string;
    totalFailedListings: string;
    totalFailedAuctions: string;
    totalItemsSold: string;
    totalItemsAuctioned: string;
    totalListingsBought: string;
    totalAuctionsWon: string;
  };
  collection?: {
    totalActiveListings: string;
    totalActiveAuctions: string;
    totalCollectionVolume: string;
    totalItemSold: string;
    totalItemAuctioned: string;
  };
};

async function fetchDataBulk<G extends BasicNFTData>(
  query: string,
  keyName: string,
  variables: Record<string, string | number>,
  options?: {
    includesUser?: boolean;
    includesCollection?: boolean;
    includesMarketplace?: boolean;
  }
): Promise<ReturnDataBulk<G>> {
  const { includesUser = false, includesCollection = false, includesMarketplace = false } = options || {};

  try {
    // 1. Fetch data from The Graph
    const graphResponse = await fetchGraphDataBulk<G>(query, variables, keyName);

    const nftData: G[] = graphResponse?.[keyName] ?? [];
    const totalActiveListings = graphResponse?.marketplace?.totalActiveListings ?? "0";
    const totalActiveAuctions = graphResponse?.marketplace?.totalActiveAuctions ?? "0";

    // 2. If no data, return early with empty array
    if (nftData.length === 0) {
      return {
        [keyName]: [],
        ...(includesMarketplace && {
          marketplace: { totalActiveListings, totalActiveAuctions },
        }),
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
      };
    });

    return {
      [keyName]: enrichedNFTs,
      ...(includesMarketplace && { marketplace: graphResponse?.marketplace }),
      ...(includesUser && { user: graphResponse?.user }),
      ...(includesCollection && { collection: graphResponse?.collection }),
    } as ReturnDataBulk<G>;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Error in fetchDataBulk:", message);
    throw new Error(`Failed to fetch NFT data: ${message}`);
  }
}

export default fetchDataBulk;
