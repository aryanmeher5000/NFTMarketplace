import DataNotFound from "@/components/DataNotFound";
import fetchNFTMetadata from "@/fetchers/helpers/fetchNFTMetadata";
import { clientKeyCreator } from "@/lib/clientNKeyCreator";
import HydrationProvider from "@/providers/HydrationProvider";
import { isAddress } from "viem";
import TokenInfoDisplay from "./TokenInfoDisplay";

const page = async ({ slug }: { slug: Promise<string[]> }) => {
  const awaitedSlug = await slug;
  const nftAddress = awaitedSlug?.[0];
  const tokenId = awaitedSlug?.[1];

  if (!isAddress(nftAddress) || !Number(tokenId)) return <DataNotFound />;

  const { queryClient, queryKey } = clientKeyCreator("token", {}, { nftAddress, tokenId });
  await queryClient.prefetchQuery({ queryKey, queryFn: () => fetchNFTMetadata(nftAddress, tokenId) });

  return (
    <HydrationProvider queryClient={queryClient}>
      <TokenInfoDisplay queryKey={queryKey} nftAddress={nftAddress} tokenId={tokenId} />
    </HydrationProvider>
  );
};

export default page;
