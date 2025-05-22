import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import DashboardManager from "./DashboardManager";
import { InputParams, prefetchDashboardBulk } from "@/fetchers/fetchDashboard";

const Pages = async ({
  params,
  searchParams,
}: {
  params: Promise<{ userAddress: `0x${string}` }>;
  searchParams: Promise<InputParams>;
}) => {
  const { userAddress } = await params;
  const srchPrms = await searchParams;

  const { queryClient, queryKey } = clientKeyCreator("dashboard", srchPrms, { profileId: userAddress });
  await prefetchDashboardBulk(queryClient, queryKey, userAddress, srchPrms);

  return (
    <HydrationProvider queryClient={queryClient}>
      <DashboardManager queryKey={queryKey} />
    </HydrationProvider>
  );
};

export default Pages;
