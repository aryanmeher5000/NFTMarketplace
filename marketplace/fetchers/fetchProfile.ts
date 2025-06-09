import { QueryClient } from "@tanstack/react-query";
import fetchDataBulk from "./helpers/fetchDataBulk";
import { BasicNFTData } from "./helpers/interfaces";
import { isAddress } from "viem";

interface InputParams {
  queryType?: "listing" | "auction" | "sold" | "auctioned";
  page?: string;
  sortBy?: "price" | "endtime" | "time";
  order?: "asc" | "desc";
}

interface ProfileGraphdata extends BasicNFTData {
  price: string;
  highestBid: string;
  startingPrice: string;
}

const PAGE_SIZE = 12;
const BASIC_FIELDS = "id nftAddress tokenId seller blockTimestamp";

export const CONFIGS = {
  listing: ["activeListings", "totalActiveListings", "price"],
  auction: ["activeAuctions", "totalActiveAuctions", "highestBid highestBidder startingPrice"],
  sold: ["itemSolds", "totalItemsSold", "price"],
  auctioned: ["auctionSettleds", "totalItemsAuctioned", "startingPrice highestBid highestBidder"],
} as const;

async function fetchProfileBulk(profileId: string, { queryType = "listing", page = "1", sortBy, order }: InputParams = {}) {
  if (!Object.keys(CONFIGS).includes(queryType) || !profileId || !isAddress(profileId)) return null;

  const [keyName, countField, extraFields] = CONFIGS[queryType];
  const sortField =
    sortBy === "price"
      ? queryType === "auction"
        ? "startingPrice"
        : "price"
      : sortBy === "endtime"
      ? "endTime"
      : "blockTimestamp";

  const orderClause = sortBy ? `, orderBy: ${sortField}, orderDirection: ${order || "asc"}` : "";
  const skip = PAGE_SIZE * (Number(page) - 1);

  const graphQuery = `
    query GetProfileBulk($profileId: String!, $skip: Int!) {
      ${keyName}(skip: $skip, first: ${PAGE_SIZE}${orderClause}, where: { seller: $profileId }) {
        ${BASIC_FIELDS} ${extraFields}
      }
      user(id: $profileId) { ${countField} }
    }
  `;

  return await fetchDataBulk<ProfileGraphdata>(graphQuery, keyName, { profileId, skip }, { includesUser: true });
}

async function prefetchProfileBulk(
  queryClient: QueryClient,
  queryKey: string[],
  profileId: string,
  searchParams: InputParams = {}
) {
  return await queryClient.prefetchQuery({
    queryKey,
    queryFn: () => fetchProfileBulk(profileId, searchParams),
  });
}

export { fetchProfileBulk, prefetchProfileBulk };
