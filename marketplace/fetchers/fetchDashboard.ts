import { QueryClient } from "@tanstack/react-query";
import fetchDataBulk from "./helpers/fetchDataBulk";

type AllowedQueryType =
  | "activeListings"
  | "delistings"
  | "listingsFailed"
  | "sold"
  | "boughtListings"
  | "activeAuctions"
  | "auctionsSettled"
  | "auctionsEnded"
  | "auctionsCanceled"
  | "auctionsFailed"
  | "boughtAuctions";

export interface InputParams {
  queryType?: AllowedQueryType;
  page?: string;
  sortBy?: "time" | "endtime" | "price";
  order?: "asc" | "desc";
}

export const paramToQueryMap = {
  activeListings: { keyName: "itemListeds", isListing: true },
  delistings: { keyName: "itemDelisteds", isListing: true },
  listingsFailed: { keyName: "marketplaceApprovalRemoveds", isListing: true },
  sold: { keyName: "itemSolds", isListing: true },
  boughtListings: { keyName: "itemSolds", isListing: true },
  activeAuctions: { keyName: "auctionStarteds", isListing: false },
  auctionsSettled: { keyName: "auctionSettleds", isListing: false },
  auctionsEnded: { keyName: "auctionEndeds", isListing: false },
  auctionsCanceled: { keyName: "auctionCanceleds", isListing: false },
  auctionsFailed: { keyName: "auctionSettlementFailedMarketplaceApprovalRemoveds", isListing: false },
  boughtAuctions: { keyName: "auctionSettleds", isListing: false },
} as const;

const PAGE_SIZE = 12;

function getUserType(keyName: string, queryType: AllowedQueryType): string {
  if (keyName === "auctionSettleds") return "highestBidder";
  if (queryType === "boughtListings") return "buyer";
  return "seller";
}

function getSortField(sortBy: string, isListing: boolean): string {
  switch (sortBy) {
    case "time":
      return "blockTimestamp";
    case "endtime":
      return "endTime";
    case "price":
      return isListing ? "price" : "startingPrice";
    default:
      return sortBy;
  }
}

function getRequiredFields(isListing: boolean): string {
  // Always include basic required fields
  const baseFields = `
    id
    nftAddress
    tokenId
    seller
    blockTimestamp`;

  // Add type-specific fields
  const typeSpecificFields = isListing
    ? `
    price`
    : `
    startingPrice
    highestBid
    endTime`;

  return baseFields + typeSpecificFields;
}

function queryBuilder(keyName: string, isListing: boolean, queryType: AllowedQueryType, sortBy?: string, order?: string) {
  const userType = getUserType(keyName, queryType);
  const orderBy = sortBy ? `, orderBy: ${getSortField(sortBy, isListing)}` : "";
  const direction = sortBy ? `, orderDirection: ${order || "asc"}` : "";
  const fields = getRequiredFields(isListing);

  return `query GetDashboardBulk($skip: Int!, $profileId: String!) {
    ${keyName}(
      first: ${PAGE_SIZE},
      skip: $skip${orderBy}${direction}
      where: { ${userType}: $profileId }
    ) {${fields}
    }
    user(id: $profileId) {
      id
      totalActiveListings
      totalActiveAuctions
      totalFailedListings
      totalFailedAuctions
      totalItemsSold
      totalItemsAuctioned
      totalListingsBought
      totalAuctionsWon
    }
  }`;
}

async function fetchDashboardBulk(
  profileId: string,
  { queryType = "activeListings", page = "1", sortBy, order }: InputParams
) {
  const { keyName, isListing } = paramToQueryMap[queryType];
  const graphQuery = queryBuilder(keyName, isListing, queryType, sortBy, order);
  const skip = PAGE_SIZE * (Number(page) - 1);

  return await fetchDataBulk(graphQuery, keyName, { profileId, skip }, true);
}

async function prefetchDashboardBulk(
  queryClient: QueryClient,
  queryKey: string[],
  profileId: `0x${string}`,
  searchParams: InputParams
) {
  return await queryClient.prefetchQuery({
    queryKey,
    queryFn: () => fetchDashboardBulk(profileId, searchParams),
  });
}

export { fetchDashboardBulk, prefetchDashboardBulk };
