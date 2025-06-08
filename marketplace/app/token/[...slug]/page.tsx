import DataNotFound from "@/components/DataNotFound";
import fetchNFTMetadata from "@/fetchers/helpers/fetchNFTMetadata";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import { isAddress } from "viem";
import TokenInfoDisplay from "./TokenInfoDisplay";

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
