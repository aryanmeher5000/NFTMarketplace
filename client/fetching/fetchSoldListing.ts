import fetchGraphData from "@/fetching/helpers/fetchGraphData";
import fetchMetaData from "@/fetching/helpers/fetchMetadata";
import { GraphListingSoldData, Sold } from "./helpers/interfaces";

export default async function fetchSoldListing(id: string): Promise<{ data: Sold | null; error: string | null }> {
  const graphQuery = `query GetSoldListing($id: String!) {
        itemSold(id: $id) {
            id
            nftAddress
            tokenId
            seller
        }
    }`;

  try {
    const graphData = await fetchGraphData<GraphListingSoldData>("/nft_marketplace_auction/version/latest", graphQuery, {
      id,
    });
    if (!graphData) {
      console.error("Error fetching Auctioned Data from The Graph!");
      return { data: null, error: "Error fetching Sold Listing Data!" };
    }

    const metadata = await fetchMetaData(graphData.itemSold.nftAddress, graphData.itemSold.tokenId);
    if (!metadata) {
      console.error("Error fetching NFT Metadata from Alchemy!");
      return { data: null, error: "Error fetching Sold Listing NFT Metadata!" };
    }

    return { data: { ...graphData.itemSold, metadata }, error: null };
  } catch (err) {
    console.error(err);
    return { data: null, error: "Something went wrong!" };
  }
}
