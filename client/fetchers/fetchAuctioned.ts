import fetchGraphData from "@/fetchers/helpers/fetchGraphdata";
import fetchMetaData from "@/fetchers/helpers/fetchMetadata";
import { Auction, GraphAuctionData } from "./helpers/interfaces";

export default async function fetchAuctioned(id: string): Promise<{ data: Auction | null; error: string | null }> {
  const graphQuery = `query GetAuctioned($id: String!) {
        nftauctioned(id: $id) {
            id
            nftAddress
            tokenId
            seller
            minimumPrice
            endTime
        }
    }`;

  try {
    const graphData = await fetchGraphData<GraphAuctionData>("/nft_marketplace_auction/version/latest", graphQuery, { id });
    if (!graphData) {
      console.error("Error fetching Auctioned Data from The Graph!");
      return { data: null, error: "Error fetching Auctioned NFT Data!" };
    }

    const metadata = await fetchMetaData(graphData.auctionStatrted.nftAddress, graphData.auctionStatrted.tokenId);
    if (!metadata) {
      console.error("Error fetching NFT Metadata from Alchemy!");
      return { data: null, error: "Error fetching Auctioned NFT Metadata!" };
    }

    return { data: { ...graphData.auctionStatrted, metadata }, error: null };
  } catch (err) {
    console.error(err);
    return { data: null, error: "Something went wrong!" };
  }
}
