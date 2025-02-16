import fetchGraphData from "@/fetching/helpers/fetchGraphData";
import fetchMetaData from "@/fetching/helpers/fetchMetadata";
import { Auction, GraphAuctionData } from "./helpers/interfaces";

export default async function fetchAuction(id: string): Promise<{ data: Auction | null; error: string | null }> {
  const graphQuery = `query GetAuction($id: String!) {
        auctionStarted(id: $id) {
        id
        nftAddress
        tokenId
        seller
        minimumPrice
        endTime
        }
    }`;

  const bidQuery = `query GetBid($nftAddress:String!, $tokenId:String!){
        newBidMade(nftAdddress: $nftAddress, tokenId: $tokenId){
          bidder
          highestBidder
        }
    }`;

  try {
    const graphData = await fetchGraphData<GraphAuctionData>("/nft_marketplace_auction/version/latest", graphQuery, { id });
    if (!graphData) {
      console.error("Error fetching Auction Data from The Graph!");
      return { data: null, error: "Error fetching Auction Data!" };
    }

    const metadata = await fetchMetaData(graphData.auctionStatrted.nftAddress, graphData.auctionStatrted.tokenId);
    if (!metadata) {
      console.error("Error fetching NFT Metadata from Alchemy!");
      return { data: null, error: "Error fetching Auction Metadata!" };
    }

    return { data: { ...graphData.auctionStatrted, metadata }, error: null };
  } catch (err) {
    console.error(err);
    return { data: null, error: "Something went wrong!" };
  }
}
