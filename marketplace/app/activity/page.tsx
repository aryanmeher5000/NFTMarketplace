import ConnectWallet from "@/components/ConnectWallet";
import { InputParams, prefetchTransactionHistory } from "@/fetchers/fetchTransactionHistory";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import getUserAddress from "@/lib/getUserAddress";
import HydrationProvider from "@/providers/HydrationProvider";
import ActivityManager from "./ActivityManager";
import { isAddress } from "viem";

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
