import { ListingData } from "@/fetchers/helpers/interfaces";
import ConfirmationPopupTemplate from "./ConfirmationPopupTemplate";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { FaEthereum } from "react-icons/fa6";
import { formatEther } from "viem";

const DelistItem = ({ listing }: { listing: ListingData }) => {
  return (
    <ConfirmationPopupTemplate
      title="Delist This Item"
      buttonText="Delist This Item"
      buttonStyle="deleteButton"
      data={listing}
      MainComponent={
        <div>
          <div className="flex items-center justify-center font-bold text-xl">
            <p>{formatEther(BigInt(listing.price))} </p>
            <FaEthereum />
          </div>

          <Separator className="my-4" />

          <Button className="baseButton deleteButton w-full">Delist This Item</Button>
        </div>
      }
    />
  );
};

export default DelistItem;
