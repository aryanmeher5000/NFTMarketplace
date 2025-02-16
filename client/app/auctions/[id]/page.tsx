import NFTAuction from "@/app/components/NFTAuction";
import ErrorMessage from "@/components/ErrorMessage";
import fetchAuction from "@/fetching/fetchAuction";
import React from "react";

const Auction = async ({ params }: { params: Promise<{ id: string }> }) => {
  const param = await params;

  const { id } = param;
  if (!id) return <ErrorMessage />;

  const data = await fetchAuction(id);
  return <NFTAuction auction={data.data} />;
};

export default Auction;
