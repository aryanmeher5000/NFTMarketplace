"use server";
import NFTCardGrid from "@/components/NFTCardGrid";
import fetchAuctionedBulk from "@/fetching/fetchAuctionedBulk";

const NFTListings = async () => {
  const data = await fetchAuctionedBulk({ page: 1 });
  console.log(data);
  return <NFTCardGrid />;
};

export default NFTListings;
