import {abi : listingContractAbi} from "@/lib/marketplaceListingAbi.json";

export interface ListItemInput{
    nftAddress:string;
    tokenId:string;
    signer:
}

export default async function listItem({nftAddress, tokenId}) {
  //get the current environment
  const env = process.env.NODE_ENV;

  //get the address and abi of listing contract
  const listingContractAddress: string =
    env === "development"
      ? process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_DEV
      : process.env.NEXT_PUBLIC_LISTING_CONTRACT_ADDRESS_PROD;

  //get the
}
