import CardGrid from "@/components/CardGrid";
import fetchAuctionBulk from "@/fetching/fetchAuctionBulk";
import AuctionCard from "./AuctionCard";

const NFTAuctions = async ({ searchParams }: { searchParams: Promise<{ page?: string }> }) => {
  const params = await searchParams;
  const data = await fetchAuctionBulk({ page: parseInt(params.page || "1") });

  return <CardGrid DisplayCard={AuctionCard} displayData={data.data} />;
};

export default NFTAuctions;
