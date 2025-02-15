"use client";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import approveScript from "@/contractScripts/approveScript";
import listScript from "@/contractScripts/listScript";
import auctionScript from "@/contractScripts/startAuction";
import { AlertCircle } from "lucide-react";
import { FormEvent, useRef, useState } from "react";
import { FaEthereum } from "react-icons/fa";

const numericRegex = RegExp(/^\d+$/);
const floatNumericRegex = /^\d+(\.\d+)?$/;

export function Create() {
  return (
    <div className="grid place-items-center">
      <Tabs defaultValue="listing">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="listing">List NFT</TabsTrigger>
          <TabsTrigger value="auction">Auction NFT</TabsTrigger>
          <TabsTrigger value="approval">Approval</TabsTrigger>
        </TabsList>

        <TabsContent value="listing">
          <Card>
            <CardHeader>
              <CardTitle>List NFT</CardTitle>
              <CardDescription>Fill the below information to list your NFT on the Marketplace.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <CreateListing />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="auction">
          <Card>
            <CardHeader>
              <CardTitle>Create Auction</CardTitle>
              <CardDescription>Set up an auction for your NFT with a specified end time.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <CreateAuction />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approval">
          <Card>
            <CardHeader>
              <CardTitle>Approve Marketplace</CardTitle>
              <CardDescription>Approve Marketplace to handle your NFT.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <ApproveMarketplace />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function CreateListing() {
  const [err, setErr] = useState<string>("");
  const nftAddressRef = useRef<HTMLInputElement>(null);
  const nftTokenIdRef = useRef<HTMLInputElement>(null);
  const nftPriceRef = useRef<HTMLInputElement>(null);

  async function handleCreateListing(event: FormEvent) {
    event.preventDefault();

    const nftAddress = nftAddressRef.current?.value;
    const tokenId = nftTokenIdRef.current?.value;
    const price = nftPriceRef.current?.value;

    if (!nftAddress || nftAddress.length !== 42) {
      setErr("Provide a valid NFT Contract Address");
      return;
    }
    if (!tokenId || !numericRegex.test(tokenId)) {
      setErr("Provide a valid numeric NFT Token ID!");
      return;
    }
    if (!price || price === "0" || !floatNumericRegex.test(price)) {
      setErr("Provide a valid price for NFT!");
      return;
    }

    await listScript(nftAddress, tokenId, price);
  }

  return (
    <form className="space-y-4" onSubmit={handleCreateListing} onChange={() => err && setErr("")}>
      <div className="space-y-1">
        <Label htmlFor="nftAddress">NFT Address</Label>
        <Input id="nftAddress" type="text" ref={nftAddressRef} placeholder="ex: 0x000....000" />
      </div>
      <div className="space-y-1">
        <Label htmlFor="tokenId">Token ID</Label>
        <Input id="tokenId" type="text" ref={nftTokenIdRef} placeholder="ex: 69" />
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

function CreateAuction() {
  const [err, setErr] = useState<string>("");
  const nftAddressRef = useRef<HTMLInputElement>(null);
  const nftTokenIdRef = useRef<HTMLInputElement>(null);
  const startingPriceRef = useRef<HTMLInputElement>(null);
  const endTimeRef = useRef<HTMLInputElement>(null);

  async function handleAuctionCreation(event: FormEvent) {
    event.preventDefault();

    const nftAddress = nftAddressRef.current?.value;
    if (nftAddress?.length !== 42) {
      setErr("Invalid NFT Address!");
      return;
    }

    const tokenId = nftTokenIdRef.current?.value;
    if (!tokenId || !numericRegex.test(tokenId)) {
      setErr("Invalid token ID!");
      return;
    }

    const startingPrice = startingPriceRef.current?.value;
    if (!startingPrice || startingPrice === "0" || !floatNumericRegex.test(startingPrice)) {
      setErr("Invalid starting price!");
      return;
    }

    const endTime = endTimeRef.current?.value;
    const endTimeDate = new Date(endTime || "");

    // Convert both to epoch time in seconds
    const endTimeEpoch = Math.floor(endTimeDate.getTime() / 1000);
    const currentEpoch = Math.floor(Date.now() / 1000);

    if (!endTime || isNaN(endTimeEpoch) || endTimeEpoch <= currentEpoch) {
      setErr("End time must be a valid date in the future!");
      return;
    }
    await auctionScript(nftAddress, tokenId, startingPrice, endTimeEpoch);
  }

  return (
    <form className="space-y-4" onSubmit={handleAuctionCreation} onChange={() => err && setErr("")}>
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

function ApproveMarketplace() {
  const [err, setErr] = useState<string>("");
  const nftAddressRef = useRef<HTMLInputElement>(null);
  const nftTokenIdRef = useRef<HTMLInputElement>(null);

  async function handleApproval(type: "LISTING" | "AUCTION") {
    const nftAddress = nftAddressRef.current?.value;
    const tokenId = nftTokenIdRef.current?.value;

    if (!nftAddress || nftAddress.length !== 42) {
      setErr("Provide a valid NFT Contract Address");
      return;
    }
    if (!tokenId || !numericRegex.test(tokenId)) {
      setErr("Provide a valid numeric NFT Token ID!");
      return;
    }

    const address =
      type === "LISTING"
        ? process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS
        : process.env.NEXT_PUBLIC_AUCTION_CONTRACT_ADDRESS;

    await approveScript(nftAddress, tokenId, address || "");
  }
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
        <Button
          onClick={(e) => {
            e.preventDefault();
            handleApproval("LISTING");
          }}
        >
          Approve Listing
        </Button>
        <Button
          onClick={(e) => {
            e.preventDefault();
            handleApproval("AUCTION");
          }}
        >
          Approve Auction
        </Button>
      </div>
    </form>
  );
}

function ApprovalAlert() {
  return (
    <Alert variant="default" className="w-[300px] md:w-[500px]">
      <AlertCircle />
      <AlertTitle>Regarding Approval</AlertTitle>
      <AlertDescription>
        Make sure Marketplace has been approved to handle the NFT, else transaction will be reverted!
      </AlertDescription>
    </Alert>
  );
}

export default Create;
