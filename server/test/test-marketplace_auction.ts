import { loadFixture, time } from "@nomicfoundation/hardhat-network-helpers";
import { expect, assert } from "chai";
import { ethers } from "hardhat";
import { MockERC721, NFT_Marketplace_Auctions } from "../typechain-types";
import { Signer, ZeroAddress } from "ethers";

describe("Marketplace Auction Contract", () => {
  const PLATFORM_FEE = 500;
  const ZERO_ADDRESS = ZeroAddress;
  const DEFAULT_NFT_PRICE = ethers.parseEther("2");
  const EXCESSIVE_PAYMENT = ethers.parseEther("3");
  const MAX_AUCTION_TIME = 15551900; //~6 months
  const MIN_BID_INCREMENT = 500; //5% in percentage basis
  const AUTOMATION_INTERVAL = 900; //15 mins
  const AUCTION_END_DATE = Math.floor(Date.now() / 1000 + 432000); //5 days
  const EXCESSIVE_AUCTION_END_TIME = Math.floor(Date.now() / 1000 + 1555200000); //6 months and some seconds

  let deployer: Signer,
    owner: Signer,
    seller: Signer,
    buyer: Signer,
    oAddress: string,
    sAddress: string,
    bAddress: string,
    dAddress: string;

  let auctionContract: NFT_Marketplace_Auctions,
    mintingContract: MockERC721,
    acAddress: string,
    mcAddress: string,
    ocMinting: MockERC721,
    ocAuction: NFT_Marketplace_Auctions,
    scAuction: NFT_Marketplace_Auctions,
    bcAuction: NFT_Marketplace_Auctions;

  async function deployFixture() {
    const MintingContractFactory = await ethers.getContractFactory("MockERC721", deployer);
    mintingContract = await MintingContractFactory.deploy();
    await mintingContract.waitForDeployment();
    mcAddress = await mintingContract.getAddress();

    const AuctionContractFactory = await ethers.getContractFactory("NFT_Marketplace_Auctions", deployer);
    auctionContract = await AuctionContractFactory.deploy(
      MAX_AUCTION_TIME,
      MIN_BID_INCREMENT,
      PLATFORM_FEE,
      AUTOMATION_INTERVAL
    );
    await auctionContract.waitForDeployment();
    acAddress = await auctionContract.getAddress();

    ocMinting = mintingContract.connect(owner);
    ocAuction = auctionContract.connect(owner);
    scAuction = auctionContract.connect(seller);
    bcAuction = auctionContract.connect(buyer);
  }

  async function mintAndAuction() {
    const tokenId = (await ocMinting.mint(oAddress)).value;
    await ocMinting.approve(acAddress, tokenId);
    await ocAuction.auctionItem(mcAddress, tokenId, AUCTION_END_DATE, DEFAULT_NFT_PRICE);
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

  describe("Contract Deployment", async () => {
    it("sets min bid increment percentage correctly", async () => {
      expect(await auctionContract.getMinBidIncrementPercentage()).to.be.equal(MIN_BID_INCREMENT);
    });

    it("sets max auction time correctly", async () => {
      expect(await auctionContract.getMaxAuctionTime()).to.be.equal(MAX_AUCTION_TIME);
    });

    it("sets platfrom charges correctly", async () => {
      expect(await auctionContract.getPlatformAuctionFee()).to.be.equal(PLATFORM_FEE);
    });

    it("sets automation interval correctly", async () => {
      expect(await auctionContract.getCurrentAutomationInterval()).to.be.equal(AUTOMATION_INTERVAL);
    });
  });

  describe("Auction Initialization", async () => {
    it("initiates auction if seller is owner", async () => {
      //Owner auctions NFT
      const tokenId = (await ocMinting.mint(oAddress)).value;
      await ocMinting.approve(acAddress, tokenId);

      await expect(ocAuction.auctionItem(mcAddress, tokenId, AUCTION_END_DATE, DEFAULT_NFT_PRICE))
        .to.emit(ocAuction, "AuctionStarted")
        .withArgs(mcAddress, tokenId, oAddress, DEFAULT_NFT_PRICE, AUCTION_END_DATE);
    });

    it("initiates auction if seller is owner", async () => {
      //Owner auctions NFT
      const tokenId = (await ocMinting.mint(oAddress)).value;
      await ocMinting.setApprovalForAll(sAddress, true);
      await ocMinting.approve(acAddress, tokenId);

      await expect(scAuction.auctionItem(mcAddress, tokenId, AUCTION_END_DATE, DEFAULT_NFT_PRICE))
        .to.emit(scAuction, "AuctionStarted")
        .withArgs(mcAddress, tokenId, sAddress, DEFAULT_NFT_PRICE, AUCTION_END_DATE);
    });

    it("reverts if marketplace is not approved", async () => {
      const tokenId = (await ocMinting.mint(oAddress)).value;

      await expect(ocAuction.auctionItem(mcAddress, tokenId, AUCTION_END_DATE, DEFAULT_NFT_PRICE))
        .to.revertedWithCustomError(ocAuction, "MarketplaceNotApproved")
        .withArgs(mcAddress, tokenId);
    });

    it("reverts if price is invalid", async () => {
      const tokenId = (await ocMinting.mint(oAddress)).value;
      await ocMinting.approve(acAddress, tokenId);

      await expect(ocAuction.auctionItem(mcAddress, tokenId, AUCTION_END_DATE, 0))
        .to.revertedWithCustomError(ocAuction, "PriceShouldBeGreaterThanZeroAndSmallerThanMaxETHSupply")
        .withArgs();
    });

    it("reverts if unauthorized personel", async () => {
      const tokenId = (await ocMinting.mint(oAddress)).value;
      await ocMinting.approve(acAddress, tokenId);

      await expect(scAuction.auctionItem(mcAddress, tokenId, AUCTION_END_DATE, DEFAULT_NFT_PRICE))
        .to.revertedWithCustomError(scAuction, "SellerNeitherOwnerNorApproved")
        .withArgs(mcAddress, tokenId, sAddress);
    });

    it("reverts if end time is too long", async () => {
      const tokenId = (await ocMinting.mint(oAddress)).value;
      await ocMinting.approve(acAddress, tokenId);

      await expect(
        ocAuction.auctionItem(mcAddress, tokenId, EXCESSIVE_AUCTION_END_TIME, DEFAULT_NFT_PRICE)
      ).to.revertedWithCustomError(ocAuction, "InvalidAuctionTime");
    });

    it("reverts if auction already exists", async () => {
      const tokenId = (await ocMinting.mint(oAddress)).value;
      await ocMinting.approve(acAddress, tokenId);

      await ocAuction.auctionItem(mcAddress, tokenId, AUCTION_END_DATE, DEFAULT_NFT_PRICE);

      await expect(ocAuction.auctionItem(mcAddress, tokenId, AUCTION_END_DATE, DEFAULT_NFT_PRICE))
        .to.revertedWithCustomError(ocAuction, "AuctionAlreadyExists")
        .withArgs(mcAddress, tokenId, oAddress);
    });
  });

  describe("Working of Bidding", async () => {
    it("bids are correctly recorded", async () => {
      const tokenId = await mintAndAuction();

      await expect(bcAuction.bid(mcAddress, tokenId, { value: ethers.parseEther("3") }))
        .to.emit(bcAuction, "NewBidMade")
        .withArgs(mcAddress, tokenId, bAddress, ethers.parseEther("3"));
    });

    it("bid gets rejected if auction does not exists", async () => {
      await expect(bcAuction.bid(mcAddress, 0, { value: ethers.parseEther("3") }))
        .to.be.revertedWithCustomError(bcAuction, "AuctionEndedOrNotFound")
        .withArgs(mcAddress, 0);
    });

    it("rejects bid if bidding amount is less than previous highest", async () => {
      const tokenId = await mintAndAuction();

      await expect(await bcAuction.bid(mcAddress, tokenId, { value: ethers.parseEther("3") }))
        .to.emit(bcAuction, "NewBidMade")
        .withArgs(mcAddress, tokenId, bAddress, ethers.parseEther("3"));

      const minBidRequired = await bcAuction.getMinimumBidAmount(mcAddress, tokenId);
      expect(minBidRequired).to.be.equal((ethers.parseEther("3") * 5n) / 100n + ethers.parseEther("3"));

      await expect(bcAuction.bid(mcAddress, tokenId, { value: ethers.parseEther("2") }))
        .to.be.revertedWithCustomError(bcAuction, "BiddingAmountTooLow")
        .withArgs(mcAddress, tokenId, bAddress, minBidRequired, ethers.parseEther("2"));
    });
  });

  describe("Auction Cancelation", async () => {
    it("allows seller to cancel auction if no bids have been made", async () => {
      const tokenId = await mintAndAuction();

      await expect(ocAuction.cancelAuction(mcAddress, tokenId))
        .to.emit(ocAuction, "AuctionCanceled")
        .withArgs(mcAddress, tokenId);
    });

    it("reverts if auction DNE", async () => {
      await expect(scAuction.cancelAuction(mcAddress, 0))
        .to.be.revertedWithCustomError(scAuction, "AuctionEndedOrNotFound")
        .withArgs(mcAddress, 0);
    });

    it("reverts if auction has a bidder", async () => {
      const tokenId = await mintAndAuction();

      await scAuction.bid(mcAddress, tokenId, { value: ethers.parseEther("300") });

      await expect(ocAuction.cancelAuction(mcAddress, 0))
        .to.be.revertedWithCustomError(scAuction, "CannotCancelWithBids")
        .withArgs(mcAddress, 0);
    });
  });

  describe("Periodic Cleanup", async () => {
    const LESS_TIME = Math.floor(Date.now() / 1000) + 60 * 60 * 2; //2 Hours
    it("upkeep functions correctly w.r.t time", async () => {
      const tokenId = (await ocMinting.mint(oAddress)).value;
      await ocMinting.approve(acAddress, tokenId);
      await ocAuction.auctionItem(mcAddress, tokenId, LESS_TIME, DEFAULT_NFT_PRICE);

      //Check upKepp returns false
      const { upkeepNeeded } = await auctionContract.checkUpkeep.staticCall("0x");
      expect(upkeepNeeded).to.equal(false);

      await time.increase(60 * 60 * 2 + 10);

      //Check upkeepReturns true
      const { upkeepNeeded: newUpkeep } = await auctionContract.checkUpkeep("0x");
      expect(newUpkeep).to.equal(true);
    });

    it("triggers perform upkeep and returns AuctionEnded if there were no Bids", async () => {
      const tokenId = (await ocMinting.mint(oAddress)).value;
      await ocMinting.approve(acAddress, tokenId);
      await ocAuction.auctionItem(mcAddress, tokenId, LESS_TIME, DEFAULT_NFT_PRICE);

      await time.increase(60 * 60 * 2 + 10);

      await expect(auctionContract.performUpkeep("0x"))
        .to.emit(auctionContract, "AuctionEnded")
        .withArgs(mcAddress, tokenId, oAddress, DEFAULT_NFT_PRICE);
    });

    it("triggers perform upkeep and returns NFTAuctioned if there were Bids", async () => {
      const tokenId = (await ocMinting.mint(oAddress)).value;
      await ocMinting.approve(acAddress, tokenId);
      await ocAuction.auctionItem(mcAddress, tokenId, LESS_TIME, DEFAULT_NFT_PRICE);
      await bcAuction.bid(mcAddress, tokenId, { value: EXCESSIVE_PAYMENT });

      await time.increase(60 * 60 * 2 + 10);

      const platformFee = (EXCESSIVE_PAYMENT * 5n) / 100n;
      await expect(auctionContract.performUpkeep("0x"))
        .to.emit(auctionContract, "NFTAuctioned")
        .withArgs(mcAddress, tokenId, oAddress, oAddress, bAddress, EXCESSIVE_PAYMENT, 0, platformFee);

      //Verify ownership transfer
      const newOwner = await ocMinting.ownerOf(tokenId);
      expect(newOwner).to.be.equal(bAddress);
    });

    it("refunds the buyer if marketplace approval was removed and emits appropriate event", async () => {
      const tokenId = (await ocMinting.mint(oAddress)).value;
      await ocMinting.approve(acAddress, tokenId);
      await ocAuction.auctionItem(mcAddress, tokenId, LESS_TIME, DEFAULT_NFT_PRICE);
      await bcAuction.bid(mcAddress, tokenId, { value: EXCESSIVE_PAYMENT });
      await ocMinting.approve(ZeroAddress, tokenId);

      await time.increase(60 * 60 * 2 + 10);

      await expect(auctionContract.performUpkeep("0x"))
        .to.emit(auctionContract, "MarketplaceNotApprovedAuctionSettlementFailed")
        .withArgs(mcAddress, tokenId, oAddress, bAddress);

      const refundedAmount = await auctionContract.getBalance(bAddress);
      expect(refundedAmount).to.equal(EXCESSIVE_PAYMENT);
    });
  });
});
