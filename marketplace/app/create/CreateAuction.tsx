"use client";

import AuctionItem from "@/components/AuctionItem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useGetNFTMetadata from "@/hooks/useGetNFTMetadata";
import { FormEvent, useState } from "react";
import AddressInput, { checkValidAddress } from "./AddressInput";
import ApprovalAlert from "./ApprovalAlert";
import ErrorAlert from "./ErrorAlert";
import PriceInput, { checkValidPrice } from "./PriceInput";
import TokenIdInput, { checkValidTokenId } from "./TokenIdInput";

function CreateAuction() {
  const [err, setErr] = useState<string>("");
  const [showPreview, setShowPreview] = useState<boolean>(false);
  const [address, setAddress] = useState<string>("");
  const [tokenId, setTokenId] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [endtime, setEndtime] = useState<string>("");
  const { data, isLoading } = useGetNFTMetadata(address, tokenId);

  function onSubmitHandler(e: FormEvent) {
    e.preventDefault();

    const now = new Date();
    const parsedEndTime = new Date(endtime);
    const minEndTime = new Date(now.getTime() + 5 * 60 * 60 * 1000); // 5 hours
    const maxEndTime = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000); // ~3 months

    if (!checkValidAddress(address)) {
      setErr("Provide a valid NFT address!");
      return;
    } else if (!checkValidTokenId(tokenId)) {
      setErr("Provide a valid numeric token ID!");
      return;
    } else if (!checkValidPrice(price)) {
      setErr("Provide a valid starting price greater than 0!");
      return;
    } else if (!endtime) {
      setErr("Please select an auction end time!");
      return;
    } else if (parsedEndTime < minEndTime || parsedEndTime > maxEndTime) {
      setErr("Auction end time must be at least 5 hours from now and no more than 3 months in the future!");
      return;
    }

    setErr("");
    setShowPreview(true);
  }

  const minDateTime = new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString().slice(0, 16);

  return (
    <form className="space-y-4" onSubmit={onSubmitHandler}>
      <AddressInput setAddress={setAddress} />

      <TokenIdInput setTokenId={setTokenId} />

      <PriceInput setPrice={setPrice} />

      <div className="space-y-1">
        <Label htmlFor="endTime">Auction End Time</Label>
        <Input
          id="endTime"
          type="datetime-local"
          className="w-fit"
          value={endtime}
          min={minDateTime}
          onChange={(e) => setEndtime(e.currentTarget.value)}
        />
      </div>

      <ErrorAlert err={err} />

      {showPreview && !isLoading ? (
        <AuctionItem
          data={{
            nftAddress: address,
            tokenId,
            startingPrice: parseFloat(price).toString(),
            endTime: Math.floor(new Date(endtime).getTime() / 1000).toString(),
            metadata: data,
          }}
        />
      ) : (
        <Button type="submit" disabled={isLoading || !!err} className="w-full">
          {isLoading ? "Loading Metadata..." : "Check Details"}
        </Button>
      )}

      <ApprovalAlert />
    </form>
  );
}

export default CreateAuction;
