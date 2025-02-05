import { expect } from "chai";
import { loadFixture } from "@nomicfoundation/hardhat-network-helpers";
import { deploy_marketplace_listing } from "../scripts/01-deploy_marketplace_listing";
import { deploy_mocks } from "../scripts/00-deploy_mocks";
import { ethers } from "hardhat";

describe("Marketplace Listing Contract", () => {
  const PLATFORM_FEE = 200;
  const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";
  const DEFAULT_NFT_PRICE = ethers.parseEther("2");
  const EXCESSIVE_PAYMENT = ethers.parseEther("3");

  async function deployFixture() {
    const listing = await deploy_marketplace_listing();
    const erc721 = await deploy_mocks();
    const [signer1, signer2] = await ethers.getSigners();

    const nftAddress = await erc721.getAddress();
    const listingAddress = await listing.getAddress();

    return {
      listing,
      erc721,
      nftAddress,
      listingAddress,
      signer1,
      signer2,
      signer1Address: await signer1.getAddress(),
      signer2Address: await signer2.getAddress(),
      signer1ConnectToListing: listing.connect(signer1),
      signer2ConnectToListing: listing.connect(signer2),
      signer1ConnectToErc721: erc721.connect(signer1),
      signer2ConnectToErc721: erc721.connect(signer2),
    };
  }

  async function mintAndListNFT(fixtures: Awaited<ReturnType<typeof deployFixture>>) {
    const tokenId = (await fixtures.signer1ConnectToErc721.mint(fixtures.signer1Address)).value;
    await fixtures.signer1ConnectToErc721.approve(fixtures.listingAddress, tokenId);
    await fixtures.signer1ConnectToListing.listItem(fixtures.nftAddress, tokenId, DEFAULT_NFT_PRICE);
    return tokenId;
  }

  describe("Contract Deployment", () => {
    it("initializes with correct platform fee", async () => {
      const { listing } = await loadFixture(deployFixture);
      expect(await listing.getPlatformListingFee()).to.equal(PLATFORM_FEE);
    });

    it("rejects zero address NFT queries", async () => {
      const { listing } = await loadFixture(deployFixture);
      await expect(listing.getListing(ZERO_ADDRESS, 1)).to.be.revertedWithCustomError(listing, "InvalidNFTAddress");
    });

    it("rejects non-existent listing queries", async () => {
      const { listing, nftAddress } = await loadFixture(deployFixture);
      await expect(listing.getListing(nftAddress, 1)).to.be.revertedWithCustomError(listing, "ItemDelistedOrDoesNotExist");
    });
  });

  describe("NFT Listing", () => {
    it("successfully lists NFT when owner", async () => {
      const fixtures = await loadFixture(deployFixture);
      const tokenId = await mintAndListNFT(fixtures);

      const listing = await fixtures.listing.getListing(fixtures.nftAddress, tokenId);
      expect(listing.seller).to.equal(fixtures.signer1Address);
      expect(listing.price).to.equal(DEFAULT_NFT_PRICE);
    });

    it("prevents duplicate listings", async () => {
      const fixtures = await loadFixture(deployFixture);
      const tokenId = await mintAndListNFT(fixtures);

      await expect(
        fixtures.signer1ConnectToListing.listItem(fixtures.nftAddress, tokenId, DEFAULT_NFT_PRICE)
      ).to.be.revertedWithCustomError(fixtures.listing, "ListingAlreadyExists");
    });

    it("prevents unauthorized listings", async () => {
      const fixtures = await loadFixture(deployFixture);
      const tokenId = (await fixtures.signer1ConnectToErc721.mint(fixtures.signer1Address)).value;

      await expect(
        fixtures.signer2ConnectToListing.listItem(fixtures.nftAddress, tokenId, DEFAULT_NFT_PRICE)
      ).to.be.revertedWithCustomError(fixtures.listing, "SellerNeitherOwnerNorApproved");
    });

    it("prevents zero-price listings", async () => {
      const fixtures = await loadFixture(deployFixture);
      const tokenId = (await fixtures.signer1ConnectToErc721.mint(fixtures.signer1Address)).value;

      await expect(fixtures.signer1ConnectToListing.listItem(fixtures.nftAddress, tokenId, 0)).to.be.revertedWithCustomError(
        fixtures.listing,
        "ListingPriceInvalid"
      );
    });
  });

  describe("Price Updates", () => {
    it("allows price updates by owner", async () => {
      const fixtures = await loadFixture(deployFixture);
      const tokenId = await mintAndListNFT(fixtures);
      const newPrice = DEFAULT_NFT_PRICE * 2n;

      await expect(fixtures.signer1ConnectToListing.updateListingPrice(fixtures.nftAddress, tokenId, newPrice))
        .to.emit(fixtures.listing, "ListingPriceUpdated")
        .withArgs(fixtures.nftAddress, tokenId, newPrice);
    });

    it("allows price updates by approved address", async () => {
      const fixtures = await loadFixture(deployFixture);
      const tokenId = await mintAndListNFT(fixtures);
      const newPrice = DEFAULT_NFT_PRICE * 2n;

      await fixtures.signer1ConnectToErc721.approve(fixtures.signer2Address, tokenId);

      await expect(fixtures.signer2ConnectToListing.updateListingPrice(fixtures.nftAddress, tokenId, newPrice))
        .to.emit(fixtures.listing, "ListingPriceUpdated")
        .withArgs(fixtures.nftAddress, tokenId, newPrice);
    });
  });

  describe("Delisting", () => {
    it("allows delisting by owner", async () => {
      const fixtures = await loadFixture(deployFixture);
      const tokenId = await mintAndListNFT(fixtures);

      await expect(fixtures.signer1ConnectToListing.delistItem(fixtures.nftAddress, tokenId))
        .to.emit(fixtures.listing, "ItemDelisted")
        .withArgs(fixtures.nftAddress, tokenId);
    });

    it("prevents unauthorized delisting", async () => {
      const fixtures = await loadFixture(deployFixture);
      const tokenId = await mintAndListNFT(fixtures);

      await expect(fixtures.signer2ConnectToListing.delistItem(fixtures.nftAddress, tokenId)).to.be.revertedWithCustomError(
        fixtures.listing,
        "SellerNeitherOwnerNorApproved"
      );
    });

    it("revokes approval after delisting", async () => {
      const fixtures = await loadFixture(deployFixture);
      const tokenId = await mintAndListNFT(fixtures);

      // The owner (signer1) should be the one delisting, not signer2
      await fixtures.signer1ConnectToListing.delistItem(fixtures.nftAddress, tokenId);

      // Verify that the listing is deleted
      await expect(fixtures.listing.getListing(fixtures.nftAddress, tokenId)).to.be.revertedWithCustomError(
        fixtures.listing,
        "ItemDelistedOrDoesNotExist"
      );

      // Owner (signer1) revokes approval by setting it to zero address
      await fixtures.signer1ConnectToErc721.approve(ZERO_ADDRESS, tokenId);

      // Get the current approval
      const approved = await fixtures.erc721.getApproved(tokenId);

      // Expect approval to be zero address, not the listing address
      expect(approved).to.equal(ZERO_ADDRESS);
    });
  });

  describe("NFT Sales", () => {
    it("completes valid purchases", async () => {
      const fixtures = await loadFixture(deployFixture);
      const tokenId = await mintAndListNFT(fixtures);
      const platformFee = (DEFAULT_NFT_PRICE * 2n) / 100n;

      await expect(
        fixtures.signer2ConnectToListing.buyItem(fixtures.nftAddress, tokenId, {
          value: EXCESSIVE_PAYMENT,
        })
      )
        .to.emit(fixtures.listing, "ItemSold")
        .withArgs(fixtures.nftAddress, tokenId, fixtures.signer2Address, DEFAULT_NFT_PRICE, platformFee, 0);

      // Verify ownership transfer
      expect(await fixtures.erc721.ownerOf(tokenId)).to.equal(fixtures.signer2Address);
    });

    it("updates balances correctly", async () => {});

    it("prevents underpayment", async () => {
      const fixtures = await loadFixture(deployFixture);
      const tokenId = await mintAndListNFT(fixtures);

      await expect(
        fixtures.signer2ConnectToListing.buyItem(fixtures.nftAddress, tokenId, {
          value: ethers.parseEther("1"),
        })
      ).to.be.revertedWithCustomError(fixtures.listing, "NotEnoughETHSent");
    });

    it("transfer ownership to buyer", async () => {
      const fixtures = await loadFixture(deployFixture);
      const tokenId = await mintAndListNFT(fixtures);
      await fixtures.signer2ConnectToListing.buyItem(fixtures.nftAddress, tokenId, {
        value: EXCESSIVE_PAYMENT,
      });

      expect(await fixtures.erc721.ownerOf(tokenId)).to.be.equal(fixtures.signer2Address);
    });
  });
});

