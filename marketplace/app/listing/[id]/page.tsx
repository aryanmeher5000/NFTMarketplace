import ListingInfoDisplay from "./ListingInfoDisplay";
import DataNotFound from "@/components/DataNotFound";
import { Metadata } from "next";

const Listing = async ({ params }: { params: Promise<{ id?: string }> }) => {
  const { id } = await params;
  if (!id) return <DataNotFound />;

  return <ListingInfoDisplay listingId={id} />;
};

export default Listing;

export const metadata: Metadata = {
  title: "NFT Listing Details | Art Ocean",
  description: "View detailed information and status of the selected NFT listing on Art Ocean.",
  keywords: ["NFT listing details", "NFT marketplace", "Art Ocean", "digital collectibles", "NFT info"],
};
