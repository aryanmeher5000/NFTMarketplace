import { ethers } from "hardhat";
import { expect } from "chai";
import { MockERC721, NFT_Marketplace_Listings } from "../typechain-types";
import { Signer } from "ethers";

describe("Withdrawal", () => {
  let deployer: Signer, buyer: Signer;
  let listing: NFT_Marketplace_Listings, minting: MockERC721;
  let price: bigint;

  beforeEach(async () => {
    [deployer, buyer] = await ethers.getSigners();

    // Deploy MockERC721 contract
    const MintingContractFactory = await ethers.getContractFactory("MockERC721", deployer);
    minting = (await MintingContractFactory.deploy()) as MockERC721;
    await minting.waitForDeployment();

    // Deploy NFT Marketplace contract
    const ListingContractFactory = await ethers.getContractFactory("NFT_Marketplace_Listings", deployer);
    listing = (await ListingContractFactory.deploy(200)) as NFT_Marketplace_Listings;
    await listing.waitForDeployment();

    // Mint an NFT to deployer
    await minting.connect(deployer).mint(await deployer.getAddress());

    // Approve marketplace contract to transfer NFT
    await minting.connect(deployer).approve(await listing.getAddress(), 0);

    // Set NFT price
    price = ethers.parseEther("1"); // 1 ETH

    // List NFT for sale
    await listing.connect(deployer).listItem(await minting.getAddress(), 0, price);

    // Buyer purchases NFT
    await listing.connect(buyer).buyItem(await minting.getAddress(), 0, { value: price });
  });

  //Money is directly sent to owner
  it("should allow seller to withdraw funds", async () => {
    await expect(listing.connect(deployer).withdrawBalance())
      .to.emit(listing, "BalanceWithdrawn")
      .withArgs(await deployer.getAddress(), (price * 2n) / 100n);

    await expect(listing.connect(buyer).withdrawBalance()).to.be.revertedWithCustomError(listing, "NoBalanceToWithdraw");
  });
});
