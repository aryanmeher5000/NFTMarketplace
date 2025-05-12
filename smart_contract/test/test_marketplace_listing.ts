import { loadFixture } from "@nomicfoundation/hardhat-network-helpers";
import { assert, expect } from "chai";
import { ethers } from "hardhat";
import { Signer, ZeroAddress } from "ethers";
import { Erc721_Mock, Marketplace_Listing } from "../typechain-types";

describe("Marketplace Listing Contract", () => {
  const PLATFORM_FEE = 20;
  const ZERO_ADDRESS = ZeroAddress;
  const DEFAULT_NFT_PRICE = ethers.parseEther("2");
  const EXCESSIVE_PAYMENT = ethers.parseEther("3");
  const UNDER_PAYMENT = ethers.parseEther("1");
  const MIN_CONTRACT_BALANCE = 1e6;

  let deployer: Signer, owner: Signer, seller: Signer, buyer: Signer;

  let ownerCnctMinting: Erc721_Mock,
    ownerCnctListing: Marketplace_Listing,
    sellerCnctListing: Marketplace_Listing,
    buyerCnctListing: Marketplace_Listing,
    deployerCnctListing: Marketplace_Listing;

  let listing: Marketplace_Listing, minting: Erc721_Mock;

  let listingAddress: string,
    ownerAddress: string,
    sellerAddress: string,
    buyerAddress: string,
    nftAddress: string,
    tokenId: bigint;

  // Deploy Contracts and return instances
  async function deployContracts() {
    const MintingContractFactory = await ethers.getContractFactory("Erc721_Mock", deployer);
    const ListingContractFactory = await ethers.getContractFactory("Marketplace_Listing", deployer);

    const minting = await MintingContractFactory.deploy();
    await minting.waitForDeployment();

    const listing = await ListingContractFactory.deploy(PLATFORM_FEE, MIN_CONTRACT_BALANCE);
    await listing.waitForDeployment();

    const nftAddress = await minting.getAddress();
    const listingAddress = await listing.getAddress();

    return { minting, listing, listingAddress, nftAddress };
  }

  // Mint an NFT and extract tokenId
  async function mintItem(minting: Erc721_Mock) {
    const sellersAddress = await owner.getAddress();
    const tx = await minting.mint(sellersAddress);
    const receipt = await tx.wait();

    if (!receipt?.logs || !receipt?.logs.length) return -1;

    const eventObj = minting.interface.parseLog({ topics: receipt.logs[1].topics, data: receipt.logs[1].data });
    const tokenId = eventObj?.args[1];

    return tokenId;
  }

  async function listItemInMarketplace() {
    const tx1 = await ownerCnctMinting.approve(listingAddress, tokenId);
    await tx1.wait();

    const tx2 = await ownerCnctListing.listItem(nftAddress, tokenId, DEFAULT_NFT_PRICE);
    await tx2.wait();
  }

  async function mintNdeploy() {
    ({ minting, listing, listingAddress, nftAddress } = await deployContracts());

    tokenId = await mintItem(minting);

    ownerCnctMinting = minting.connect(owner);
    ownerCnctListing = listing.connect(owner);
    sellerCnctListing = listing.connect(seller);
    buyerCnctListing = listing.connect(buyer);
    deployerCnctListing = listing.connect(deployer);

    sellerAddress = await seller.getAddress();
    buyerAddress = await buyer.getAddress();
    ownerAddress = await owner.getAddress();
  }

  beforeEach(async () => {
    [deployer, owner, seller, buyer] = await ethers.getSigners();
    await loadFixture(mintNdeploy);
  });

  describe("Contract Deployment", () => {
    it("Deploys with correct platform fee", async () => {
      const platformFeePercentage = await listing.getPlatformFeePercentage();

      expect(platformFeePercentage).to.be.equals(PLATFORM_FEE);
    });

    it("Returns correct owner", async () => {
      const owner = await listing.getMarketplaceOwner();
      const ownerAddr = await deployer.getAddress();

      expect(owner).to.be.equals(ownerAddr);
    });
  });

  describe("Item Listing", () => {
    it("lists item correctly if approval provided and seller is owner", async () => {
      await ownerCnctMinting.approve(listingAddress, tokenId);
      await expect(ownerCnctListing.listItem(nftAddress, tokenId, DEFAULT_NFT_PRICE))
        .to.emit(ownerCnctListing, "ItemListed")
        .withArgs(nftAddress, tokenId, ownerAddress, DEFAULT_NFT_PRICE);
    });

    it("lists item correctly if approval provided and seller is approved", async () => {
      await ownerCnctMinting.setApprovalForAll(sellerAddress, true);
      await ownerCnctMinting.approve(listingAddress, tokenId);

      await expect(sellerCnctListing.listItem(nftAddress, tokenId, DEFAULT_NFT_PRICE))
        .to.emit(sellerCnctListing, "ItemListed")
        .withArgs(nftAddress, tokenId, sellerAddress, DEFAULT_NFT_PRICE);
    });

    it("reverts if approval to marketplace not provided", async () => {
      await expect(ownerCnctListing.listItem(nftAddress, tokenId, DEFAULT_NFT_PRICE))
        .to.revertedWithCustomError(ownerCnctListing, "MarketplaceNotApproved")
        .withArgs(nftAddress, tokenId);
    });

    it("reverts if invalid nft_address is provided", async () => {
      await ownerCnctMinting.approve(listingAddress, tokenId);

      await expect(ownerCnctListing.listItem(ZERO_ADDRESS, tokenId, DEFAULT_NFT_PRICE))
        .to.revertedWithCustomError(ownerCnctListing, "InvalidItem")
        .withArgs(ZERO_ADDRESS, tokenId);

      await expect(ownerCnctListing.listItem(sellerAddress, tokenId, DEFAULT_NFT_PRICE)).to.reverted;
    });

    it("reverts if invalid tokenId is provided", async () => {
      await expect(ownerCnctListing.listItem(nftAddress, tokenId + 1n, DEFAULT_NFT_PRICE)).to.reverted;
    });

    it("revert on trying to make duplicate listing", async () => {
      await ownerCnctMinting.approve(listingAddress, tokenId);
      await ownerCnctListing.listItem(nftAddress, tokenId, DEFAULT_NFT_PRICE);

      await expect(ownerCnctListing.listItem(nftAddress, tokenId, DEFAULT_NFT_PRICE))
        .to.be.revertedWithCustomError(ownerCnctListing, "ItemAlreadyExists")
        .withArgs(nftAddress, tokenId);
    });

    it("reverts on providing invalid listing price", async () => {
      await ownerCnctMinting.approve(listingAddress, tokenId);
      await expect(ownerCnctListing.listItem(nftAddress, tokenId, 0))
        .to.revertedWithCustomError(ownerCnctListing, "InvalidListingPrice")
        .withArgs(nftAddress, tokenId, 0);
    });
  });

  describe("Item Delisting", () => {
    it("items get correctly delisted", async () => {
      await listItemInMarketplace();

      await expect(ownerCnctListing.delistItem(nftAddress, tokenId))
        .to.emit(ownerCnctListing, "ItemDelisted")
        .withArgs(nftAddress, tokenId, ownerAddress);

      const item = await ownerCnctListing.getItemInfo(nftAddress, tokenId);
      assert.equal(item.nftAddress, ZERO_ADDRESS);
    });

    it("reverts if item does not exist", async () => {
      await expect(ownerCnctListing.delistItem(nftAddress, tokenId))
        .to.revertedWithCustomError(ownerCnctListing, "ItemNotFound")
        .withArgs(nftAddress, tokenId);
    });

    it("reverts if requester not seller", async () => {
      await listItemInMarketplace();

      await expect(sellerCnctListing.delistItem(nftAddress, tokenId))
        .to.revertedWithCustomError(sellerCnctListing, "OnlyListerCanDelistItem")
        .withArgs(nftAddress, tokenId);
    });
  });

  describe("Item Price Updation", () => {
    it("updates items price correctly if seller", async () => {
      await listItemInMarketplace();

      await expect(ownerCnctListing.updateItemPrice(nftAddress, tokenId, EXCESSIVE_PAYMENT))
        .to.emit(ownerCnctListing, "ItemPriceUpdated")
        .withArgs(nftAddress, tokenId, DEFAULT_NFT_PRICE, EXCESSIVE_PAYMENT);
    });

    it("reverts if the requester is not the seller", async () => {
      await listItemInMarketplace();

      await expect(sellerCnctListing.updateItemPrice(nftAddress, tokenId, EXCESSIVE_PAYMENT))
        .to.revertedWithCustomError(sellerCnctListing, "OnlySellerCanUpdateItemPrice")
        .withArgs(nftAddress, tokenId);
    });

    it("reverts if new price is not valid", async () => {
      await listItemInMarketplace();

      await expect(ownerCnctListing.updateItemPrice(nftAddress, tokenId, 0))
        .revertedWithCustomError(ownerCnctListing, "InvalidUpdatedPrice")
        .withArgs(nftAddress, tokenId, 0);
    });

    //Do the testing for price updation if item is inactive
  });

  describe("Buying Item", () => {
    it("item buying, ownership transfer, seller reimbursement and refund work correctly", async () => {
      await listItemInMarketplace();

      // Balance before
      const oldBalanceBuyer = await ethers.provider.getBalance(buyerAddress);
      const oldBalanceSeller = await ethers.provider.getBalance(ownerAddress);

      // Execute and capture tx
      const tx = await buyerCnctListing.buyItem(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT });
      const receipt = await tx.wait();

      // Gas calculation
      const gasUsed = receipt!.gasUsed;
      const gasPrice = receipt!.gasPrice;
      const gasCost = gasUsed * gasPrice;

      // Emit check
      await expect(Promise.resolve(receipt))
        .to.emit(buyerCnctListing, "ItemSold")
        .withArgs(nftAddress, tokenId, DEFAULT_NFT_PRICE, ownerAddress, buyerAddress);

      // Balance after
      const newBalanceBuyer = await ethers.provider.getBalance(buyerAddress);
      const newBalanceSeller = await ethers.provider.getBalance(ownerAddress);

      // Assert buyer's balance decreased by (price + gas)
      const expectedBuyerBalance = oldBalanceBuyer - DEFAULT_NFT_PRICE - gasCost;
      assert(newBalanceBuyer <= expectedBuyerBalance, "Buyer's balance did not decrease correctly");

      // Assert seller received price minus marketplace fee (2%)
      const expectedSellerGain = DEFAULT_NFT_PRICE - (DEFAULT_NFT_PRICE * 20n) / 1000n;
      const actualSellerGain = newBalanceSeller - oldBalanceSeller;
      assert.equal(actualSellerGain, expectedSellerGain, "Seller's balance incorrect");

      // Ownership check
      const newOwner = await ownerCnctMinting.ownerOf(tokenId);
      assert.equal(newOwner, buyerAddress);

      // Listing removal check
      const item = await buyerCnctListing.getItemInfo(nftAddress, tokenId);
      assert.equal(item[0], ZERO_ADDRESS);
    });

    it("reverts if enough eth not provided", async () => {
      await listItemInMarketplace();

      await expect(buyerCnctListing.buyItem(nftAddress, tokenId, { value: UNDER_PAYMENT }))
        .revertedWithCustomError(buyerCnctListing, "NotEnoughETHSent")
        .withArgs(nftAddress, tokenId, DEFAULT_NFT_PRICE, UNDER_PAYMENT);
    });

    it("reverts if item does not exists", async () => {
      await expect(buyerCnctListing.buyItem(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT }))
        .revertedWithCustomError(buyerCnctListing, "ItemNotFound")
        .withArgs(nftAddress, tokenId);
    });

    it("deactivates listing if the marketplace approval is removed", async () => {
      await listItemInMarketplace();
      await ownerCnctMinting.approve(ZERO_ADDRESS, tokenId);

      await expect(buyerCnctListing.buyItem(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT }))
        .to.emit(buyerCnctListing, "ItemCurrentlyUnavailable")
        .withArgs(nftAddress, tokenId, buyerAddress)
        .to.emit(buyerCnctListing, "MarketplaceApprovalRemoved")
        .withArgs(nftAddress, tokenId);

      const item = await buyerCnctListing.getItemInfo(nftAddress, tokenId);
      assert.equal(item[4], false);
    });
  });

  describe("Relisting Item", () => {
    it("relists item correctly only by seller", async () => {
      await listItemInMarketplace();
      await ownerCnctMinting.approve(ZERO_ADDRESS, tokenId);
      await buyerCnctListing.buyItem(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT });

      const beforeItem = await buyerCnctListing.getItemInfo(nftAddress, tokenId);
      assert.equal(beforeItem[4], false);

      await ownerCnctMinting.approve(listingAddress, tokenId);

      await expect(ownerCnctListing.relistItem(nftAddress, tokenId))
        .to.emit(ownerCnctListing, "ItemRelisted")
        .withArgs(nftAddress, tokenId, ownerAddress);

      const afterItem = await buyerCnctListing.getItemInfo(nftAddress, tokenId);
      assert.equal(afterItem[4], true);
    });

    it("reverts if requester not seller", async () => {
      await listItemInMarketplace();
      await ownerCnctMinting.approve(ZERO_ADDRESS, tokenId);
      await buyerCnctListing.buyItem(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT });

      await expect(sellerCnctListing.relistItem(nftAddress, tokenId))
        .revertedWithCustomError(sellerCnctListing, "OnlySellerCanRelistThisItem")
        .withArgs(nftAddress, tokenId);
    });

    it("does not allow relisting of already active item", async () => {
      await listItemInMarketplace();

      await expect(ownerCnctListing.relistItem(nftAddress, tokenId))
        .revertedWithCustomError(ownerCnctListing, "ItemAlreadyActive")
        .withArgs(nftAddress, tokenId);
    });

    it("reverts if approval was not provided", async () => {
      await listItemInMarketplace();
      await ownerCnctMinting.approve(ZERO_ADDRESS, tokenId);
      await buyerCnctListing.buyItem(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT });

      await expect(ownerCnctListing.relistItem(nftAddress, tokenId))
        .revertedWithCustomError(ownerCnctListing, "MarketplaceNotApproved")
        .withArgs(nftAddress, tokenId);
    });
  });

  describe("Updates Platform Fee", () => {
    it("updates platform listing fee correctly", async () => {
      await expect(deployerCnctListing.updateListingFee(30n))
        .to.emit(deployerCnctListing, "PlatformListingFeeUpdated")
        .withArgs(30n);

      const newfee = await sellerCnctListing.getPlatformFeePercentage();
      assert.equal(newfee, 30n);
    });

    it("allows only owner to update", async () => {
      await expect(sellerCnctListing.updateListingFee(300n)).to.be.reverted;
    });

    it("allows only valid platform fee", async () => {
      await expect(deployerCnctListing.updateListingFee(1n))
        .revertedWithCustomError(deployerCnctListing, "InvalidPlatformFee")
        .withArgs(5n, 100n, 1n);

      await expect(deployerCnctListing.updateListingFee(1001n))
        .revertedWithCustomError(deployerCnctListing, "InvalidPlatformFee")
        .withArgs(5n, 100n, 1001n);
    });
  });

  describe("Update Listing Price", () => {
    it("reverts if item does not exists", async () => {
      await expect(ownerCnctListing.updateItemPrice(nftAddress, tokenId, EXCESSIVE_PAYMENT))
        .revertedWithCustomError(ownerCnctListing, "ItemNotFound")
        .withArgs(nftAddress, tokenId);
    });

    it("reverts if its not seller", async () => {
      await listItemInMarketplace();

      await expect(sellerCnctListing.updateItemPrice(nftAddress, tokenId, EXCESSIVE_PAYMENT))
        .revertedWithCustomError(sellerCnctListing, "OnlySellerCanUpdateItemPrice")
        .withArgs(nftAddress, tokenId);
    });

    it("reverts if new price is invalid", async () => {
      await listItemInMarketplace();

      await expect(ownerCnctListing.updateItemPrice(nftAddress, tokenId, 0n))
        .revertedWithCustomError(ownerCnctListing, "InvalidUpdatedPrice")
        .withArgs(nftAddress, tokenId, 0n);
    });

    it("reverts if the listing is not active", async () => {
      await listItemInMarketplace();

      await ownerCnctMinting.approve(ZERO_ADDRESS, tokenId);
      await buyerCnctListing.buyItem(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT });

      await expect(ownerCnctListing.updateItemPrice(nftAddress, tokenId, EXCESSIVE_PAYMENT))
        .to.be.revertedWithCustomError(ownerCnctListing, "RelistItemBeforeUpdatingPrice")
        .withArgs(nftAddress, tokenId);
    });

    it("updates price correctly", async () => {
      await listItemInMarketplace();

      await expect(ownerCnctListing.updateItemPrice(nftAddress, tokenId, EXCESSIVE_PAYMENT))
        .to.emit(ownerCnctListing, "ItemPriceUpdated")
        .withArgs(nftAddress, tokenId, DEFAULT_NFT_PRICE, EXCESSIVE_PAYMENT);
    });
  });

  // describe("Withdraw Money From Contract", async () => {
  //   it("allows only owner to withdraw money", async () => {
  //     await expect(deployerCnctListing.withdrawMoney()).to.emit(deployerCnctListing, "W");
  //   });
  // });
});
