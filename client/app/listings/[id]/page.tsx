import NFTListing from "@/app/components/NFTListing";
import ErrorMessage from "@/components/ErrorMessage";
import fetchListing from "@/fetching/fetchListing";

const Listing = async ({ params }: { params: Promise<{ id: string }> }) => {
  const paramsVal = await params;
  const { id } = paramsVal;
  if (!id) return <ErrorMessage />;

  const data = await fetchListing(id);

  return <NFTListing listing={data.data} />;
};

export default Listing;
