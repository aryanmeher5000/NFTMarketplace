import DataNotFound from "@/components/DataNotFound";
import AuctionInfoDisplay from "./AuctionInfoDisplay";
import { Metadata } from "next";

const Auction = async ({ params }: { params: Promise<{ id?: string }> }) => {
  const { id } = await params;
  if (!id) return <DataNotFound />;

  return <AuctionInfoDisplay auctionId={id} />;
};

export default Auction;

export const metadata: Metadata = {
  title: "NFT Auction Details | Art Ocean",
  description:
    "View detailed information and current bids for your selected NFT auction on Art Ocean, the trusted NFT marketplace.",
  keywords: [
    "NFT auction details",
    "NFT bids",
    "digital collectibles",
    "auction information",
    "Art Ocean",
    "crypto art auction",
  ],
};
