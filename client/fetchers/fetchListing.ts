import { Listing } from "./helpers/interfaces";
import fetchMarketplaceData from "./helpers/fetchMarketplaceData";

async function fetchListing(id: string): Promise<Listing | null> {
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
    return await fetchMarketplaceData<Listing | null>({
      query: graphQuery,
      queryName: "itemListed",
      endpoint: "/nft_marketplace_listing/version/latest",
      variables: { id },
    });
  } catch (err) {
    console.log(err);
    return null;
  }
}

export default fetchListing;
