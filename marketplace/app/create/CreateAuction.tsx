"use client";

import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle } from "lucide-react";
import { useRef, useState } from "react";
import { FaEthereum } from "react-icons/fa6";
import ApprovalAlert from "./ApprovalAlert";
import { Button } from "@/components/ui/button";

function CreateAuction() {
  const [err, setErr] = useState<string>("");
  const nftAddressRef = useRef<HTMLInputElement>(null);
  const nftTokenIdRef = useRef<HTMLInputElement>(null);
  const startingPriceRef = useRef<HTMLInputElement>(null);
  const endTimeRef = useRef<HTMLInputElement>(null);

  return (
    <form className="space-y-4" onChange={() => err && setErr("")}>
      <div className="space-y-1">
        <Label htmlFor="nftAddress">NFT Address</Label>
        <Input id="nftAddress" type="text" ref={nftAddressRef} placeholder="ex: 0x000....000" />
      </div>
      <div className="space-y-1">
        <Label htmlFor="tokenId">Token ID</Label>
        <Input id="tokenId" type="text" ref={nftTokenIdRef} placeholder="ex: 69" />
      </div>
      <div className="space-y-1">
        <Label htmlFor="startingPrice">Starting Price</Label>
        <div className="flex items-center gap-2">
          <Input id="startingPrice" className="w-[150px]" type="text" ref={startingPriceRef} placeholder="ex: 1.0" />
          <FaEthereum />
        </div>
      </div>
      <div className="space-y-1">
        <Label htmlFor="endTime">Auction End Time</Label>
        <Input id="endTime" className="w-fit" type="datetime-local" ref={endTimeRef} />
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
    </form>
  );
}

export default CreateAuction;
