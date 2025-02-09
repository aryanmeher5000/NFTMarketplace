import { loadFixture } from "@nomicfoundation/hardhat-network-helpers";
import { expect } from "chai";
import { ethers } from "hardhat";
import { MockERC721, NFT_Marketplace_Listings } from "../typechain-types";
import { Signer } from "ethers";

describe("Marketplace Listing Contract", async () => {
  const PLATFORM_FEE = 200;
  const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";
  const DEFAULT_NFT_PRICE = ethers.parseEther("2");
  const EXCESSIVE_PAYMENT = ethers.parseEther("3");

  let deployer: Signer,
    owner: Signer,
    seller: Signer,
    buyer: Signer,
    oAddress: string,
    sAddress: string,
    bAddress: string,
    dAddress: string;

  let listingContract: NFT_Marketplace_Listings,
    mintingContract: MockERC721,
    lcAddress: string,
    mcAddress: string,
    ocMinting: MockERC721,
    ocListing: NFT_Marketplace_Listings,
    scListing: NFT_Marketplace_Listings,
    bcListing: NFT_Marketplace_Listings;

  async function deployFixture() {
    const MintingContractFactory = await ethers.getContractFactory("MockERC721", deployer);
    mintingContract = await MintingContractFactory.deploy();
    await mintingContract.waitForDeployment();
    mcAddress = await mintingContract.getAddress();

    const ListingContractFactory = await ethers.getContractFactory("NFT_Marketplace_Listings", deployer);
    listingContract = await ListingContractFactory.deploy(PLATFORM_FEE);
    await listingContract.waitForDeployment();
    lcAddress = await listingContract.getAddress();

    ocMinting = mintingContract.connect(owner);
    ocListing = listingContract.connect(owner);
    scListing = listingContract.connect(seller);
    bcListing = listingContract.connect(buyer);
  }

  async function mintAndList() {
    const tokenId = (await ocMinting.mint(oAddress)).value;
    await ocMinting.approve(lcAddress, tokenId);
    await ocListing.listItem(mcAddress, tokenId, DEFAULT_NFT_PRICE);
    return tokenId;
  }

  beforeEach(async () => {
    [deployer, owner, seller, buyer] = await ethers.getSigners();
    oAddress = await owner.getAddress();
    sAddress = await seller.getAddress();
    bAddress = await buyer.getAddress();
    dAddress = await deployer.getAddress();
    await loadFixture(deployFixture);
  });

  describe("Contract Deployment", () => {
    it("initializes with correct platform fee", async () => {
      expect(await listingContract.getPlatformListingFee()).to.equal(PLATFORM_FEE);
    });
  });

  describe("NFT Listing", () => {
    it("successfully lists NFT when owner", async () => {
      const tokenId = (await ocMinting.mint(oAddress)).value;
      await ocMinting.approve(lcAddress, tokenId);

      await expect(ocListing.listItem(mcAddress, tokenId, DEFAULT_NFT_PRICE))
        .to.emit(ocListing, "ItemListed")
        .withArgs(mcAddress, tokenId, oAddress, DEFAULT_NFT_PRICE);
    });

    it("successfully lists NFT when approved", async () => {
      const tokenId = (await ocMinting.mint(oAddress)).value;
      await ocMinting.setApprovalForAll(sAddress, true);
      await ocMinting.approve(lcAddress, tokenId);

      await expect(scListing.listItem(mcAddress, tokenId, DEFAULT_NFT_PRICE))
        .to.emit(scListing, "ItemListed")
        .withArgs(mcAddress, tokenId, sAddress, DEFAULT_NFT_PRICE);
    });

    it("reverts if marketplace is not approved", async () => {
      const tokenId = (await ocMinting.mint(oAddress)).value;

      await expect(ocListing.listItem(mcAddress, tokenId, DEFAULT_NFT_PRICE))
        .to.be.revertedWithCustomError(ocListing, "MarketplaceNotApproved")
        .withArgs(mcAddress, tokenId);
    });

    it("prevents duplicate listings", async () => {
      const tokenId = await mintAndList();

      await expect(ocListing.listItem(mcAddress, tokenId, DEFAULT_NFT_PRICE))
        .to.be.revertedWithCustomError(ocListing, "ListingAlreadyExists")
        .withArgs(mcAddress, tokenId);
    });

    it("prevents unauthorized listings", async () => {
      const tokenId = (await ocMinting.mint(oAddress)).value;

      await expect(scListing.listItem(mcAddress, tokenId, DEFAULT_NFT_PRICE))
        .to.be.revertedWithCustomError(scListing, "SellerNeitherOwnerNorApproved")
        .withArgs(mcAddress, tokenId, sAddress);
    });

    it("prevents zero-price listings", async () => {
      const tokenId = (await ocMinting.mint(oAddress)).value;
      await ocMinting.approve(lcAddress, tokenId);

      await expect(ocListing.listItem(mcAddress, tokenId, 0)).to.be.revertedWithCustomError(
        ocListing,
        "PriceShouldBeGreaterThanZeroAndSmallerThanMaxETHSupply"
      );
    });
  });

  describe("Price Updates", () => {
    it("allows price updates by NFT seller", async () => {
      const tokenId = await mintAndList();
      const newPrice = DEFAULT_NFT_PRICE * 2n;

      await expect(ocListing.updateListingPrice(mcAddress, tokenId, newPrice))
        .to.emit(ocListing, "ListingPriceUpdated")
        .withArgs(mcAddress, tokenId, newPrice);
    });

    it("disallows invalid price updates", async () => {
      const tokenId = await mintAndList();

      await expect(ocListing.updateListingPrice(mcAddress, tokenId, 0)).to.be.revertedWithCustomError(
        ocListing,
        "PriceShouldBeGreaterThanZeroAndSmallerThanMaxETHSupply"
      );
    });

    it("disallows price updates by non-sellers", async () => {
      const tokenId = await mintAndList();
      const newPrice = DEFAULT_NFT_PRICE * 2n;

      await expect(scListing.updateListingPrice(mcAddress, tokenId, newPrice))
        .to.be.revertedWithCustomError(ocListing, "NotAuthorizedToPerformThisAction")
        .withArgs(mcAddress, tokenId, sAddress);
    });
  });

  describe("NFT Sales", () => {
    it("completes valid purchases with correct balance updates", async () => {
      const tokenId = await mintAndList();

      const platformFee = (DEFAULT_NFT_PRICE * BigInt(PLATFORM_FEE)) / 10000n;
      const sellerEarnings = DEFAULT_NFT_PRICE - platformFee;

      const initialBalances = {
        platform: await scListing.getBalance(dAddress),
        seller: await ethers.provider.getBalance(oAddress),
        buyer: await scListing.getBalance(bAddress),
      };

      const tx = await bcListing.buyItem(mcAddress, tokenId, {
        value: EXCESSIVE_PAYMENT,
      });

      const buyerRefund = EXCESSIVE_PAYMENT - DEFAULT_NFT_PRICE;

      await expect(tx)
        .to.emit(bcListing, "ItemSold")
        .withArgs(mcAddress, tokenId, oAddress, oAddress, bAddress, DEFAULT_NFT_PRICE, platformFee, 0);

      expect(await ocMinting.ownerOf(tokenId)).to.equal(bAddress);

      const finalBalances = {
        platform: await scListing.getBalance(dAddress),
        seller: await ethers.provider.getBalance(oAddress),
        buyer: await scListing.getBalance(bAddress),
      };

      expect(finalBalances.platform).to.equal(initialBalances.platform + platformFee);
      expect(finalBalances.seller).to.equal(initialBalances.seller + sellerEarnings);
      expect(finalBalances.buyer).to.be.lessThanOrEqual(initialBalances.buyer + buyerRefund);
    });

    it("prevents underpayment", async () => {
      const tokenId = await mintAndList();
      const underpayment = DEFAULT_NFT_PRICE / 2n;

      await expect(bcListing.buyItem(mcAddress, tokenId, { value: underpayment })).to.be.revertedWithCustomError(
        bcListing,
        "NotEnoughETHSent"
      );
    });

    it("reverts if marketplace approval is revoked", async () => {
      const tokenId = await mintAndList();
      await ocMinting.approve(ZERO_ADDRESS, tokenId);

      await expect(bcListing.buyItem(mcAddress, tokenId, { value: EXCESSIVE_PAYMENT }))
        .to.be.revertedWithCustomError(bcListing, "MarketplaceNotApproved")
        .withArgs(mcAddress, tokenId);
    });

    it("prevents buying non-existant NFT", async () => {
      await expect(bcListing.buyItem(mcAddress, 69, { value: EXCESSIVE_PAYMENT }))
        .to.be.revertedWithCustomError(bcListing, "ItemDelistedOrNotFound")
        .withArgs(mcAddress, 69);
    });
  });
});
