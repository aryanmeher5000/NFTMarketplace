import { cookies } from "next/headers";
import fetchDashboardData from "@/fetching/fetchDashboardData";
import Dashboard from "../components/Dashboard";

const Pages = async ({
  searchParams,
}: {
  searchParams: Promise<{
    type: "listing" | "auction" | "sold" | "auctioned" | "unauctioned" | "bought_listings" | "bought_auctions";
  }>;
}) => {
  const srchParams = await searchParams;
  const { type } = srchParams;
  const cookieStore = await cookies();
  const walletAddress = cookieStore.get("walletAddress")?.value;

  if (!walletAddress) return <p className="p-4 text-red-500 text-center font-semibold">Please connect your wallet!</p>;

  const data = await fetchDashboardData(type || "listing", walletAddress);

  return <Dashboard data={data} />;
};

export default Pages;
