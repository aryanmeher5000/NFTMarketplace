"use client";

import CardGrid from "@/components/CardGrid";
import { CONFIGS, fetchProfileBulk } from "@/fetchers/fetchProfile";
import { useQuery } from "@tanstack/react-query";
import { useParams, useSearchParams } from "next/navigation";
import ProfileCard from "./ProfileCard";

const ProfileManager = ({ queryKey }: { queryKey: string[] }) => {
  const searchParams = useSearchParams();
  const queryType = searchParams.get("queryType") || "listing";
  const { profileId } = useParams<{ profileId: string }>();

  const { data, refetch, error } = useQuery({
    queryKey,
    queryFn: () => fetchProfileBulk(profileId, Object.fromEntries(searchParams)),
  });
  const [keyName, countField] = CONFIGS[queryType as keyof typeof CONFIGS];
  const sortOptionsType = queryType === "listing" || "sold" ? "listing" : "auction";
  const extraFilters = [
    { label: "Listings", value: "listing" },
    { label: "Listings Sold", value: "sold" },
    { label: "Auctions", value: "auction" },
    { label: "Auctioned NFT's", value: "auctioned" },
  ];

  return (
    <CardGrid
      DisplayCard={ProfileCard}
      displayData={data?.[keyName]}
      totalActiveItems={data?.user?.[countField]}
      error={error}
      refetch={refetch}
      sortOptionsType={sortOptionsType}
      extraFiltersName="queryType"
      extraFilters={extraFilters}
    />
  );
};

export default ProfileManager;
