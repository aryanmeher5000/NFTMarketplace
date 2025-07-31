import CancelAuction from "@/components/CancelAuction";
import CardTemplate, { DisplayAuctionCardContent, DisplayListingCardContent } from "@/components/CardTemplate";
import DelistItem from "@/components/DelistItem";
import RelistItem from "@/components/RelistItem";
import SettleAuctionImmediately from "@/components/SettleAuctionImmediately";
import { Button } from "@/components/ui/button";
import UpdateItemPrice from "@/components/UpdateItemPrice";
import { AuctionData, BasicMetadata, BasicNFTData, ListingData } from "@/fetchers/helpers/interfaces";
import getQueryClient from "@/lib/getQueryClient";
import { useRouter, useSearchParams } from "next/navigation";

interface DashboardCardListingData extends BasicNFTData {
  price: string;
  metadata?: BasicMetadata;
}

interface DashboardCardAuctionData extends BasicNFTData {
  startingPrice?: string;
  highestBid?: string;
  metadata?: BasicMetadata;
}

const QUERY_CONFIGS = {
  activeListings: { route: (id: string) => `/listing/${id}`, queryKey: (id: string) => ["listing", id], isListing: true },
  delistings: {
    route: (_: string, nftAddress: string, tokenId: string) => `/token/${nftAddress}/${tokenId}`,
    queryKey: (_: string, nftAddress: string, tokenId: string) => ["token", nftAddress, tokenId],
    isListing: true,
  },
  listingsFailed: {
    route: (_: string, nftAddress: string, tokenId: string) => `/token/${nftAddress}/${tokenId}`,
    queryKey: (_: string, nftAddress: string, tokenId: string) => ["token", nftAddress, tokenId],
    isListing: true,
  },
  sold: { route: (id: string) => `/sold/${id}`, queryKey: (id: string) => ["sold", id], isListing: true },
  boughtListings: { route: (id: string) => `/sold/${id}`, queryKey: (id: string) => ["sold", id], isListing: true },
  activeAuctions: { route: (id: string) => `/auction/${id}`, queryKey: (id: string) => ["auction", id], isListing: false },
  auctionsSettled: {
    route: (id: string) => `/auctioned/${id}`,
    queryKey: (id: string) => ["auctioned", id],
    isListing: false,
  },
  auctionsCanceled: {
    route: (_: string, nftAddress: string, tokenId: string) => `/token/${nftAddress}/${tokenId}`,
    queryKey: (_: string, nftAddress: string, tokenId: string) => ["token", nftAddress, tokenId],
    isListing: false,
  },
  auctionsEnded: {
    route: (_: string, nftAddress: string, tokenId: string) => `/token/${nftAddress}/${tokenId}`,
    queryKey: (_: string, nftAddress: string, tokenId: string) => ["token", nftAddress, tokenId],
    isListing: false,
  },
  auctionsFailed: {
    route: (_: string, nftAddress: string, tokenId: string) => `/token/${nftAddress}/${tokenId}`,
    queryKey: (_: string, nftAddress: string, tokenId: string) => ["token", nftAddress, tokenId],
    isListing: false,
  },
  boughtAuctions: {
    route: (id: string) => `/auctioned/${id}`,
    queryKey: (id: string) => ["auctioned", id],
    isListing: false,
  },
} as const;

const DashboardCard = ({ data }: { data: DashboardCardListingData | DashboardCardAuctionData }) => {
  const { id, nftAddress, tokenId } = data;
  const searchParams = useSearchParams();
  const queryType = searchParams.get("queryType");
  const { push } = useRouter();

  if (!queryType || !(queryType in QUERY_CONFIGS))
    return <p className="w-full p-4 text-center text-lg">Please select a valid Query!</p>;

  const config = QUERY_CONFIGS[queryType as keyof typeof QUERY_CONFIGS];
  const queryClient = getQueryClient();

  const route = config.route(id, nftAddress, tokenId);
  const queryKey = config.queryKey(id, nftAddress, tokenId);

  const onClick = () => {
    if (queryKey[0] === "token") queryClient.setQueryData(queryKey, data.metadata);
    else queryClient.setQueryData(queryKey, data);

    push(route);
  };

  const getExtraComponent = () => {
    const btnClass = "w-full px-2 pb-2";

    switch (queryType) {
      case "activeListings":
        return (
          <div className={`${btnClass} flex gap-2`}>
            <UpdateItemPrice listing={data as ListingData} />
            <DelistItem listing={data as ListingData} />
          </div>
        );
      case "delistings":
        return (
          <div className={btnClass}>
            <Button className="sellButton w-full" onClick={() => push("/create")}>
              Relist Item
            </Button>
          </div>
        );
      case "listingsFailed":
        return (
          <div className={btnClass}>
            <RelistItem data={data as ListingData} />
          </div>
        );
      case "activeAuctions":
        return (
          <div className={`${btnClass} flex gap-2`}>
            <CancelAuction auction={data as AuctionData} />
            <SettleAuctionImmediately auction={data as AuctionData} />
          </div>
        );
      case "auctionsCanceled":
      case "auctionsEnded":
      case "auctionsFailed":
        return (
          <div className={btnClass}>
            <Button className="sellButton w-full" onClick={() => push("/create")}>
              Reauction Item
            </Button>
          </div>
        );
      default:
        return null;
    }
  };

  const CardComponent = config.isListing ? (
    <DisplayListingCardContent listing={data as DashboardCardListingData} />
  ) : (
    <DisplayAuctionCardContent auction={data as DashboardCardAuctionData} />
  );

  return <CardTemplate onClick={onClick} CardContent={CardComponent} ExtraButtons={getExtraComponent()} />;
};

export default DashboardCard;
