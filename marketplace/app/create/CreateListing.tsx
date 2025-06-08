"use client";

import ListItem from "@/components/ListItem";
import { Button } from "@/components/ui/button";
import useGetNFTMetadata from "@/hooks/useGetNFTMetadata";
import { FormEvent, useState } from "react";
import AddressInput, { checkValidAddress } from "./AddressInput";
import ApprovalAlert from "./ApprovalAlert";
import ErrorAlert from "./ErrorAlert";
import PriceInput, { checkValidPrice } from "./PriceInput";
import TokenIdInput, { checkValidTokenId } from "./TokenIdInput";

function CreateListing() {
  const [err, setErr] = useState<string>("");
  const [showPreview, setShowPreview] = useState<boolean>(false);
  const [address, setAddress] = useState<string>("");
  const [tokenId, setTokenId] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const { data, isLoading } = useGetNFTMetadata(address, tokenId);

  function onSubmitHandler(e: FormEvent) {
    e.preventDefault();

    if (!checkValidAddress(address)) {
      setErr("Provide a valid NFT address!");
      return;
    }

    if (!checkValidTokenId(tokenId)) {
      setErr("Provide a valid numeric token ID!");
      return;
    }

    if (!checkValidPrice(price)) {
      setErr("Provide a valid price greater than 0!");
      return;
    }

    setErr("");
    setShowPreview(true);
  }

  return (
    <form
      className="space-y-4"
      onSubmit={onSubmitHandler}
      onChange={() => {
        if (err) setErr("");
      }}
    >
      <AddressInput setAddress={setAddress} />

      <TokenIdInput setTokenId={setTokenId} />

      <PriceInput setPrice={setPrice} />

      <ErrorAlert err={err} />

      {showPreview && !isLoading ? (
        <ListItem
          data={{
            nftAddress: address,
            tokenId,
            price: parseFloat(price),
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

export default CreateListing;
