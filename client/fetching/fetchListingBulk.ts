import fetchGraphData from "./helpers/fetchGraphData";
import fetchMetaDataBulk from "./helpers/fetchMetadataBulk";
import { GraphListingDataBulk, Listing, Token } from "./helpers/interfaces";

interface InputProps {
  page?: number;
  searchQuery?: string;
}

export default async function fetchListingBulk({
  page = 1,
  searchQuery,
}: InputProps): Promise<{ data: Listing[] | null; error: string | null }> {
  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (page - 1);
  const graphQuery = `query{
      itemListeds{
          id
          nftAddress
          tokenId
          seller
          price
      }
  }`;
  try {
    const graphData = await fetchGraphData<GraphListingDataBulk>("/nft_marketplace_listing/version/latest", graphQuery, {
      skip,
    });
    if (typeof graphData?.itemListeds === "undefined") {
      console.error("Error fetching Listings in BULK from The Graph!");
      return { data: null, error: "Error fetching Listings!" };
    }
    if (Array.isArray(graphData.itemListeds) && graphData?.itemListeds?.length === 0) return { data: [], error: null };

    const queryData: Token[] = graphData?.itemListeds?.map((item) => ({
      contractAddress: item.nftAddress,
      tokenId: item.tokenId,
      tokenType: "ERC721",
    }));

    const nftMetadataArray = await fetchMetaDataBulk(queryData);
    if (!nftMetadataArray?.nfts) {
      console.log("Error fetching Listings Metadata in BULK from Alchemy!");
      return { data: null, error: "Error fetching Listings metadata!" };
    }

    const returnData: Listing[] = nftMetadataArray.nfts?.map((metadata, index) => ({
      ...graphData.itemListeds[index],
      metadata,
    }));
    return { data: returnData, error: null };
  } catch (err) {
    console.error(err);
    return { data: null, error: "Something went wrong, please try again later!" };
  }
}
