import { ethers } from "hardhat";
import * as dotenv from "dotenv";
import mongoose from "mongoose";
import Listings from "../models/listings";

dotenv.config();

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_DB_URI || "");
    console.log("Connected to DB");
  } catch (err) {
    console.error("DB Connection Error:", err);
  }
}

async function eventListeners(contractAddress: string, contractAbi: any) {
  const provider = new ethers.JsonRpcProvider(process.env.RPC_PROVIDER);
  const listingContract = new ethers.Contract(contractAddress, contractAbi, provider);

  listingContract.on("ItemListed", async (nftAddress, tokenId, seller, price, royaltyPercentage) => {
    const newItem = await Listings.create({
      nftAddress,
      tokenId: tokenId.toString(),
      seller,
      price: price.toString(),
      royaltyPercentage: royaltyPercentage.toString(),
    });
    console.log("New Listing:", newItem);
  });

  listingContract.on("ListingPriceUpdated", async (nftAddress, tokenId, newPrice) => {
    const nftUpdated = await Listings.updateOne(
      { nftAddress, tokenId: tokenId.toString() },
      { $set: { price: newPrice.toString() } }
    );
    console.log("Listing Updated:", nftUpdated);
  });

  listingContract.on("ItemDelisted", async (nftAddress, tokenId) => {
    const deletedNft = await Listings.deleteOne({ nftAddress, tokenId: tokenId.toString() });
    console.log("Listing Removed:", deletedNft);
  });

  listingContract.on("ItemSold", async (nftAddress, tokenId, soldTo, price, platformFee, royaltyAmount, event) => {
    const transactionHash = await event.log.transactionHash;

    const updatedNft = await Listings.updateOne(
      { nftAddress, tokenId: tokenId.toString() },
      {
        $set: {
          isSold: true,
          buyer: soldTo,
          price: price.toString(),
          transactionHash,
          platformFee,
          royaltyAmount,
        },
      }
    );

    console.log("NFT Sold:", updatedNft);
  });
}

export async function deploy_mint_list() {
  await connectDB();

  const [deployer, seller, buyer] = await ethers.getSigners();
  const sellerAddress = await seller.getAddress();

  // Deploy ERC721 Mock
  const ERC721Factory = await ethers.getContractFactory("MockERC721", deployer);
  const erc721 = await ERC721Factory.deploy();
  await erc721.waitForDeployment();
  const erc721Address = erc721.getAddress();
  console.log("ERC721 mock deployed...");

  // Deploy NFT Marketplace Listing Contract
  const NFT_Marketplace_Listing_Factory = await ethers.getContractFactory("NFT_Marketplace_Listings", deployer);
  const nftMarketplaceListing = await NFT_Marketplace_Listing_Factory.deploy(200);
  await nftMarketplaceListing.waitForDeployment();
  const nftMarketplaceListingAddress = await nftMarketplaceListing.getAddress();
  const nftMarketplaceListingAbi = nftMarketplaceListing.interface.formatJson();
  console.log("Marketplace contract deployed...");

  eventListeners(nftMarketplaceListingAddress, nftMarketplaceListingAbi);
  console.log("Event listeners deployed...");

  //Connecting seller to contracts
  const sellerConnectERC = erc721.connect(seller);
  const sellerConnectListing = nftMarketplaceListing.connect(seller);
  const buyerConnectListing = nftMarketplaceListing.connect(buyer);

  // Minting an NFT
  await sellerConnectERC.mint(sellerAddress);
  // const tokenId = (await sellerConnectERC.mint(sellerAddress)).value;

  // Listing the minted NFT
  // const listItemTx = await sellerConnectListing.listItem(erc721Address, tokenId, ethers.parseEther("2"));
  // await listItemTx.wait();

  //Approving the marketplace
  // await sellerConnectERC.approve(nftMarketplaceListingAddress, tokenId);

  //Updating NFT price
  // const updateItemTx = await sellerConnectListing.updateListingPrice(erc721Address, tokenId, ethers.parseEther("3"));
  // await updateItemTx.wait();

  //Buying the NFT
  // const buyItemTx = await buyerConnectListing.buyItem(erc721Address, tokenId, { value: ethers.parseEther("4") });
  // await buyItemTx.wait();

  //Delisting NFT
  // await sellerConnectListing.delistItem(erc721, tokenId);
}

deploy_mint_list();
