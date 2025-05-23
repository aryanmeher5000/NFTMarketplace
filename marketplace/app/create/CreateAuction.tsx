"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle } from "lucide-react";
import { FaEthereum } from "react-icons/fa6";
import ApprovalAlert from "./ApprovalAlert";
import { Button } from "@/components/ui/button";
import { DateTimePicker } from "@/components/DateTimePicker";
import AuctionItem from "@/components/AuctionItem";
import useGetNFTMetadata from "@/hooks/useGetNFTMetadata";
import { isAddress } from "viem";

function CreateAuction() {
  const [err, setErr] = useState<string>("");
  const [showPreview, setShowPreview] = useState<boolean>(false);
  const [address, setAddress] = useState<string>("");
  const [tokenId, setTokenId] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [endtime, setEndtime] = useState<Date | undefined>(undefined);

  const { data } = useGetNFTMetadata(isAddress(address) ? address : "", tokenId && tokenId.trim() !== "" ? tokenId : "");

  const resetPreviewAndError = () => {
    if (err) setErr("");
    if (showPreview) setShowPreview(false);
  };

  const handleAddressChange = (e: ChangeEvent<HTMLInputElement>) => {
    setAddress(e.currentTarget.value);
    resetPreviewAndError();
  };

  const handleTokenIdChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    // Only allow numeric input for token ID
    if (value === "" || /^\d+$/.test(value)) {
      setTokenId(value);
      resetPreviewAndError();
    }
  };

  const handlePriceChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPrice(e.currentTarget.value);
    resetPreviewAndError();
  };

  function onSubmitHandler(e: FormEvent) {
    e.preventDefault();

    // Validate NFT address
    if (!address || !isAddress(address)) {
      setErr("Provide a valid NFT address!");
      return;
    }

    // Validate token ID
    if (!tokenId || tokenId.trim() === "" || !/^\d+$/.test(tokenId)) {
      setErr("Provide a valid numeric token ID!");
      return;
    }

    // Validate price
    const priceValue = parseFloat(price);
    if (!price || isNaN(priceValue) || priceValue <= 0) {
      setErr("Provide a valid starting price greater than 0!");
      return;
    }

    // Validate end time
    if (!endtime || endtime <= new Date()) {
      setErr("Please select a valid auction end time in the future!");
      return;
    }

    setErr("");
    setShowPreview(true);
  }

  return (
    <form className="space-y-4" onSubmit={onSubmitHandler}>
      <div className="space-y-1">
        <Label htmlFor="nftAddress">NFT Address</Label>
        <Input id="nftAddress" type="text" placeholder="ex: 0x000....000" value={address} onChange={handleAddressChange} />
      </div>

      <div className="space-y-1">
        <Label htmlFor="tokenId">Token ID</Label>
        <Input
          id="tokenId"
          type="text"
          placeholder="ex: 69"
          value={tokenId}
          onChange={handleTokenIdChange}
          pattern="[0-9]*"
        />
      </div>

      <div className="space-y-1">
        <Label htmlFor="startingPrice">Starting Price</Label>
        <div className="flex items-center gap-2">
          <Input
            id="startingPrice"
            className="w-[150px]"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            placeholder="ex: 1.0"
            value={price}
            onChange={handlePriceChange}
          />
          <FaEthereum />
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor="endTime">Auction End Time</Label>
        <DateTimePicker date={endtime} setDate={setEndtime} />
      </div>

      {err && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{err}</AlertDescription>
        </Alert>
      )}

      <ApprovalAlert />

      <Button type="submit">Start Auction</Button>

      {showPreview && endtime && (
        <AuctionItem
          data={{
            nftAddress: address,
            tokenId: tokenId,
            startingPrice: parseFloat(price).toString(),
            endTime: Math.floor(endtime.getTime() / 1000).toString(),
            metadata: data,
          }}
        />
      )}
    </form>
  );
}

export default CreateAuction;
