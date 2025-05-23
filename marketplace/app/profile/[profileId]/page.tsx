import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import ProfileManager from "./ProfileManager";
import HydrationProvider from "@/providers/HydrationProvider";

const page = async ({
  params,
  searchParams,
}: {
  params: Promise<{ profileId: string }>;
  searchParams: Promise<{ page: string; order: string; sortBy: string }>;
}) => {
  const { profileId } = await params;
  const srchPrms = await searchParams;
  const { queryClient, queryKey } = clientKeyCreator("profile", srchPrms, { profileId });

  return (
    <HydrationProvider queryClient={queryClient}>
      <ProfileManager queryKey={queryKey} />
    </HydrationProvider>
  );
};

export default page;
