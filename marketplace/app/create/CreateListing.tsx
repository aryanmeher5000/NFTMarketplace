"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle } from "lucide-react";
import ApprovalAlert from "./ApprovalAlert";
import { Button } from "@/components/ui/button";
import { FaEthereum } from "react-icons/fa6";
import { useState, useRef } from "react";

function CreateListing() {
  const [err, setErr] = useState<string>("");
  const nftAddressRef = useRef<HTMLInputElement>(null);
  const nftTokenIdRef = useRef<HTMLInputElement>(null);
  const nftPriceRef = useRef<HTMLInputElement>(null);

  return (
    <form className="space-y-4" onChange={() => err && setErr("")}>
      <div className="space-y-1">
        <Label htmlFor="nftAddress">NFT Address</Label>
        <Input id="nftAddress" type="text" ref={nftAddressRef} placeholder="ex: 0x000....000" />
      </div>
      <div className="space-y-1">
        <Label htmlFor="tokenId" aria-required>
          Token ID
        </Label>
        <Input id="tokenId" type="text" ref={nftTokenIdRef} placeholder="ex: 69" required />
      </div>
      <div className="space-y-1">
        <Label htmlFor="price">Price</Label>
        <div className="flex items-center gap-2">
          <Input id="price" className="w-[150px]" type="text" ref={nftPriceRef} placeholder="ex: 2.0" />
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

      <ApprovalAlert />

      <div>
        <Button type="submit">Create Listing</Button>
      </div>
    </form>
  );
}

export default CreateListing;
