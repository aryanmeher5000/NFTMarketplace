import ConnectWallet from "@/components/ConnectWallet";
import { InputParams, prefetchTransactionHistory } from "@/fetchers/fetchTransactionHistory";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import getUserAddress from "@/lib/getUserAddress";
import HydrationProvider from "@/providers/HydrationProvider";
import ActivityManager from "./ActivityManager";
import { isAddress } from "viem";
import { Metadata } from "next";

const page = async ({ searchParams }: { searchParams: Promise<InputParams> }) => {
  const userAddress = await getUserAddress();
  if (!userAddress || !isAddress(userAddress)) return <ConnectWallet isPopUp={false} />;

  const srchParams = await searchParams;
  const { queryClient, queryKey } = clientKeyCreator("activity", srchParams);

  await prefetchTransactionHistory(queryClient, queryKey, userAddress, srchParams);

  return (
    <HydrationProvider queryClient={queryClient}>
      <ActivityManager queryKey={queryKey} profileId={userAddress} />
    </HydrationProvider>
  );
};

export default page;

export const metadata: Metadata = {
  title: "Activity | Your NFT Marketplace",
  description:
    "View your complete transaction history including auctions, listings, and other on-chain activities. Stay up to date with your recent interactions.",
  keywords: [
    "NFT activity",
    "transaction history",
    "blockchain history",
    "NFT marketplace",
    "wallet activity",
    "auction history",
  ],
};
