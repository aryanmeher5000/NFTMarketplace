import fetchGraphData from "./fetchGraphdata";
import fetchNFTMetadata from "./fetchNFTMetadata";
import { BasicMetadata, BasicNFTData } from "./interfaces";

type ReturnData<T extends BasicNFTData> = T & {
  metadata?: BasicMetadata;
};

async function fetchData<G extends BasicNFTData>(
  query: string,
  keyName: string,
  variables: Record<string, string | number>
): Promise<ReturnData<G> | undefined> {
  try {
    //fetch basic nft data
    const graphResponse = await fetchGraphData<G>(query, variables, keyName);
    if (!graphResponse) return undefined;

    //fetch metadata about the nft
    const { nftAddress, tokenId } = graphResponse[keyName];
    const metadata = await fetchNFTMetadata(nftAddress, tokenId);

    return { ...graphResponse[keyName], metadata };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`Error in fetchData: ${errorMessage}`, error);
    throw new Error(`Failed to fetch NFT data: ${errorMessage}`);
  }
}

export default fetchData;
