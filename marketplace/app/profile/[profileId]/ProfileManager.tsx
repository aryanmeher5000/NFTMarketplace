"use client";

import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";

import CardGrid from "@/components/CardGrid";
import { CONFIGS, fetchProfileBulk } from "@/fetchers/fetchProfile";
import useGetProfileStats from "@/hooks/useGetProfileStats";
import ProfileCard from "./ProfileCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import { Separator } from "@/components/ui/separator";

const extraFilters = [
  { label: "Listings", value: "listing" },
  { label: "Listings Sold", value: "sold" },
  { label: "Auctions", value: "auction" },
  { label: "Auctioned NFT's", value: "auctioned" },
];

const ProfileManager = ({ queryKey, profileId }: { queryKey: string[]; profileId: string }) => {
  const searchParams = useSearchParams();
  const queryType = searchParams.get("queryType") || "listing";

  const { data, refetch, error } = useQuery({
    queryKey,
    queryFn: () => fetchProfileBulk(profileId, Object.fromEntries(searchParams)),
  });

  const config = CONFIGS[queryType as keyof typeof CONFIGS];
  const [keyName, countField] = config || [];
  const sortOptionsType = queryType === "listing" || queryType === "sold" ? "listing" : "auction";

  return (
    <div>
      <UserStatsDisplay profileId={profileId} />
      <CardGrid
        DisplayCard={ProfileCard}
        displayData={keyName && data ? data[keyName] : []}
        totalActiveItems={countField && data ? data.user?.[countField] : undefined}
        error={error}
        refetch={refetch}
        sortOptionsType={sortOptionsType}
        extraFiltersName="queryType"
        extraFilters={extraFilters}
      />
    </div>
  );
};

function UserStatsDisplay({ profileId }: { profileId: string }) {
  const { data, error, isLoading, refetch } = useGetProfileStats(profileId);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage refetch={refetch} />;
  if (!data?.user) return null;

  const user = data.user;

  const totalFailedListings = parseInt(user.totalFailedListings || "0", 10);
  const totalFailedAuctions = parseInt(user.totalFailedAuctions || "0", 10);
  const totalItemsSold = parseInt(user.totalItemsSold || "0", 10);
  const totalItemsAuctioned = parseInt(user.totalItemsAuctioned || "0", 10);
  const totalActiveListings = parseInt(user.totalActiveListings || "0", 10);
  const totalActiveAuctions = parseInt(user.totalActiveAuctions || "0", 10);

  const totalActive = totalActiveListings + totalActiveAuctions;
  const totalSold = totalItemsSold + totalItemsAuctioned;
  const totalFailures = totalFailedListings + totalFailedAuctions;

  const trustRate = totalSold > 0 ? (((totalSold - totalFailures) / totalSold) * 100).toFixed(2) + "%" : "50%";

  const statBox = (label: string, value: string | number) => (
    <div className="flex flex-col items-center bg-muted px-4 py-2 rounded-lg text-center">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-bold">{value}</p>
    </div>
  );

  return (
    <div className="flex flex-col items-center mb-4 p-4 bg-card rounded-md shadow-sm">
      <p className="font-bold max-w-full truncate">
        <span className="text-muted-foreground font-normal">Profile Of:</span> {profileId}
      </p>

      <Separator className="my-4" />

      <div className="flex gap-4 flex-wrap justify-center">
        {statBox("Active Items", totalActive)}
        {statBox("Total Items Sold", totalSold)}
        {statBox("Trust Score", trustRate)}
      </div>
    </div>
  );
}

export default ProfileManager;
