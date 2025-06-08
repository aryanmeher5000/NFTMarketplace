import { UserStats } from "@/hooks/useGetInsights";

export default function DisplayTrustScore({ data }: { data?: UserStats }) {
  if (!data) return null;

  const totalFailedListings = parseInt(data.totalFailedListings || "0", 10);
  const totalFailedAuctions = parseInt(data.totalFailedAuctions || "0", 10);
  const totalItemsSold = parseInt(data.totalItemsSold || "0", 10);
  const totalItemsAuctioned = parseInt(data.totalItemsAuctioned || "0", 10);

  const totalAttempts = totalItemsSold + totalItemsAuctioned;
  const totalFailures = totalFailedListings + totalFailedAuctions;

  const trustRate = totalAttempts > 0 ? (((totalAttempts - totalFailures) / totalAttempts) * 100).toFixed(2) : "NA";

  const trustColorClasses = [
    "text-red-600", // 0–10%
    "text-red-500", // 10–20%
    "text-orange-500", // 20–30%
    "text-orange-400", // 30–40%
    "text-yellow-400", // 40–50%
    "text-yellow-500", // 50–60%
    "text-lime-500", // 60–70%
    "text-green-400", // 70–80%
    "text-green-500", // 80–90%
    "text-green-600", // 90–100%
  ];

  const trustColorClass =
    trustRate !== "NA" ? trustColorClasses[Math.min(9, Math.floor(parseFloat(trustRate) / 10))] : "text-foreground";

  return (
    <div className="bg-card p-4 rounded-md w-fit">
      <p className="mb-2 text-muted-foreground text-sm">Seller Trust Rate</p>
      <p className={`text-lg font-bold text-center ${trustColorClass}`}>
        {trustRate === "NA" ? "No Sales Yet" : `${trustRate}%`}
      </p>
    </div>
  );
}
