import { QueryClient } from "@tanstack/react-query";
import fetchDataBulk from "./helpers/fetchDataBulk";

type QueryType =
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

type SortBy = "time" | "endtime" | "price";
type Order = "asc" | "desc";

export interface InputParams {
  queryType?: QueryType;
  page?: string;
  sortBy?: SortBy;
  order?: Order;
}

const PAGE_SIZE = 12;

// Consolidated configuration object
const QUERY_CONFIG = {
  activeListings: {
    keyName: "itemListeds",
    isListing: true,
    userField: "seller",
    countField: "totalActiveListings",
  },
  delistings: {
    keyName: "itemDelisteds",
    isListing: true,
    userField: "seller",
    countField: "totalDelistings",
  },
  listingsFailed: {
    keyName: "marketplaceApprovalRemoveds",
    isListing: true,
    userField: "seller",
    countField: "totalFailedListings",
  },
  sold: {
    keyName: "itemSolds",
    isListing: true,
    userField: "seller",
    countField: "totalItemsSold",
  },
  boughtListings: {
    keyName: "itemSolds",
    isListing: true,
    userField: "buyer",
    countField: "totalListingsBought",
  },
  activeAuctions: {
    keyName: "auctionStarteds",
    isListing: false,
    userField: "seller",
    countField: "totalActiveAuctions",
  },
  auctionsSettled: {
    keyName: "auctionSettleds",
    isListing: false,
    userField: "seller",
    countField: "totalItemsAuctioned",
  },
  auctionsEnded: {
    keyName: "auctionEndeds",
    isListing: false,
    userField: "seller",
    countField: "totalAuctionsEnded",
  },
  auctionsCanceled: {
    keyName: "auctionCanceleds",
    isListing: false,
    userField: "seller",
    countField: "totalAuctionsCanceled",
  },
  auctionsFailed: {
    keyName: "auctionSettlementFailedMarketplaceApprovalRemoveds",
    isListing: false,
    userField: "seller",
    countField: "totalFailedAuctions",
  },
  boughtAuctions: {
    keyName: "auctionSettleds",
    isListing: false,
    userField: "highestBidder",
    countField: "totalAuctionsWon",
  },
} as const;

const SORT_FIELD_MAP: Record<SortBy, string> = {
  time: "blockTimestamp",
  endtime: "endTime",
  price: "price", // Will be adjusted based on listing type
};

function getSortField(sortBy: SortBy, isListing: boolean): string {
  if (sortBy === "price") {
    return isListing ? "price" : "startingPrice";
  }
  return SORT_FIELD_MAP[sortBy];
}

function buildGraphQLFields(isListing: boolean, queryType: QueryType): string {
  const baseFields = `
    id
    nftAddress
    tokenId
    seller
    blockTimestamp`;

  if (isListing) {
    return (
      baseFields +
      `
    price`
    );
  }

  // For auctions, conditionally include highestBid
  const includeHighestBid = !["auctionsEnded", "auctionsCanceled"].includes(queryType);

  return (
    baseFields +
    `
    startingPrice
    endTime${
      includeHighestBid
        ? `
    highestBid`
        : ""
    }`
  );
}

function buildQuery(config: (typeof QUERY_CONFIG)[QueryType], queryType: QueryType, sortBy?: SortBy, order?: Order): string {
  const { keyName, isListing, userField, countField } = config;

  const orderBy = sortBy ? `, orderBy: ${getSortField(sortBy, isListing)}` : "";
  const direction = sortBy ? `, orderDirection: ${order || "asc"}` : "";
  const fields = buildGraphQLFields(isListing, queryType);

  return `query GetDashboardBulk($skip: Int!, $profileId: String!) {
    ${keyName}(
      first: ${PAGE_SIZE},
      skip: $skip${orderBy}${direction}
      where: { ${userField}: $profileId }
    ) {${fields}
    }
    user(id: $profileId) {
      ${countField}
    }
  }`;
}

export async function fetchDashboardBulk(
  profileId: string,
  { queryType = "activeListings", page = "1", sortBy, order }: InputParams = {}
) {
  const config = QUERY_CONFIG[queryType];
  const graphQuery = buildQuery(config, queryType, sortBy, order);
  const skip = PAGE_SIZE * (Number(page) - 1);

  return await fetchDataBulk(graphQuery, config.keyName, { profileId, skip }, { includesUser: true });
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
