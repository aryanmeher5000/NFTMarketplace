import ConnectWallet from "@/components/ConnectWallet";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ApproveMarketplace from "./ApproveMarketplace";
import CreateAuction from "./CreateAuction";
import CreateListing from "./CreateListing";
import getUserAddress from "@/lib/getUserAddress";

export async function Create() {
  const userAddress = await getUserAddress();
  if (!userAddress) return <ConnectWallet isPopUp={false} />;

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
              <CardTitle>List an NFT</CardTitle>
              <CardDescription>
                Fill in the details below to list your NFT on the marketplace. It’s quick and easy!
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
              <CardTitle>Start an Auction</CardTitle>
              <CardDescription>Create an auction for your NFT and choose when it should end.</CardDescription>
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
              <CardDescription>
                Grant the marketplace permission to manage your NFTs for listing or auctions.
              </CardDescription>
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
