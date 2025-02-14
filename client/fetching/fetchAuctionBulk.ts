import fetchGraphData from "./helpers/fetchGraphData";
import fetchMetaDataBulk from "./helpers/fetchMetadataBulk";
import { Auction, Token, GraphAuctionDataBulk } from "./helpers/interfaces";

interface InputProps {
  page?: number;
  searchQuery?: string;
}

export default async function fetchAuctionBulk({
  page = 1,
  searchQuery,
}: InputProps): Promise<{ data: Auction[] | null; error: string | null }> {
  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (page - 1);
  const graphQuery = `query{
    auctionStarteds{
        id
        nftAddress
        tokenId
        seller
        minimumPrice
    }
  }`;
  try {
    const graphData = await fetchGraphData<GraphAuctionDataBulk>("/nft_marketplace_auction/version/latest", graphQuery, {
      skip,
    });
    if (typeof graphData?.auctionStatrteds === "undefined") {
      console.log("Error fetching Auctions Data in BULK from The Graph!");
      return { data: null, error: "Error fetching Auctions!" };
    }
    if (Array.isArray(graphData?.auctionStatrteds) && graphData.auctionStatrteds.length === 0)
      return { data: [], error: null };

    const queryData: Token[] = graphData.auctionStatrteds?.map((item) => ({
      contractAddress: item.nftAddress,
      tokenId: item.tokenId,
      tokenType: "ERC721",
    }));

    const nftMetadataArray = await fetchMetaDataBulk(queryData);
    if (!nftMetadataArray?.nfts) {
      console.log("Error fetching Auctions Metadata in BULK from Alchemy!");
      return { data: null, error: "Error fetching Auctions metadata!" };
    }

    const returnData: Auction[] = nftMetadataArray.nfts?.map((metadata, index) => ({
      ...graphData.auctionStatrteds[index],
      metadata,
    }));
    return { data: returnData, error: null };
  } catch (err) {
    console.error(err);
    return { data: null, error: "Something went wrong, please try again later!" };
  }
}
