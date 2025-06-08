"use client";
import CardTemplate, { DisplayAuctionCardContent } from "@/components/CardTemplate";
import MakeBid from "@/components/MakeBid";
import { AuctionData } from "@/fetchers/helpers/interfaces";
import getQueryClient from "@/lib/getQueryClient";
import { useRouter } from "next/navigation";

export interface CardInputProps {
  name?: string;
  price: number;
  imgSrc?: string;
}

function AuctionCard({ data }: { data: AuctionData }) {
  const { push } = useRouter();
  const queryClient = getQueryClient();

  const { id, transactionHash, metadata } = data;

  return (
    <CardTemplate
      imgSrc={metadata?.raw.metadata.image}
      CardContent={<DisplayAuctionCardContent auction={data} />}
      ExtraButtons={
        <div className="px-2 pb-2">
          <MakeBid auction={data} />
        </div>
      }
      onClick={() => {
        queryClient.setQueryData(["auction", id, transactionHash], data);
        push(`/auction/${id}`);
      }}
    />
  );
}

export default AuctionCard;
