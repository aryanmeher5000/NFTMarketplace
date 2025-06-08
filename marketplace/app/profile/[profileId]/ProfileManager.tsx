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
import DisplayTrustScore from "@/components/DisplayTrustScore";

const extraFilters = [
  { label: "Listings", value: "listing" },
  { label: "Listings Sold", value: "sold" },
  { label: "Auctions", value: "auction" },
  { label: "Auctioned NFT's", value: "auctioned" },
];

const ProfileManager = ({ queryKey, profileId }: { queryKey: string[]; profileId: `${string}` }) => {
  const searchParams = useSearchParams();
  const queryType = searchParams.get("queryType") || "listing";
  const sortOptionsType = queryType === "listing" || queryType === "sold" ? "listing" : "auction";

  const { data, refetch, error } = useQuery({
    queryKey,
    queryFn: () => fetchProfileBulk(profileId, Object.fromEntries(searchParams)),
  });

  let keyName, countField;
  if (Object.keys(CONFIGS).includes(queryType)) [keyName, countField] = CONFIGS[queryType as keyof typeof CONFIGS];

  return (
    <div>
      <UserStatsDisplay profileId={profileId} />
      <CardGrid
        DisplayCard={ProfileCard}
        displayData={data ? data?.[keyName!] : data}
        totalActiveItems={data?.user?.[countField!]}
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

  const totalItemsSold = parseInt(user.totalItemsSold || "0", 10);
  const totalItemsAuctioned = parseInt(user.totalItemsAuctioned || "0", 10);
  const totalActiveListings = parseInt(user.totalActiveListings || "0", 10);
  const totalActiveAuctions = parseInt(user.totalActiveAuctions || "0", 10);

  const totalActive = totalActiveListings + totalActiveAuctions;
  const totalSold = totalItemsSold + totalItemsAuctioned;

  const statBox = (label: string, value: string | number) => (
    <div className="bg-card p-4 rounded-md w-fit">
      <p className="mb-2 text-muted-foreground text-sm">{label}</p>
      <p className="text-lg font-bold text-center">{value}</p>
    </div>
  );

  return (
    <div className="flex flex-col items-center mb-4">
      <div className="border rounded-md w-fit p-4">
        <p className="font-bold max-w-full truncate">
          <span className="text-muted-foreground font-normal">Profile Of:</span> {profileId}
        </p>

        <Separator className="my-4" />

        <div className="flex gap-4 flex-wrap justify-center">
          {statBox("Active Items", totalActive)}
          {statBox("Total Items Sold", totalSold)}
          <DisplayTrustScore data={user} />
        </div>
      </div>
    </div>
  );
}

export default ProfileManager;
