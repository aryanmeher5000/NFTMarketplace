import CardGrid from "@/components/CardGrid";
import { fetchAuctionBulk, InputParams } from "@/fetchers/fetchAuctionBulk";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import AuctionCard from "./AuctionCard";

const AuctionsManager = ({ queryKey }: { queryKey: string[] }) => {
  const queryParams = useSearchParams();
  const searchParams: InputParams = Object.fromEntries(queryParams.entries());

  const { data: auctions } = useQuery({ queryKey, queryFn: () => fetchAuctionBulk(searchParams) });

  if (!auctions) return;

  return <CardGrid DisplayCard={AuctionCard} displayData={auctions} />;
};

export default AuctionsManager;
