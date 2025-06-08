"use client";

import BuyItem from "@/components/BuyItem";
import CardTemplate, { DisplayAuctionCardContent, DisplayListingCardContent } from "@/components/CardTemplate";
import MakeBid from "@/components/MakeBid";
import { AuctionData, BasicMetadata, BasicNFTData, ListingData } from "@/fetchers/helpers/interfaces";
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
    listing: { route: `/listing/${data.id}`, ExtraComponent: <BuyItem listing={data as ListingData} /> },
    auction: { route: `/auction/${data.id}`, ExtraComponent: <MakeBid auction={data as AuctionData} /> },
    sold: { route: `/sold/${data.id}`, ExtraComponent: undefined },
    auctioned: { route: `/auctioned/${data.id}`, ExtraComponent: undefined },
  };

  const params = CONFIGS[queryType as keyof typeof CONFIGS];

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
      onClick={() => push(params.route)}
      ExtraButtons={params.ExtraComponent}
    />
  );
};

export default ProfileCard;
