import { QueryClient } from "@tanstack/react-query";
import fetchGraphDataBulk from "./helpers/fetchGraphdataBulk";
import { BasicTransactionData } from "./helpers/interfaces";
import { isAddress } from "viem";

type QueryType = "listing" | "auction" | "delisting" | "relisting" | "price_update" | "cancel_auction" | "bids" | "bought";

export interface InputParams {
  page?: string;
  queryType?: QueryType;
}

export const queryToKeynameMap = {
  listing: "itemListeds",
  delisting: "itemDelisteds",
  relisting: "itemRelisteds",
  price_update: "itemPriceUpdateds",
  auction: "auctionStarteds",
  cancel_auction: "auctionCanceleds",
  bids: "newBidMades",
  bought: "itemSolds",
};

export function fetchTransactionHistory(profileId: string, { queryType = "listing", page = "1" }: InputParams) {
  if (!profileId || !isAddress(profileId) || !Object.keys(queryToKeynameMap).includes(queryType)) return null;

  const PAGE_SIZE = 12;
  const skip = PAGE_SIZE * (Number(page) - 1);
  const keyName = queryToKeynameMap[queryType];
  const userField = queryType === "bought" ? "buyer" : queryType === "bids" ? "newHighestBidder" : "seller";

  const graphQuery = `
        query GetTransactions($skip: Int!, $profileId: String!){
            ${keyName}(first: ${PAGE_SIZE}, skip: $skip, where: {${userField}: $profileId}){
                id
                nftAddress
                tokenId
                blockTimestamp
                transactionHash
                blockNumber
            }
        }
    `;
  return fetchGraphDataBulk<BasicTransactionData>(graphQuery, { skip, profileId }, keyName);
}

export async function prefetchTransactionHistory(
  queryClient: QueryClient,
  queryKey: string[],
  profileId: `0x${string}`,
  searchParams: InputParams = {}
) {
  return await queryClient.prefetchQuery({ queryKey, queryFn: () => fetchTransactionHistory(profileId, searchParams) });
}