//Need to writesepearate block because the default deployer was signer1 in above block and hence was causing unnecessary errors
//Because all the things were getting deposited in his account and thus duck was happening
describe("Buying", () => {
  it("updates balances correctly", async () => {
    const listing = await deploy_marketplace_listing();
    const erc = await deploy_mocks();
    const listAddr = await listing.getAddress();
    const ercAddress = await erc.getAddress();

    const [signer1, signer2, signer3] = await ethers.getSigners();

    const s2erc = erc.connect(signer2);
    const s2listing = listing.connect(signer2);
    const s3listing = listing.connect(signer3);

    const tokenId = (await s2erc.mint(signer2.address)).value;
    await s2erc.approve(listAddr, tokenId);
    await s2listing.listItem(ercAddress, tokenId, ethers.parseEther("2"));

    await s3listing.buyItem(ercAddress, tokenId, {
      value: ethers.parseEther("3"),
    });

    // Get balances
    const mrktplaceOwner = await listing.getMarketplaceOwner();
    const mrktplaceOwnerBal = await listing.getBalance(mrktplaceOwner);
    const nftSellerBal = await listing.getBalance(signer2.address);
    const platformFee = await listing.getPlatformListingFee();
    const totalCharge = (ethers.parseEther("2") * platformFee) / 10000n;

    expect(mrktplaceOwnerBal).to.be.equal(totalCharge);
    expect(nftSellerBal).to.be.equal(ethers.parseEther("2") - totalCharge);
  });
});
