"use client";

import ConnectWallet from "@/components/ConnectWallet";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAccount } from "wagmi";
import ApproveMarketplace from "./ApproveMarketplace";
import CreateAuction from "./CreateAuction";
import CreateListing from "./CreateListing";

export function Create() {
  const { isConnected } = useAccount();
  if (!isConnected) return <ConnectWallet isPopUp={false} />;

  return (
    <div className="grid place-items-center w-full h-full">
      <Tabs defaultValue="listing" className="sm:w-full md:w-[70%] lg:w-[50%]">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="listing">List NFT</TabsTrigger>
          <TabsTrigger value="auction">Auction NFT</TabsTrigger>
          <TabsTrigger value="approval">Approval</TabsTrigger>
        </TabsList>

        <TabsContent value="listing">
          <Card>
            <CardHeader>
              <CardTitle>List NFT</CardTitle>
              <CardDescription>
                Just fill the information below and your NFT will be listed on the marketplace, as easy as that!
              </CardDescription>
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

export default Create;
