import { UserStats } from "@/hooks/useGetInsights";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";
import DisplayTrustScore from "./DisplayTrustScore";
import { formatEther } from "viem";

export const formattedLabel = (label: string) =>
  label
    .replace(/^total/i, "")
    .replace(/([A-Z])/g, " $1")
    .trim()
    .toUpperCase();

export const formattedValue = (value: string | number): string => {
  const numVal = typeof value === "number" ? value : Number(value);

  if (numVal >= 1_000_000_000) return `${(numVal / 1_000_000_000).toFixed(1)} B`;
  else if (numVal >= 1_000_000) return `${(numVal / 1_000_000).toFixed(1)} M`;
  else if (numVal >= 1_000) return `${(numVal / 1_000).toFixed(1)} K`;
  else return `${numVal}`;
};

const DisplayStats = ({
  stats,
  isLoading,
  error,
  refetch,
  trustScoreData,
}: {
  stats?: { [key: string]: string | number };
  isLoading?: boolean;
  error?: Error | null;
  refetch?: () => void;
  trustScoreData?: UserStats;
}) => {
  if (!stats || !Object.keys(stats).length) return null;
  if (isLoading) return <LoadingSpinner loadingText="Loading Stats..." />;
  if (error) return <ErrorMessage message={error.message} refetch={refetch} />;

  return (
    <div className="grid grid-cols-2 w-full md:flex md:items-center md:justify-center md:flex-wrap gap-4">
      {Object.entries(stats).map(([label, value]) => (
        <div
          key={label}
          className="flex flex-col items-center justify-center p-4 bg-card rounded-md space-y-2 text-center w-[150px] h-[80px]"
        >
          <p className="text-xs text-muted-foreground">{formattedLabel(label)}</p>
          <p className="text-lg font-bold">
            {formattedValue(
              ["totalCollectionVolume", "totalVolume", "totalAmountSpent", "totalAmountEarned"].includes(label)
                ? formatEther(BigInt(value))
                : value
            )}
          </p>
        </div>
      ))}

      {trustScoreData && <DisplayTrustScore data={trustScoreData} />}
    </div>
  );
};

export default DisplayStats;
