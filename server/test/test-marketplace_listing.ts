import { loadFixture } from "@nomicfoundation/hardhat-network-helpers";
import { expect } from "chai";
import { ethers } from "hardhat";
import { MockERC721, NFT_Marketplace_Listings } from "../typechain-types";
import { Signer, ZeroAddress } from "ethers";

describe("Marketplace Listing Contract", async () => {
  const PLATFORM_FEE = 200;
  const ZERO_ADDRESS = ZeroAddress;
  const DEFAULT_NFT_PRICE = ethers.parseEther("2");
  const EXCESSIVE_PAYMENT = ethers.parseEther("3");

  let deployer: Signer,
    owner: Signer,
    seller: Signer,
    buyer: Signer,
    ownerAddress: string,
    sellerAddress: string,
    buyerAddress: string,
    deployerAddress: string;

  let listingContract: NFT_Marketplace_Listings,
    mintingContract: MockERC721,
    listingContractcAddress: string,
    mintingContractAddress: string,
    ownCnctMinting: MockERC721,
    ownCnctListing: NFT_Marketplace_Listings,
    sellerCnctListing: NFT_Marketplace_Listings,
    buyCnctListing: NFT_Marketplace_Listings;

  async function deployFixture() {
    const MintingContractFactory = await ethers.getContractFactory("MockERC721", deployer);
    mintingContract = await MintingContractFactory.deploy();
    await mintingContract.waitForDeployment();
    mintingContractAddress = await mintingContract.getAddress();

    const ListingContractFactory = await ethers.getContractFactory("NFT_Marketplace_Listings", deployer);
    listingContract = await ListingContractFactory.deploy(PLATFORM_FEE);
    await listingContract.waitForDeployment();
    listingContractcAddress = await listingContract.getAddress();

    ownCnctMinting = mintingContract.connect(owner);
    ownCnctListing = listingContract.connect(owner);
    sellerCnctListing = listingContract.connect(seller);
    buyCnctListing = listingContract.connect(buyer);
  }

  async function mintAndList() {
    const tokenId = (await ownCnctMinting.mint(ownerAddress)).value;
    await ownCnctMinting.approve(listingContractcAddress, tokenId);
    await ownCnctListing.listItem(mintingContractAddress, tokenId, DEFAULT_NFT_PRICE);
    return tokenId;
  }

  beforeEach(async () => {
    [deployer, owner, seller, buyer] = await ethers.getSigners();
    ownerAddress = await owner.getAddress();
    sellerAddress = await seller.getAddress();
    buyerAddress = await buyer.getAddress();
    deployerAddress = await deployer.getAddress();
    await loadFixture(deployFixture);
  });

  describe("Contract Deployment", () => {
    it("initializes with correct platform fee", async () => {
      expect(await listingContract.getPlatformListingFee()).to.equal(PLATFORM_FEE);
    });
  });

  describe("NFT Listing", () => {
    it("successfully lists NFT when owner", async () => {
      const tokenId = (await ownCnctMinting.mint(ownerAddress)).value;
      await ownCnctMinting.approve(listingContractcAddress, tokenId);

      await expect(ownCnctListing.listItem(mintingContractAddress, tokenId, DEFAULT_NFT_PRICE))
        .to.emit(ownCnctListing, "ItemListed")
        .withArgs(mintingContractAddress, tokenId, ownerAddress, DEFAULT_NFT_PRICE);
    });

    it("successfully lists NFT when approved", async () => {
      const tokenId = (await ownCnctMinting.mint(ownerAddress)).value;
      await ownCnctMinting.setApprovalForAll(sellerAddress, true);
      await ownCnctMinting.approve(listingContractcAddress, tokenId);

      await expect(sellerCnctListing.listItem(mintingContractAddress, tokenId, DEFAULT_NFT_PRICE))
        .to.emit(sellerCnctListing, "ItemListed")
        .withArgs(mintingContractAddress, tokenId, sellerAddress, DEFAULT_NFT_PRICE);
    });

    it("reverts if marketplace is not approved", async () => {
      const tokenId = (await ownCnctMinting.mint(ownerAddress)).value;

      await expect(ownCnctListing.listItem(mintingContractAddress, tokenId, DEFAULT_NFT_PRICE))
        .to.be.revertedWithCustomError(ownCnctListing, "MarketplaceNotApproved")
        .withArgs(mintingContractAddress, tokenId);
    });

    it("prevents duplicate listings", async () => {
      const tokenId = await mintAndList();

      await expect(ownCnctListing.listItem(mintingContractAddress, tokenId, DEFAULT_NFT_PRICE))
        .to.be.revertedWithCustomError(ownCnctListing, "ListingAlreadyExists")
        .withArgs(mintingContractAddress, tokenId);
    });

    it("prevents unauthorized listings", async () => {
      const tokenId = (await ownCnctMinting.mint(ownerAddress)).value;

      await expect(sellerCnctListing.listItem(mintingContractAddress, tokenId, DEFAULT_NFT_PRICE))
        .to.be.revertedWithCustomError(sellerCnctListing, "SellerNeitherOwnerNorApproved")
        .withArgs(mintingContractAddress, tokenId, sellerAddress);
    });

    it("prevents zero-price listings", async () => {
      const tokenId = (await ownCnctMinting.mint(ownerAddress)).value;
      await ownCnctMinting.approve(listingContractcAddress, tokenId);

      await expect(ownCnctListing.listItem(mintingContractAddress, tokenId, 0)).to.be.revertedWithCustomError(
        ownCnctListing,
        "PriceShouldBeGreaterThanZeroAndSmallerThanMaxETHSupply"
      );
    });
  });

  describe("Price Updates", () => {
    it("allows price updates by NFT seller", async () => {
      const tokenId = await mintAndList();
      const newPrice = DEFAULT_NFT_PRICE * 2n;

      await expect(ownCnctListing.updateListingPrice(mintingContractAddress, tokenId, newPrice))
        .to.emit(ownCnctListing, "ListingPriceUpdated")
        .withArgs(mintingContractAddress, tokenId, newPrice);
    });

    it("disallows invalid price updates", async () => {
      const tokenId = await mintAndList();

      await expect(ownCnctListing.updateListingPrice(mintingContractAddress, tokenId, 0)).to.be.revertedWithCustomError(
        ownCnctListing,
        "PriceShouldBeGreaterThanZeroAndSmallerThanMaxETHSupply"
      );
    });

    it("disallows price updates by non-sellers", async () => {
      const tokenId = await mintAndList();
      const newPrice = DEFAULT_NFT_PRICE * 2n;

      await expect(sellerCnctListing.updateListingPrice(mintingContractAddress, tokenId, newPrice))
        .to.be.revertedWithCustomError(ownCnctListing, "NotAuthorizedToPerformThisAction")
        .withArgs(mintingContractAddress, tokenId, sellerAddress);
    });
  });

  describe("NFT Sales", () => {
    it("completes valid purchases with correct balance updates", async () => {
      const tokenId = await mintAndList();

      const platformFee = (DEFAULT_NFT_PRICE * BigInt(PLATFORM_FEE)) / 10000n;
      const sellerEarnings = DEFAULT_NFT_PRICE - platformFee;

      const initialBalances = {
        platform: await sellerCnctListing.getBalance(deployerAddress),
        seller: await ethers.provider.getBalance(ownerAddress),
        buyer: await ethers.provider.getBalance(buyerAddress),
      };

      const tx = await buyCnctListing.buyItem(mintingContractAddress, tokenId, {
        value: EXCESSIVE_PAYMENT,
      });
      const recpt = await tx.wait();

      const buyerRefund = EXCESSIVE_PAYMENT - DEFAULT_NFT_PRICE - (recpt?.gasPrice || 0n) * (recpt?.gasUsed || 0n);

      await expect(tx)
        .to.emit(buyCnctListing, "ItemSold")
        .withArgs(
          mintingContractAddress,
          tokenId,
          ownerAddress,
          ownerAddress,
          buyerAddress,
          DEFAULT_NFT_PRICE,
          platformFee,
          0
        );

      expect(await ownCnctMinting.ownerOf(tokenId)).to.equal(buyerAddress);

      const finalBalances = {
        platform: await sellerCnctListing.getBalance(deployerAddress),
        seller: await ethers.provider.getBalance(ownerAddress),
        buyer: await ethers.provider.getBalance(buyerAddress),
      };

      expect(finalBalances.platform).to.equal(initialBalances.platform + platformFee);
      expect(finalBalances.seller).to.equal(initialBalances.seller + sellerEarnings);
      expect(finalBalances.buyer).to.lessThanOrEqual(initialBalances.buyer - DEFAULT_NFT_PRICE + buyerRefund);
    });

    it("prevents underpayment", async () => {
      const tokenId = await mintAndList();
      const underpayment = DEFAULT_NFT_PRICE / 2n;

      await expect(
        buyCnctListing.buyItem(mintingContractAddress, tokenId, { value: underpayment })
      ).to.be.revertedWithCustomError(buyCnctListing, "NotEnoughETHSent");
    });

    it("reverts if marketplace approval is revoked", async () => {
      const tokenId = await mintAndList();
      await ownCnctMinting.approve(ZERO_ADDRESS, tokenId);

      await expect(buyCnctListing.buyItem(mintingContractAddress, tokenId, { value: EXCESSIVE_PAYMENT }))
        .to.be.revertedWithCustomError(buyCnctListing, "MarketplaceNotApproved")
        .withArgs(mintingContractAddress, tokenId);
    });

    it("prevents buying non-existant NFT", async () => {
      await expect(buyCnctListing.buyItem(mintingContractAddress, 69, { value: EXCESSIVE_PAYMENT }))
        .to.be.revertedWithCustomError(buyCnctListing, "ItemDelistedOrNotFound")
        .withArgs(mintingContractAddress, 69);
    });
  });
});
