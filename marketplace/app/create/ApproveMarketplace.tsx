"use client";

import { FormEvent, useState } from "react";
import ApproveItem from "@/components/ApproveItem";
import { Button } from "@/components/ui/button";
import useGetNFTMetadata from "@/hooks/useGetNFTMetadata";
import { isAddress } from "viem";
import AddressInput from "./AddressInput";
import ErrorAlert from "./ErrorAlert";
import TokenIdInput from "./TokenIdInput";

function ApproveMarketplace() {
  const [err, setErr] = useState<string>("");
  const [showPreview, setShowPreview] = useState<boolean>(false);
  const [nftAddress, setNftAddress] = useState<string>("");
  const [tokenId, setTokenId] = useState<string>("");

  const { data: metadata, isLoading } = useGetNFTMetadata(nftAddress, tokenId);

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
      <AddressInput setAddress={setNftAddress} />

      <TokenIdInput setTokenId={setTokenId} />

      <ErrorAlert err={err} />

      {showPreview && !isLoading ? (
        <div className="flex gap-3 items-center">
          <ApproveItem data={{ nftAddress, tokenId, metadata }} contractToApprove="listing" />

          <ApproveItem data={{ nftAddress, tokenId, metadata }} contractToApprove="auction" />
        </div>
      ) : (
        <Button type="submit" disabled={isLoading || !!err} className="w-full">
          {isLoading ? "Loading Metadata..." : "Check Details"}
        </Button>
      )}
    </form>
  );
}

export default ApproveMarketplace;
