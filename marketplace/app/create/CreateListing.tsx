"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { FaEthereum } from "react-icons/fa6";
import { AlertCircle } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import { isAddress } from "viem";
import ApprovalAlert from "./ApprovalAlert";
import ListItem from "@/components/ListItem";
import useGetNFTMetadata from "@/hooks/useGetNFTMetadata";

function CreateListing() {
  const [err, setErr] = useState<string>("");
  const [showPreview, setShowPreview] = useState<boolean>(false);
  const [address, setAddress] = useState<string>("");
  const [tokenId, setTokenId] = useState<string>("");
  const [price, setPrice] = useState<string>("");

  // Only fetch metadata when both address and tokenId are valid
  const { data, isLoading } = useGetNFTMetadata(
    isAddress(address) ? address : "",
    tokenId && tokenId.trim() !== "" && /^\d+$/.test(tokenId) ? tokenId : ""
  );

  const resetErrorAndPreview = () => {
    if (err) setErr("");
    if (showPreview) setShowPreview(false);
  };

  const handleAddressChange = (e: ChangeEvent<HTMLInputElement>) => {
    setAddress(e.currentTarget.value);
    resetErrorAndPreview();
  };

  const handleTokenIdChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    // Only allow numeric input for token ID
    if (value === "" || /^\d+$/.test(value)) {
      setTokenId(value);
      resetErrorAndPreview();
    }
  };

  const handlePriceChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPrice(e.currentTarget.value);
    resetErrorAndPreview();
  };

  function onSubmitHandler(e: FormEvent) {
    e.preventDefault();

    // Validate NFT address
    if (!address || !isAddress(address)) {
      setErr("Provide a valid NFT address!");
      return;
    }

    // Validate token ID - should be numeric
    if (!tokenId || tokenId.trim() === "" || !/^\d+$/.test(tokenId)) {
      setErr("Provide a valid numeric token ID!");
      return;
    }

    // Validate price
    const priceValue = parseFloat(price);
    if (!price || isNaN(priceValue) || priceValue <= 0) {
      setErr("Provide a valid price greater than 0!");
      return;
    }

    // Check if metadata is available before showing preview
    if (!data && !isLoading) {
      setErr("Unable to load NFT metadata. Please check the address and token ID.");
      return;
    }

    setErr("");
    setShowPreview(true);
  }

  return (
    <form className="space-y-4" onSubmit={onSubmitHandler}>
      <div className="space-y-1">
        <Label htmlFor="nftAddress">NFT Address</Label>
        <Input id="nftAddress" type="text" placeholder="ex: 0xabc...xyz" value={address} onChange={handleAddressChange} />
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
        <Label htmlFor="price">Price</Label>
        <div className="flex items-center gap-2">
          <Input
            id="price"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            placeholder="ex: 2.0"
            value={price}
            onChange={handlePriceChange}
            className="w-[150px]"
          />
          <FaEthereum />
        </div>
      </div>

      {err && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{err}</AlertDescription>
        </Alert>
      )}

      {!showPreview && (
        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? "Loading Metadata..." : "Check Details"}
        </Button>
      )}

      {showPreview && (
        <ListItem
          data={{
            nftAddress: address,
            tokenId,
            price: parseFloat(price),
            metadata: data,
          }}
        />
      )}

      <ApprovalAlert />
    </form>
  );
}

export default CreateListing;
