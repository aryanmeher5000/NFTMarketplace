import fetchGraphData from "@/fetching/helpers/fetchGraphData";
import fetchMetaData from "@/fetching/helpers/fetchMetadata";
import { GraphListingData, Listing } from "./helpers/interfaces";

export default async function fetchListing(id: string): Promise<{ data: Listing | null; error: string | null }> {
  const graphQuery = `query GetListing($id: String!) {
        itemListed(id: $id) {
        id
        nftAddress
        tokenId
        seller
        price
        }
    }`;

  try {
    const graphData = await fetchGraphData<GraphListingData>("/nft_marketplace_listing/version/latest", graphQuery, { id });
    if (!graphData?.itemListed) {
      console.error("Error fetching Listing Data from The Graph!");
      return { data: null, error: "Error fetching Listing!" };
    }

    const metadata = await fetchMetaData(graphData.itemListed.nftAddress, graphData.itemListed.tokenId);
    if (!metadata) {
      console.error("Error fetching Listing Metadata from Alchemy!");
      return { data: null, error: "Error fetching Listing Metadata!" };
    }

    return { data: { ...graphData.itemListed, metadata }, error: null };
  } catch (err) {
    console.error(err);
    return { data: null, error: "Something went wrong, please try again later!" };
  }
}
