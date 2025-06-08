import DataNotFound from "@/components/DataNotFound";
import fetchNFTMetadata from "@/fetchers/helpers/fetchNFTMetadata";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import { isAddress } from "viem";
import TokenInfoDisplay from "./TokenInfoDisplay";
import { Metadata } from "next";

const Token = async ({ params }: { params: Promise<{ slug: string[] }> }) => {
  const { slug } = await params;
  const nftAddress = slug?.[0];
  const tokenId = slug?.[1];

  if (!isAddress(nftAddress) || !Number(tokenId)) return <DataNotFound />;

  const { queryClient, queryKey } = clientKeyCreator("token", {}, { nftAddress, tokenId });
  await queryClient.prefetchQuery({ queryKey, queryFn: () => fetchNFTMetadata(nftAddress, tokenId) });

  return (
    <HydrationProvider queryClient={queryClient}>
      <TokenInfoDisplay queryKey={queryKey} nftAddress={nftAddress} tokenId={tokenId} />
    </HydrationProvider>
  );
};

export default Token;

export const metadata: Metadata = {
  title: "NFT Token Details | Art Ocean",
  description: "Explore detailed metadata and ownership information for this NFT token on Art Ocean marketplace.",
  keywords: ["NFT token", "NFT metadata", "token details", "Art Ocean", "NFT marketplace"],
};
