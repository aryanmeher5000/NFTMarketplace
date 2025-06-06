import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import DashboardManager from "./DashboardManager";
import { InputParams, prefetchDashboardBulk } from "@/fetchers/fetchDashboard";
import getUserAddress from "@/lib/getUserAddress";
import ConnectWallet from "@/components/ConnectWallet";

const Pages = async ({ searchParams }: { searchParams: Promise<InputParams> }) => {
  const srchPrms = await searchParams;
  const userAddress: `0x${string}` | null = await getUserAddress();

  if (!userAddress) return <ConnectWallet isPopUp={false} />;

  const { queryClient, queryKey } = clientKeyCreator("dashboard", srchPrms, { profileId: userAddress });
  await prefetchDashboardBulk(queryClient, queryKey, userAddress, srchPrms);

  return (
    <HydrationProvider queryClient={queryClient}>
      <DashboardManager queryKey={queryKey} />
    </HydrationProvider>
  );
};

export default Pages;
