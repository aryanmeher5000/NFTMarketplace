import fetchGraphData from "./helpers/fetchGraphdata";
import fetchMetaDataBulk from "./helpers/fetchMetadataBulk";
import { GraphListingSoldDataBulk, Listing, Token } from "./helpers/interfaces";

interface InputProps {
  page?: number;
  searchQuery?: string;
}

export default async function fetchSoldListingBulk({
  page = 1,
  searchQuery,
}: InputProps): Promise<{ data: Listing[] | null; error: string | null }> {
  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (page - 1);
  const graphQuery = `query{
    itemSolds{
        id
        nftAddress
        tokenId
        seller
        price
    }
  }`;
  try {
    const graphData = await fetchGraphData<GraphListingSoldDataBulk>("/nft_marketplace_listing/version/latest", graphQuery, {
      skip,
    });
    if (typeof graphData?.itemSolds === "undefined") {
      console.error("Error fetching Listing in BULK from The Graph!");
      return { data: null, error: "Error fetching Listings!" };
    }
    if (Array.isArray(graphData.itemSolds) && graphData?.itemSolds?.length === 0) return { data: [], error: null };

    const queryData: Token[] = graphData?.itemSolds?.map((item) => ({
      contractAddress: item.nftAddress,
      tokenId: item.tokenId,
      tokenType: "ERC721",
    }));

    const nftMetadataArray = await fetchMetaDataBulk(queryData);
    if (!nftMetadataArray?.nfts) {
      console.log("Error fetching Metadata in BULK from Alchemy!");
      return { data: null, error: "Error fetching Listings metadata!" };
    }

    const returnData: Listing[] = nftMetadataArray.nfts?.map((metadata, index) => ({
      ...graphData.itemSolds[index],
      metadata,
    }));
    return { data: returnData, error: null };
  } catch (err) {
    console.error(err);
    return { data: null, error: "Something went wrong, please try again later!" };
  }
}
