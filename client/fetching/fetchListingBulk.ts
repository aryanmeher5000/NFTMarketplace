import fetchMarketplaceDataBulk from "./helpers/fetchMarketplaceDataBulk";
import { Listing } from "./helpers/interfaces";

interface InputProps {
  page?: number;
  searchQuery?: string;
}

export default async function fetchListingBulk({ page = 1 }: InputProps): Promise<Listing[] | null> {
  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (page - 1);
  const graphQuery = `query GetListingsBulk($skip: Int!){
      itemListeds(skip: $skip){
          id
          nftAddress
          tokenId
          price
      }
  }`;
  try {
    return await fetchMarketplaceDataBulk({
      query: graphQuery,
      queryName: "itemListeds",
      endpoint: "/nft_marketplace_listing/version/latest",
      variables: { skip },
    });
  } catch (err) {
    console.error(err);
    return null;
  }
}
