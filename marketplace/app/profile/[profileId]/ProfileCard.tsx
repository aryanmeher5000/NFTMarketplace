"use client";

import BuyItem from "@/components/BuyItem";
import CardTemplate, { DisplayAuctionCardContent, DisplayListingCardContent } from "@/components/CardTemplate";
import MakeBid from "@/components/MakeBid";
import { AuctionData, BasicMetadata, BasicNFTData, ListingData } from "@/fetchers/helpers/interfaces";
import getQueryClient from "@/lib/getQueryClient";
import { useRouter, useSearchParams } from "next/navigation";

interface ProfileCardListingData extends BasicNFTData {
  price: string;
  metadata?: BasicMetadata;
}

interface ProfileCardAuctionData extends BasicNFTData {
  highestBid: string;
  startingPrice: string;
  metadata?: BasicMetadata;
}

const ProfileCard = ({ data }: { data: ProfileCardListingData | ProfileCardAuctionData }) => {
  const searchParams = useSearchParams();
  const queryType = searchParams.get("queryType") || "listing";
  const { push } = useRouter();

  const CONFIGS = {
    listing: {
      route: `/listing/${data.id}`,
      ExtraComponent: <BuyItem listing={data as ListingData} />,
      queryKey: ["listing", data.id],
    },
    auction: {
      route: `/auction/${data.id}`,
      ExtraComponent: <MakeBid auction={data as AuctionData} />,
      queryKey: ["auction", data.id],
    },
    sold: { route: `/sold/${data.id}`, ExtraComponent: undefined, queryKey: ["sold", data.id] },
    auctioned: { route: `/auctioned/${data.id}`, ExtraComponent: undefined, queryKey: ["auctioned", data.id] },
  };

  const params = CONFIGS[queryType as keyof typeof CONFIGS];
  const queryClient = getQueryClient();

  return (
    <CardTemplate
      imgSrc={data.metadata?.raw.metadata.image}
      CardContent={
        queryType === "listing" || queryType === "sold" ? (
          <DisplayListingCardContent listing={data as ProfileCardListingData} />
        ) : (
          <DisplayAuctionCardContent auction={data as ProfileCardAuctionData} />
        )
      }
      onClick={() => {
        queryClient.setQueryData(params.queryKey, data);
        push(params.route);
      }}
      ExtraButtons={params.ExtraComponent}
    />
  );
};

export default ProfileCard;
