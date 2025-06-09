"use client";

import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";

import CardGrid from "@/components/CardGrid";
import DisplayStats from "@/components/DisplayStats";
import { Separator } from "@/components/ui/separator";
import { CONFIGS, fetchProfileBulk } from "@/fetchers/fetchProfile";
import useGetProfileStats from "@/hooks/useGetProfileStats";
import ProfileCard from "./ProfileCard";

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
  if (!data?.user) return null;
  const { totalActiveAuctions, totalActiveListings, totalItemsSold, totalItemsAuctioned } = data.user;

  return (
    <div className="flex flex-col items-center mb-4">
      <div className="border rounded-md w-fit p-4 max-w-full">
        <p className="font-bold  truncate text-center">
          <span className="text-muted-foreground font-normal">Profile Of:</span> {profileId}
        </p>

        <Separator className="my-4" />

        <DisplayStats
          stats={{ totalActiveListings, totalActiveAuctions, totalItemsSold, totalItemsAuctioned }}
          trustScoreData={{ ...data.user }}
          error={error}
          refetch={refetch}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}

export default ProfileManager;
