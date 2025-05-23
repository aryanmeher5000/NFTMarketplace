"use client";

import CardTemplate, { DisplayListingCardContent } from "@/components/CardTemplate";
import { ListingData } from "@/fetchers/helpers/interfaces";
import getQueryClient from "@/lib/getQueryClient";
import { useRouter } from "next/navigation";
import BuyItem from "../../components/BuyItem";

export interface CardInputProps {
  name?: string;
  price: number;
  imgSrc?: string;
}

function ListingCard({ data }: { data: ListingData }) {
  const { push } = useRouter();
  const { id, metadata } = data;
  const queryClient = getQueryClient();

  return (
    <CardTemplate
      imgSrc={metadata?.raw.metadata.image}
      CardContent={<DisplayListingCardContent listing={data} />}
      ExtraButtons={
        <div className="px-2 pb-2">
          <BuyItem listing={data} />
        </div>
      }
      onClick={() => {
        queryClient.setQueryData(["listing", id], data);
        push(`/listing/${id}`);
      }}
    />
  );
}

export default ListingCard;
