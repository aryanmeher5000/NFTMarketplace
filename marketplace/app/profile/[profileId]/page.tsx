import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import ProfileManager from "./ProfileManager";
import HydrationProvider from "@/providers/HydrationProvider";
import { isAddress } from "viem";
import DataNotFound from "@/components/DataNotFound";
import { Metadata } from "next";

const Profile = async ({
  params,
  searchParams,
}: {
  params: Promise<{ profileId?: `0x${string}` }>;
  searchParams: Promise<{ Profile: string; order: string; sortBy: string }>;
}) => {
  const { profileId } = await params;
  if (!profileId || !isAddress(profileId)) return <DataNotFound />;

  const srchPrms = await searchParams;
  const { queryClient, queryKey } = clientKeyCreator("profile", srchPrms, { profileId });

  return (
    <HydrationProvider queryClient={queryClient}>
      <ProfileManager queryKey={queryKey} profileId={profileId} />
    </HydrationProvider>
  );
};

export default Profile;

export const metadata: Metadata = {
  title: "User Profile | Art Ocean",
  description: "View NFT collections, auctions, and activities for this user on Art Ocean.",
  keywords: ["user profile", "NFT collections", "NFT auctions", "Art Ocean", "NFT marketplace"],
};
