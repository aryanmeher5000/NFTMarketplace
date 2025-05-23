"use client";
import CardTemplate, { DisplayAuctionCardContent } from "@/components/CardTemplate";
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
      onClick={() => {
        queryClient.setQueryData(["auction", id, transactionHash], data);
        push(`/auction/${id}`);
      }}
    />
  );
}

export default AuctionCard;
