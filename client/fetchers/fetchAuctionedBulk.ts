import fetchGraphData from "./helpers/fetchGraphdata";
import fetchMetaDataBulk from "./helpers/fetchMetadataBulk";
import { Auctioned, GraphAuctionedDataBulk, Token } from "./helpers/interfaces";

interface InputProps {
  page?: number;
  searchQuery?: string;
}

export default async function fetchListingBulk({
  page = 1,
  searchQuery,
}: InputProps): Promise<{ data: Auctioned[] | null; error: string | null }> {
  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (page - 1);
  const graphQuery = `query{
        nftauctioneds{
              id
              nftAddress
              tokenId
              seller
              buyer
              price
          }
  }`;
  try {
    const graphData = await fetchGraphData<GraphAuctionedDataBulk>("/nft_marketplace_auction/version/latest", graphQuery, {
      skip,
    });
    if (typeof graphData?.nftauctioneds === "undefined") {
      console.error("Error fetching Auctioned NFTs in BULK from The Graph!");
      return { data: null, error: "Error fetching Auctioned NFTs!" };
    }
    if (Array.isArray(graphData?.nftauctioneds) && graphData?.nftauctioneds?.length === 0) return { data: [], error: null };

    const queryData: Token[] = graphData?.nftauctioneds?.map((item) => ({
      contractAddress: item.nftAddress,
      tokenId: item.tokenId,
      tokenType: "ERC721",
    }));

    const nftMetadataArray = await fetchMetaDataBulk(queryData);
    if (!nftMetadataArray?.nfts) {
      console.log("Error fetching Metadata in BULK from Alchemy!");
      return { data: null, error: "Error fetching Auctioned metadata!" };
    }

    const returnData: Auctioned[] = nftMetadataArray.nfts?.map((metadata, index) => ({
      ...graphData?.nftauctioneds[index],
      metadata,
    }));
    return { data: returnData, error: null };
  } catch (err) {
    console.error(err);
    return { data: null, error: "Something went wrong, please try again later!" };
  }
}
