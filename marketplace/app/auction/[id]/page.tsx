import DataNotFound from "@/components/DataNotFound";
import AuctionInfoDisplay from "./AuctionInfoDisplay";

const Auction = async ({ params }: { params: Promise<{ id?: string }> }) => {
  const { id } = await params;
  if (!id) return <DataNotFound />;

  return <AuctionInfoDisplay auctionId={id} />;
};

export default Auction;
