import { isAddress } from "viem";
import ListingInfoDisplay from "./ListingInfoDisplay";
import DataNotFound from "@/components/DataNotFound";

const Listing = async ({ params }: { params: Promise<{ id?: string }> }) => {
  const { id } = await params;
  if (!id || !isAddress(id)) return <DataNotFound />;

  return <ListingInfoDisplay listingId={id} />;
};

export default Listing;
