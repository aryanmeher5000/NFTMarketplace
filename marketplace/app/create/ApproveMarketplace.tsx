"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { AlertCircle } from "lucide-react";

import ApproveItem from "@/components/ApproveItem";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { isAddress } from "viem";
import useGetNFTMetadata from "@/hooks/useGetNFTMetadata";

function ApproveMarketplace() {
  const [err, setErr] = useState<string>("");
  const [showPreview, setShowPreview] = useState<boolean>(false);
  const [nftAddress, setNftAddress] = useState<string>("");
  const [tokenId, setTokenId] = useState<string>("");

  const { data: metadata, isLoading } = useGetNFTMetadata(
    isAddress(nftAddress) ? nftAddress : "",
    tokenId && tokenId.trim() !== "" && /^\d+$/.test(tokenId) ? tokenId : ""
  );

  const resetErrorAndPreview = () => {
    if (err) setErr("");
    if (showPreview) setShowPreview(false);
  };

  const handleAddressChange = (e: ChangeEvent<HTMLInputElement>) => {
    setNftAddress(e.currentTarget.value);
    resetErrorAndPreview();
  };

  const handleTokenIdChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    if (value === "" || /^\d+$/.test(value)) {
      setTokenId(value);
      resetErrorAndPreview();
    }
  };

  function onSubmitHandler(e: FormEvent) {
    e.preventDefault();

    if (!nftAddress || !isAddress(nftAddress)) {
      setErr("Provide a valid NFT address!");
      return;
    }

    if (!tokenId || tokenId.trim() === "" || !/^\d+$/.test(tokenId)) {
      setErr("Provide a valid numeric token ID!");
      return;
    }

    setErr("");
    setShowPreview(true);
  }

  return (
    <form className="space-y-4" onSubmit={onSubmitHandler}>
      <div className="space-y-1">
        <Label htmlFor="nftAddress">NFT Address</Label>
        <Input
          id="nftAddress"
          type="text"
          placeholder="ex: 0x000....000"
          value={nftAddress}
          onChange={handleAddressChange}
        />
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

      {err && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{err}</AlertDescription>
        </Alert>
      )}

      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Loading Metadata..." : "Check Details"}
      </Button>

      {showPreview && <ApproveItem data={{ nftAddress, tokenId, metadata }} contractToApprove="listing" />}
    </form>
  );
}

export default ApproveMarketplace;
