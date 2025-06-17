import { QueryClient } from "@tanstack/react-query";
import fetchDataBulk from "./helpers/fetchDataBulk";
import { isAddress } from "viem";

export type DashboardQueryType =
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
  queryType?: DashboardQueryType;
  page?: string;
  sortBy?: "time" | "endtime" | "price";
  order?: "asc" | "desc";
}

const PAGE_SIZE = 12;
const BASIC_FIELDS = "id nftAddress tokenId seller blockTimestamp";

export const CONFIGS = {
  activeListings: ["activeListings", "seller", "totalActiveListings", "price"],
  delistings: ["itemDelisteds", "seller", "", "price"],
  listingsFailed: ["marketplaceApprovalRemoveds", "seller", "totalFailedListings", "price"],
  sold: ["itemSolds", "seller", "totalItemsSold", "price"],
  boughtListings: ["itemSolds", "buyer", "totalListingsBought", "price"],
  activeAuctions: ["activeAuctions", "seller", "totalActiveAuctions", "highestBid highestBidder startingPrice endTime"],
  auctionsSettled: ["auctionSettleds", "seller", "totalItemsAuctioned", "highestBid highestBidder startingPrice"],
  auctionsEnded: ["auctionEndeds", "seller", "", "startingPrice"],
  auctionsCanceled: ["auctionCanceleds", "seller", "", "startingPrice"],
  auctionsFailed: [
    "auctionSettlementFailedMarketplaceApprovalRemoveds",
    "seller",
    "totalFailedAuctions",
    "highestBid highestBidder",
  ],
  boughtAuctions: ["auctionSettleds", "highestBidder", "totalAuctionsWon", "highestBid highestBidder startingPrice"],
} as const;

function buildQuery(queryType: DashboardQueryType, sortBy?: string, order?: string): string {
  const [keyName, userField, countField, extraFields] = CONFIGS[queryType];

  const sortField =
    sortBy === "price"
      ? keyName.includes("auction")
        ? "startingPrice"
        : "price"
      : sortBy === "endtime"
      ? "endTime"
      : "blockTimestamp";

  const orderClause = sortBy ? `, orderBy: ${sortField}, orderDirection: ${order || "asc"}` : "";
  const userQuery = countField ? `user(id: $profileId) { ${countField} }` : "";

  return `query GetDashboardBulk($skip: Int!, $profileId: String!) {
    ${keyName}(first: ${PAGE_SIZE}, skip: $skip${orderClause}, where: { ${userField}: $profileId }) {
      ${BASIC_FIELDS} ${extraFields}
    }
    ${userQuery}
  }`;
}

export async function fetchDashboardBulk(
  profileId: string,
  { queryType = "activeListings", page = "1", sortBy, order }: InputParams = {}
) {
  if (!Object.keys(CONFIGS).includes(queryType) || !profileId || !isAddress(profileId)) return null;
  const query = buildQuery(queryType, sortBy, order);
  const skip = PAGE_SIZE * (Number(page) - 1);

  return await fetchDataBulk(query, CONFIGS[queryType][0], { profileId, skip }, { includesUser: true });
}

export async function prefetchDashboardBulk(
  queryClient: QueryClient,
  queryKey: string[],
  profileId: `0x${string}`,
  searchParams: InputParams = {}
) {
  return await queryClient.prefetchQuery({
    queryKey,
    queryFn: () => fetchDashboardBulk(profileId, searchParams),
  });
}
