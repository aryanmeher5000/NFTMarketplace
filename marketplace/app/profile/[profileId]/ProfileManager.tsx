"use client";

import CardGrid from "@/components/CardGrid";
import SearchFilters from "@/components/SearchFilters";
import { CONFIGS, fetchProfileBulk } from "@/fetchers/fetchProfile";
import { useQuery } from "@tanstack/react-query";
import { useParams, useSearchParams } from "next/navigation";
import ProfileCard from "./ProfileCard";
import DataNotAvailable from "@/components/DataNotAvailable";

const ProfileManager = ({ queryKey }: { queryKey: string[] }) => {
  const searchParams = useSearchParams();
  const queryType = searchParams.get("queryType") || "listing";
  const { profileId } = useParams<{ profileId: string }>();

  const { data, error } = useQuery({
    queryKey,
    queryFn: () => fetchProfileBulk(profileId, Object.fromEntries(searchParams)),
  });

  if (!data) return <DataNotAvailable />;
  if (error) return null;

  const [keyName, countField] = CONFIGS[queryType as keyof typeof CONFIGS];
  const sortOptions = [
    { label: "Time", value: "time" },
    ...(queryType === "auction" ? [{ label: "End Time", value: "endtime" }] : []),
    { label: "Price", value: "price" },
  ];

  return (
    <div>
      <SearchFilters sortOptions={sortOptions} />

      <CardGrid DisplayCard={ProfileCard} displayData={data[keyName]} totalActiveItems={data.user?.[countField]} />
    </div>
  );
};

export default ProfileManager;
