import { loadFixture, time } from "@nomicfoundation/hardhat-network-helpers";
import { assert, expect } from "chai";
import { Signer, ZeroAddress } from "ethers";
import { ethers } from "hardhat";
import { Erc721_Mock, Marketplace_Auction } from "../typechain-types";

describe("Marketplace Auction Contract", () => {
  const PLATFORM_FEE = 20;
  const AUCTION_END_TIME = Math.floor(Date.now() / 1000) + 172800; //2 Days from now
  const MIN_BID_INCREMENT_PERCENTAGE = 5; //0.5%
  const MIN_AUCTION_INTERVAL = 7200;
  const MAX_AUCTION_INTERVAL = 15811200;
  const INVALID_MIN_AUCTION_INTERVAL = Math.floor(Date.now() / 1000) + 3600;
  const INVALID_MAX_AUCTION_INTERVAL = Math.floor(Date.now() / 1000) + 18423360;
  const AUTOMATION_INTERVAL = 600; //10 Mins
  const INVALID_AUTOMATION_INTERVAL = 172800; //2 Days
  const ZERO_ADDRESS = ZeroAddress;
  const DEFAULT_NFT_PRICE = ethers.parseEther("2");
  const EXCESSIVE_PAYMENT = ethers.parseEther("3");
  const UNDER_PAYMENT = ethers.parseEther("1");
  const AUCTION_END_TIME_IN_PAST = 0;
  const MIN_CONTRACT_BALANCE = 1e7;

  let deployer: Signer, owner: Signer, seller: Signer, buyer: Signer;

  let minting: Erc721_Mock, auction: Marketplace_Auction;

  let auctionAddress: string,
    deployerAddress: string,
    ownerAddress: string,
    sellerAddress: string,
    buyerAddress: string,
    nftAddress: string,
    tokenId: bigint;

  let ownerCnctAuction: Marketplace_Auction,
    ownerCnctMinting: Erc721_Mock,
    buyerCnctAuction: Marketplace_Auction,
    sellerCnctAuction: Marketplace_Auction;

  async function deployContracts() {
    const MintingContractFactory = await ethers.getContractFactory("Erc721_Mock", deployer);
    const AuctionContractFactory = await ethers.getContractFactory("Marketplace_Auction", deployer);

    const minting = await MintingContractFactory.deploy();
    await minting.waitForDeployment();

    const auction = await AuctionContractFactory.deploy(
      PLATFORM_FEE,
      MIN_BID_INCREMENT_PERCENTAGE,
      MIN_AUCTION_INTERVAL,
      MAX_AUCTION_INTERVAL,
      AUTOMATION_INTERVAL,
      MIN_CONTRACT_BALANCE
    );
    await auction.waitForDeployment();

    const nftAddress = await minting.getAddress();
    const auctionAddress = await auction.getAddress();

    return { minting, auction, auctionAddress, nftAddress };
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

  async function auctionItemOnMarketplace() {
    const tx1 = await ownerCnctMinting.approve(auctionAddress, tokenId);
    await tx1.wait();

    const tx2 = await ownerCnctAuction.auctionItem(nftAddress, tokenId, DEFAULT_NFT_PRICE, AUCTION_END_TIME);
    await tx2.wait();
  }

  async function mintNdeploy() {
    ({ minting, auction, auctionAddress, nftAddress } = await deployContracts());
    tokenId = await mintItem(minting);

    ownerCnctMinting = minting.connect(owner);
    ownerCnctAuction = auction.connect(owner);
    sellerCnctAuction = auction.connect(seller);
    buyerCnctAuction = auction.connect(buyer);

    sellerAddress = await seller.getAddress();
    buyerAddress = await buyer.getAddress();
    ownerAddress = await owner.getAddress();
    deployerAddress = await deployer.getAddress();
  }

  beforeEach(async () => {
    [deployer, owner, seller, buyer] = await ethers.getSigners();

    await loadFixture(mintNdeploy);
  });

  describe("Auction Item", () => {
    it("lists item for auction correctly", async () => {
      await ownerCnctMinting.approve(auctionAddress, tokenId);
      await expect(ownerCnctAuction.auctionItem(nftAddress, tokenId, DEFAULT_NFT_PRICE, AUCTION_END_TIME))
        .to.emit(ownerCnctAuction, "AuctionStarted")
        .withArgs(nftAddress, tokenId, DEFAULT_NFT_PRICE, ownerAddress, AUCTION_END_TIME);
    });

    it("reverts if invalid nftAddress", async () => {
      await ownerCnctMinting.approve(auctionAddress, tokenId);
      await expect(ownerCnctAuction.auctionItem(ZERO_ADDRESS, tokenId, DEFAULT_NFT_PRICE, AUCTION_END_TIME))
        .to.revertedWithCustomError(ownerCnctAuction, "InvalidItem")
        .withArgs(ZERO_ADDRESS, tokenId);
    });

    it("reverts if approval not provided", async () => {
      await expect(ownerCnctAuction.auctionItem(nftAddress, tokenId, DEFAULT_NFT_PRICE, AUCTION_END_TIME))
        .to.revertedWithCustomError(ownerCnctAuction, "MarketplaceNotApproved")
        .withArgs(nftAddress, tokenId);
    });

    it("reverts if invalid price", async () => {
      await ownerCnctMinting.approve(auctionAddress, tokenId);
      await expect(ownerCnctAuction.auctionItem(nftAddress, tokenId, 0, AUCTION_END_TIME))
        .to.revertedWithCustomError(ownerCnctAuction, "InvalidStartingPrice")
        .withArgs(nftAddress, tokenId);
    });

    it("reverts if auction endtime in past", async () => {
      await ownerCnctMinting.approve(auctionAddress, tokenId);
      await expect(ownerCnctAuction.auctionItem(nftAddress, tokenId, DEFAULT_NFT_PRICE, AUCTION_END_TIME_IN_PAST))
        .to.revertedWithCustomError(ownerCnctAuction, "AuctionEndTimeInPast")
        .withArgs(0);
    });

    it("reverts if auction interval less than min auction interval or greater than max auction interval", async () => {
      await ownerCnctMinting.approve(auctionAddress, tokenId);

      await expect(ownerCnctAuction.auctionItem(nftAddress, tokenId, DEFAULT_NFT_PRICE, INVALID_MIN_AUCTION_INTERVAL))
        .to.revertedWithCustomError(ownerCnctAuction, "EndTimeLessThanMinAuctionInterval")
        .withArgs(MIN_AUCTION_INTERVAL, INVALID_MIN_AUCTION_INTERVAL);

      await expect(ownerCnctAuction.auctionItem(nftAddress, tokenId, DEFAULT_NFT_PRICE, INVALID_MAX_AUCTION_INTERVAL))
        .to.revertedWithCustomError(ownerCnctAuction, "EndTimeMoreThanMaxAuctionInterval")
        .withArgs(MAX_AUCTION_INTERVAL, INVALID_MAX_AUCTION_INTERVAL);
    });

    it("reverts if the auction already exists", async () => {
      await ownerCnctMinting.approve(auctionAddress, tokenId);

      await ownerCnctAuction.auctionItem(nftAddress, tokenId, DEFAULT_NFT_PRICE, AUCTION_END_TIME);

      await expect(ownerCnctAuction.auctionItem(nftAddress, tokenId, DEFAULT_NFT_PRICE, AUCTION_END_TIME))
        .to.revertedWithCustomError(ownerCnctAuction, "ItemAlreadyExists")
        .withArgs(nftAddress, tokenId);
    });
  });

  describe("Auction Cancellation", () => {
    it("cancels auction correctly", async () => {
      await auctionItemOnMarketplace();

      await expect(ownerCnctAuction.cancelAuction(nftAddress, tokenId))
        .to.emit(ownerCnctAuction, "AuctionCanceled")
        .withArgs(nftAddress, tokenId, ownerAddress);
    });

    it("revert if not owner", async () => {
      await auctionItemOnMarketplace();

      await expect(sellerCnctAuction.cancelAuction(nftAddress, tokenId))
        .to.be.revertedWithCustomError(sellerCnctAuction, "OnlySellerCanCancelAuction")
        .withArgs(nftAddress, tokenId);
    });

    it("reverts if item does not exist", async () => {
      await expect(sellerCnctAuction.cancelAuction(nftAddress, tokenId))
        .to.be.revertedWithCustomError(sellerCnctAuction, "ItemNotFound")
        .withArgs(nftAddress, tokenId);
    });

    it("reverts if auction has bids", async () => {
      await auctionItemOnMarketplace();

      await buyerCnctAuction.makeBid(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT });

      await expect(ownerCnctAuction.cancelAuction(nftAddress, tokenId))
        .to.be.revertedWithCustomError(ownerCnctAuction, "BidMadeAuctionCannotBeCanceled")
        .withArgs(nftAddress, tokenId, buyerAddress, EXCESSIVE_PAYMENT);
    });

    it("reverts if auction has ended", async () => {
      await auctionItemOnMarketplace();

      time.increaseTo(Date.now() + MAX_AUCTION_INTERVAL);

      await expect(ownerCnctAuction.cancelAuction(nftAddress, tokenId))
        .to.be.revertedWithCustomError(ownerCnctAuction, "AuctionHasEnded")
        .withArgs(nftAddress, tokenId);
    });
  });

  describe("Make A Bid", () => {
    it("makes a bid correctly", async () => {
      await auctionItemOnMarketplace();

      await expect(buyerCnctAuction.makeBid(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT }))
        .to.emit(buyerCnctAuction, "NewBidMade")
        .withArgs(nftAddress, tokenId, buyerAddress, EXCESSIVE_PAYMENT);
    });

    it("reverts if item does not exists", async () => {
      await expect(buyerCnctAuction.makeBid(nftAddress, tokenId))
        .to.be.revertedWithCustomError(buyerCnctAuction, "ItemNotFound")
        .withArgs(nftAddress, tokenId);
    });

    it("reverts if auction has ended already", async () => {
      await auctionItemOnMarketplace();

      time.increaseTo(Date.now() + MAX_AUCTION_INTERVAL);

      await expect(buyerCnctAuction.makeBid(nftAddress, tokenId))
        .to.revertedWithCustomError(buyerCnctAuction, "AuctionHasEnded")
        .withArgs(nftAddress, tokenId);
    });

    it("reverts if min bid amount not met", async () => {
      await auctionItemOnMarketplace();

      await expect(buyerCnctAuction.makeBid(nftAddress, tokenId, { value: 0n }))
        .to.be.revertedWithCustomError(buyerCnctAuction, "BiddingAmountTooLow")
        .withArgs(DEFAULT_NFT_PRICE, 0n);

      await buyerCnctAuction.makeBid(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT });

      await expect(buyerCnctAuction.makeBid(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT }))
        .to.be.revertedWithCustomError(buyerCnctAuction, "BiddingAmountTooLow")
        .withArgs(
          EXCESSIVE_PAYMENT + (BigInt(EXCESSIVE_PAYMENT) * BigInt(MIN_BID_INCREMENT_PERCENTAGE)) / 1000n,
          EXCESSIVE_PAYMENT
        );
    });

    it("refunds eth correctly to previous highest bidder", async () => {
      await auctionItemOnMarketplace();
      const prevBal = await ethers.provider.getBalance(sellerAddress);

      const tx = await sellerCnctAuction.makeBid(nftAddress, tokenId, { value: DEFAULT_NFT_PRICE });
      const receipt = await tx.wait();

      const gasFee = receipt!.gasUsed * receipt!.gasPrice;

      await buyerCnctAuction.makeBid(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT });

      const afterBal = await ethers.provider.getBalance(sellerAddress);

      assert.equal(prevBal - gasFee, afterBal);
    });
  });

  describe("Immediate Auction Settelment", () => {
    it("settles auction immediately if bids were made", async () => {
      await auctionItemOnMarketplace();

      await buyerCnctAuction.makeBid(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT });

      await expect(ownerCnctAuction.settleAuctionImmediately(nftAddress, tokenId))
        .to.emit(ownerCnctAuction, "AuctionSettled")
        .withArgs(nftAddress, tokenId, buyerAddress, EXCESSIVE_PAYMENT, ownerAddress);

      const newOwner = await ownerCnctMinting.ownerOf(tokenId);

      assert.equal(buyerAddress, newOwner);
    });

    it("reverts if no bids were made on the item", async () => {
      await auctionItemOnMarketplace();

      await expect(ownerCnctAuction.settleAuctionImmediately(nftAddress, tokenId))
        .to.be.revertedWithCustomError(ownerCnctAuction, "CannotSettleAuctionWithoutAnyBids")
        .withArgs(nftAddress, tokenId);
    });

    it("emits an event if marketplace approval removed and removes the auction", async () => {
      await auctionItemOnMarketplace();

      await ownerCnctMinting.approve(ZERO_ADDRESS, tokenId);

      await buyerCnctAuction.makeBid(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT });

      await expect(ownerCnctAuction.settleAuctionImmediately(nftAddress, tokenId))
        .to.emit(ownerCnctAuction, "AuctionSettlementFailedMarketplaceApprovalRemoved")
        .withArgs(nftAddress, tokenId, buyerAddress, EXCESSIVE_PAYMENT, ownerAddress);

      const item = await ownerCnctAuction.getItemInfo(nftAddress, tokenId);

      assert.equal(item.nftAddress, ZERO_ADDRESS);
    });
  });

  describe("Getter Functions", () => {
    it("returns correct platform auction fee", async () => {
      const platformFee = await ownerCnctAuction.getPlatformAuctionFee();

      assert.equal(platformFee, BigInt(PLATFORM_FEE));
    });

    it("returns correct minBidIncrement percentage", async () => {
      const minBidIncP = await ownerCnctAuction.getMinimumBidIncrement();

      assert.equal(minBidIncP, BigInt(MIN_BID_INCREMENT_PERCENTAGE));
    });

    it("returns correct auction intervals", async () => {
      const intvalMin = await ownerCnctAuction.getMinAuctionInterval();
      const intvalMax = await ownerCnctAuction.getMaxAuctionInterval();

      assert.equal(intvalMin, BigInt(MIN_AUCTION_INTERVAL));
      assert.equal(intvalMax, BigInt(MAX_AUCTION_INTERVAL));
    });

    it("returns correct item info", async () => {
      await auctionItemOnMarketplace();

      const item = await ownerCnctAuction.getItemInfo(nftAddress, tokenId);

      assert.equal(nftAddress, item[0]);
      assert.equal(tokenId, item[1]);
      assert.equal(tokenId, item[1]);
      assert.equal(ownerAddress, item[2]);
      assert.equal(DEFAULT_NFT_PRICE, item[3]);
      assert.equal(BigInt(AUCTION_END_TIME), item[4]);
      assert.equal(ZERO_ADDRESS, item[5]);
    });
  });

  describe("Contract Automation", () => {
    it("if no auctions started before 24 hours returns false, after returns true and a time bucket", async () => {
      const latestTime = await time.latest();

      await time.increaseTo(latestTime + 7200); // 2 hours later

      const afterTwoHours = await ownerCnctAuction.checkUpkeep.staticCall("0x");
      assert.equal(afterTwoHours[0], false);
      assert.equal(afterTwoHours[1], "0x");

      await time.increaseTo(latestTime + 86400); // >24 Hours later

      const afterTwentyFourHours = await ownerCnctAuction.checkUpkeep.staticCall("0x");
      assert.equal(afterTwentyFourHours[0], true);
    });

    it("returns correct bucket if a auction is found before 24 Hours", async () => {
      const latestTime = await time.latest();
      const afterTwoHours = latestTime + 7200;

      await ownerCnctMinting.approve(auctionAddress, tokenId);
      await ownerCnctAuction.auctionItem(nftAddress, tokenId, DEFAULT_NFT_PRICE, AUCTION_END_TIME);

      await time.increaseTo(afterTwoHours + 50);
      const res = await ownerCnctAuction.checkUpkeep.staticCall("0x");

      assert.equal(res[0], true);
      assert.notEqual(res[1], "0x");
    });

    it("settles auction correctly if no bids made", async () => {
      await auctionItemOnMarketplace();

      const latestTime = await time.latest();
      await time.increaseTo(latestTime + 172800 + 50);

      const res = await ownerCnctAuction.checkUpkeep.staticCall("0x");
      assert.equal(res[0], true);

      await expect(ownerCnctAuction.performUpkeep(res[1]))
        .to.emit(ownerCnctAuction, "AuctionEnded")
        .withArgs(nftAddress, tokenId, ZERO_ADDRESS, 0, ownerAddress);
    });

    it("settles auction correctly if bids made", async () => {
      await auctionItemOnMarketplace();
      await buyerCnctAuction.makeBid(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT });

      const latestTime = await time.latest();
      await time.increaseTo(latestTime + 172800 + 50);

      const res = await ownerCnctAuction.checkUpkeep.staticCall("0x");
      assert.equal(res[0], true);

      await expect(ownerCnctAuction.performUpkeep(res[1]))
        .to.emit(ownerCnctAuction, "AuctionSettled")
        .withArgs(nftAddress, tokenId, buyerAddress, EXCESSIVE_PAYMENT, ownerAddress);

      //Deletes listing
      const item = await buyerCnctAuction.getItemInfo(nftAddress, tokenId);
      assert.equal(item[0], ZERO_ADDRESS);

      const newOwner = await ownerCnctMinting.ownerOf(tokenId);
      assert.equal(newOwner, buyerAddress);
    });

    it("handles case where marketplace approval was removed and bids were made", async () => {
      await auctionItemOnMarketplace();
      const tx = await buyerCnctAuction.makeBid(nftAddress, tokenId, { value: EXCESSIVE_PAYMENT });
      const receipt = await tx.wait();

      const balBef = await ethers.provider.getBalance(buyerAddress);
      const gasFee = receipt!.gasPrice * receipt!.gasUsed;

      const latestTime = await time.latest();
      await time.increaseTo(latestTime + 172800 + 50);

      await ownerCnctMinting.approve(ZERO_ADDRESS, tokenId);
      const res = await ownerCnctAuction.checkUpkeep.staticCall("0x");
      assert.equal(res[0], true);

      await expect(ownerCnctAuction.performUpkeep(res[1]))
        .to.emit(ownerCnctAuction, "AuctionSettlementFailedMarketplaceApprovalRemoved")
        .withArgs(nftAddress, tokenId, buyerAddress, EXCESSIVE_PAYMENT, ownerAddress);

      const afterBal = await ethers.provider.getBalance(buyerAddress);

      expect(balBef).to.be.closeTo(afterBal - gasFee, 100000);
    });

    it("test limits", async () => {
      const tokenId1 = await mintItem(minting);
      await ownerCnctMinting.approve(auctionAddress, tokenId1);
      await ownerCnctAuction.auctionItem(nftAddress, tokenId1, DEFAULT_NFT_PRICE, AUCTION_END_TIME);

      const tokenId2 = await mintItem(minting);
      await ownerCnctMinting.approve(auctionAddress, tokenId2);
      await ownerCnctAuction.auctionItem(nftAddress, tokenId2, DEFAULT_NFT_PRICE, AUCTION_END_TIME);

      const tokenId3 = await mintItem(minting);
      await ownerCnctMinting.approve(auctionAddress, tokenId3);
      await ownerCnctAuction.auctionItem(nftAddress, tokenId3, DEFAULT_NFT_PRICE, AUCTION_END_TIME);

      const tokenId4 = await mintItem(minting);
      await ownerCnctMinting.approve(auctionAddress, tokenId4);
      await ownerCnctAuction.auctionItem(nftAddress, tokenId4, DEFAULT_NFT_PRICE, AUCTION_END_TIME);

      const tokenId5 = await mintItem(minting);
      await ownerCnctMinting.approve(auctionAddress, tokenId5);
      await ownerCnctAuction.auctionItem(nftAddress, tokenId5, DEFAULT_NFT_PRICE, AUCTION_END_TIME);

      const tokenId6 = await mintItem(minting);
      await ownerCnctMinting.approve(auctionAddress, tokenId6);
      await ownerCnctAuction.auctionItem(nftAddress, tokenId6, DEFAULT_NFT_PRICE, AUCTION_END_TIME);

      const tokenId7 = await mintItem(minting);
      await ownerCnctMinting.approve(auctionAddress, tokenId7);
      await ownerCnctAuction.auctionItem(nftAddress, tokenId7, DEFAULT_NFT_PRICE, AUCTION_END_TIME);

      const tokenId8 = await mintItem(minting);
      await ownerCnctMinting.approve(auctionAddress, tokenId8);
      await ownerCnctAuction.auctionItem(nftAddress, tokenId8, DEFAULT_NFT_PRICE, AUCTION_END_TIME);

      const tokenId9 = await mintItem(minting);
      await ownerCnctMinting.approve(auctionAddress, tokenId9);
      await ownerCnctAuction.auctionItem(nftAddress, tokenId9, DEFAULT_NFT_PRICE, AUCTION_END_TIME);

      const tokenId10 = await mintItem(minting);
      await ownerCnctMinting.approve(auctionAddress, tokenId10);
      await ownerCnctAuction.auctionItem(nftAddress, tokenId10, DEFAULT_NFT_PRICE, AUCTION_END_TIME);

      const latestTime = await time.latest();
      await time.increaseTo(latestTime + 172800 + 50);

      const res = await ownerCnctAuction.checkUpkeep.staticCall("0x");
      assert.equal(res[0], true);

      await expect(ownerCnctAuction.performUpkeep(res[1]))
        .to.emit(ownerCnctAuction, "AuctionEnded")
        .withArgs(nftAddress, tokenId1, ZERO_ADDRESS, 0, ownerAddress)
        .emit(ownerCnctAuction, "AuctionEnded")
        .withArgs(nftAddress, tokenId2, ZERO_ADDRESS, 0, ownerAddress)
        .emit(ownerCnctAuction, "AuctionEnded")
        .withArgs(nftAddress, tokenId3, ZERO_ADDRESS, 0, ownerAddress)
        .emit(ownerCnctAuction, "AuctionEnded")
        .withArgs(nftAddress, tokenId4, ZERO_ADDRESS, 0, ownerAddress)
        .emit(ownerCnctAuction, "AuctionEnded")
        .withArgs(nftAddress, tokenId5, ZERO_ADDRESS, 0, ownerAddress)
        .emit(ownerCnctAuction, "AuctionEnded")
        .withArgs(nftAddress, tokenId6, ZERO_ADDRESS, 0, ownerAddress)
        .emit(ownerCnctAuction, "AuctionEnded")
        .withArgs(nftAddress, tokenId7, ZERO_ADDRESS, 0, ownerAddress)
        .emit(ownerCnctAuction, "AuctionEnded")
        .withArgs(nftAddress, tokenId8, ZERO_ADDRESS, 0, ownerAddress)
        .emit(ownerCnctAuction, "AuctionEnded")
        .withArgs(nftAddress, tokenId9, ZERO_ADDRESS, 0, ownerAddress)
        .emit(ownerCnctAuction, "AuctionEnded")
        .withArgs(nftAddress, tokenId10, ZERO_ADDRESS, 0, ownerAddress);
    });
  });
});
