"use client";

import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle } from "lucide-react";
import { useState, useRef } from "react";

function ApproveMarketplace() {
  const [err, setErr] = useState<string>("");
  const nftAddressRef = useRef<HTMLInputElement>(null);
  const nftTokenIdRef = useRef<HTMLInputElement>(null);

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

      {err && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{err}</AlertDescription>
        </Alert>
      )}

      <div className="flex gap-4">
        <Button>Approve Listing</Button>
        <Button>Approve Auction</Button>
      </div>
    </form>
  );
}

export default ApproveMarketplace;
