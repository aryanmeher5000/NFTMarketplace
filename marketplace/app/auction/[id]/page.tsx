import { isAddress } from "viem";
import AuctionInfoDisplay from "./AuctionInfoDisplay";
import DataNotFound from "@/components/DataNotFound";

const Auction = async ({ params }: { params: Promise<{ id?: string }> }) => {
  const { id } = await params;
  if (!id || !isAddress(id)) return <DataNotFound />;

  return <AuctionInfoDisplay auctionId={id} />;
};

export default Auction;
