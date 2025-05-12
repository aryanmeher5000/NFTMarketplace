// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/interfaces/IERC721.sol";
import "@openzeppelin/contracts/interfaces/IERC2981.sol";
import {AutomationCompatibleInterface} from "@chainlink/contracts/src/v0.8/automation/AutomationCompatible.sol";
import "./NFT_Marketplace.sol";

contract NFT_Marketplace_Auctions is
    NFT_Marketplace,
    AutomationCompatibleInterface
{
    /*----- ERRORS -----*/
    error InvalidAuctionTime(uint256 startDate, uint256 endDate);
    error MinimumAuctionPriceInvalid(uint96 minAuctionPrice);
    error AuctionAlreadyExists(
        address nftAddress,
        uint256 tokenId,
        address sender
    );
    error AuctionEndedOrNotFound(address nftAddress, uint256 tokenId);
    error BiddingAmountCannotBeZero(address sender);
    error BiddingAmountTooLow(
        address nftAddress,
        uint256 tokenId,
        address sender,
        uint256 currentHighestBid,
        uint256 newBid
    );
    error AuctionHasEndedCannotBid(
        address nftAddress,
        uint256 tokenId,
        address sender
    );
    error InvalidBidder();
    error OnlyOwnerCanSetFees();
    error AuctionNotEndedYet();
    error UnauthorizedCancellation();
    error CannotCancelWithBids(address nftAddress, uint256 tokenId);
    error InvalidMaxAuctionInterval();
    error InvalidMinBidIncrement();

    /*-----  DATA STRUCTURES -----*/
    struct NFT_Auction {
        address nftAddress;
        uint256 tokenId;
        address seller;
        uint96 minimumPrice;
        bool isActive;
        uint256 endsAt;
        address highestBidder;
        uint96 highestBid;
    }

    /*----- STATE VARIABLES -----*/
    uint256 public immutable s_maxAuctionTime;
    uint256 public immutable s_minBidIncrement;
    uint256 private s_platformAuctionFee;
    uint256 private s_lastCleanup;
    uint256 private s_automationInterval;
    uint256 private constant MIN_AUCTION_INTERVAL = 3600; //~1 hour
    uint256 private constant MAX_AUCTION_INTERVAL = 15552000; //~6 months

    mapping(bytes32 => NFT_Auction) private s_nftAuctions;
    mapping(uint256 => bytes32[]) private s_timeBuckets;

    /*----- EVENTS -----*/
    event AuctionStarted(
        address indexed nftAddress,
        uint256 indexed tokenId,
        address indexed seller,
        uint96 minimumPrice,
        uint256 endTime
    );
    event AuctionCanceled(address indexed nftAddress, uint256 indexed tokenId);
    event AuctionEnded(
        address indexed nftAddress,
        uint256 indexed tokenId,
        address indexed seller,
        uint256 minAskedPrice
    );
    event NewBidMade(
        address indexed nftAddress,
        uint256 indexed tokenId,
        address bidder,
        uint96 biddingAmount
    );
    event NFTAuctioned(
        address indexed nftAddress,
        uint256 indexed tokenId,
        address indexed seller,
        address owner,
        address buyer,
        uint96 price,
        uint256 royaltyAmount,
        uint256 platformFee
    );
    event PlatformFeeUpdated(uint256 newFee);
    event MarketplaceNotApprovedAuctionSettlementFailed(
        address indexed nftAddress,
        uint256 indexed tokenId,
        address indexed seller,
        address bidder
    );

    /*----- MODIFIERS -----*/
    modifier checkValidEndTime(uint256 auctionEndsAt) {
        if (
            auctionEndsAt <= block.timestamp ||
            auctionEndsAt - block.timestamp > s_maxAuctionTime ||
            auctionEndsAt - block.timestamp < MIN_AUCTION_INTERVAL
        ) revert InvalidAuctionTime(block.timestamp, auctionEndsAt);
        _;
    }

    modifier checkIsValidBidder() {
        if (msg.sender == address(0)) revert InvalidBidder();
        _;
    }

    modifier checkIsSeller(bytes32 auctionId) {
        if (msg.sender != s_nftAuctions[auctionId].seller)
            revert UnauthorizedCancellation();
        _;
    }

    modifier checkAuctionExists(address nftAddress, uint256 tokenId) {
        NFT_Auction memory auction = s_nftAuctions[
            _generateUniqueId(nftAddress, tokenId)
        ];
        if (!auction.isActive || block.timestamp >= auction.endsAt)
            revert AuctionEndedOrNotFound(nftAddress, tokenId);

        _;
    }

    /*----- CONSTRUCTOR -----*/
    constructor(
        uint256 maxAuctionTime,
        uint256 minBidIncrement,
        uint256 platformAuctionFee,
        uint256 automationInterval
    ) NFT_Marketplace() {
        if (maxAuctionTime == 0 || maxAuctionTime > MAX_AUCTION_INTERVAL)
            revert InvalidMaxAuctionInterval();
        if (minBidIncrement >= 5000) revert InvalidMinBidIncrement();
        if (platformAuctionFee >= 1000) revert PlatformFeeTooHigh();

        s_maxAuctionTime = maxAuctionTime;
        s_minBidIncrement = minBidIncrement;
        s_platformAuctionFee = platformAuctionFee;
        s_automationInterval = automationInterval;
        s_lastCleanup = _getNearestTimeBucket(block.timestamp);
    }

    /*----- CORE FUNCTIONS -----*/
    function auctionItem(
        address nftAddress,
        uint256 tokenId,
        uint256 auctionEndsAt,
        uint96 minAuctionPrice
    )
        external
        checkValidation(nftAddress, tokenId, msg.sender)
        checkPrice(minAuctionPrice)
        checkValidEndTime(auctionEndsAt)
    {
        bytes32 uniqueId = _generateUniqueId(nftAddress, tokenId);
        if (s_nftAuctions[uniqueId].isActive)
            revert AuctionAlreadyExists(nftAddress, tokenId, msg.sender);

        uint256 timeBucket = _getNearestTimeBucket(auctionEndsAt);
        s_nftAuctions[uniqueId] = NFT_Auction(
            nftAddress,
            tokenId,
            msg.sender,
            minAuctionPrice,
            true,
            auctionEndsAt,
            address(0),
            0
        );
        s_timeBuckets[timeBucket].push(uniqueId);

        emit AuctionStarted(
            nftAddress,
            tokenId,
            msg.sender,
            minAuctionPrice,
            auctionEndsAt
        );
    }

    function bid(
        address nftAddress,
        uint256 tokenId
    )
        external
        payable
        nonReentrant
        checkAuctionExists(nftAddress, tokenId)
        checkIsValidBidder
    {
        bytes32 uniqueId = _generateUniqueId(nftAddress, tokenId);
        NFT_Auction storage auction = s_nftAuctions[uniqueId];

        uint256 minBidRequired = _calculateMinimumBid(auction);
        if (msg.value < minBidRequired)
            revert BiddingAmountTooLow(
                nftAddress,
                tokenId,
                msg.sender,
                minBidRequired,
                msg.value
            );

        if (auction.highestBidder != address(0))
            s_balances[auction.highestBidder] += auction.highestBid;

        // Update auction state
        auction.highestBidder = msg.sender;
        auction.highestBid = uint96(msg.value);

        emit NewBidMade(nftAddress, tokenId, msg.sender, uint96(msg.value));
    }

    function cancelAuction(
        address nftAddress,
        uint256 tokenId
    )
        external
        checkAuctionExists(nftAddress, tokenId)
        checkIsSeller(_generateUniqueId(nftAddress, tokenId))
    {
        bytes32 uniqueId = _generateUniqueId(nftAddress, tokenId);
        NFT_Auction storage auction = s_nftAuctions[uniqueId];

        if (!auction.isActive)
            revert AuctionEndedOrNotFound(nftAddress, tokenId);
        if (auction.highestBid != 0)
            revert CannotCancelWithBids(nftAddress, tokenId);

        delete auction.isActive;
        emit AuctionCanceled(nftAddress, tokenId);
    }

    function settleAuction(bytes32 uniqueId) public nonReentrant {
        NFT_Auction storage auction = s_nftAuctions[uniqueId];

        address nftOwner = IERC721(auction.nftAddress).ownerOf(auction.tokenId);
        if (!_hasApproval(nftOwner, auction.nftAddress, auction.tokenId)) {
            _handleFailedSettlement(auction);
            return;
        }

        if (auction.highestBidder == address(0)) {
            _handleNoBidsSettlement(auction);
            return;
        }

        _processSuccessfulAuction(auction, nftOwner);
    }

    /*-----  CHAINLINK AUTOMATION -----*/
    function checkUpkeep(
        bytes calldata /* checkData */
    )
        external
        view
        override
        returns (bool upkeepNeeded, bytes memory /*performData - Not Needed*/)
    {
        upkeepNeeded =
            (block.timestamp - s_lastCleanup) >= s_automationInterval;
        return (upkeepNeeded, "");
    }

    function performUpkeep(
        bytes calldata /* performData - Not Needed*/
    ) external override {
        uint256 timeBucket = _getNearestTimeBucket(block.timestamp);

        for (
            uint256 bucket = s_lastCleanup;
            bucket <= timeBucket;
            bucket += s_automationInterval
        ) {
            bytes32[] storage auctionBucket = s_timeBuckets[bucket];
            for (uint256 i = 0; i < auctionBucket.length; i++) {
                if (s_nftAuctions[auctionBucket[i]].isActive)
                    settleAuction(auctionBucket[i]);
            }

            delete s_timeBuckets[bucket];
        }

        s_lastCleanup = timeBucket;
    }

    /*-----  VIEW FUNCTIONS -----*/
    function getAuctionInfo(
        address nftAddress,
        uint256 tokenId
    )
        external
        view
        returns (
            address auctionNftAddress,
            uint256 auctionTokenId,
            uint256 minimumPrice,
            address seller,
            uint256 endsAt,
            bool hasEnded
        )
    {
        NFT_Auction memory auction = s_nftAuctions[
            _generateUniqueId(nftAddress, tokenId)
        ];
        return (
            nftAddress,
            tokenId,
            auction.minimumPrice,
            auction.seller,
            auction.endsAt,
            auction.isActive
        );
    }

    function getMinimumBidAmount(
        address nftAddress,
        uint256 tokenId
    ) external view checkAuctionExists(nftAddress, tokenId) returns (uint256) {
        NFT_Auction memory auction = s_nftAuctions[
            _generateUniqueId(nftAddress, tokenId)
        ];

        return _calculateMinimumBid(auction);
    }

    function getMinBidIncrementPercentage() public view returns (uint256) {
        return s_minBidIncrement;
    }

    function getMaxAuctionTime() public view returns (uint256) {
        return s_maxAuctionTime;
    }

    function getPlatformAuctionFee() public view returns (uint256) {
        return s_platformAuctionFee;
    }

    function getCurrentAutomationInterval()
        public
        view
        onlyOwner
        returns (uint256)
    {
        return s_automationInterval;
    }

    function getLastCleanup() public view onlyOwner returns (uint256) {
        return s_lastCleanup;
    }

    /*----- OWNER FUNCTIONS -----*/
    function setPlatformFee(uint256 newFee) external onlyOwner {
        if (newFee >= 1000) revert PlatformFeeTooHigh();

        s_platformAuctionFee = newFee;
        emit PlatformFeeUpdated(newFee);
    }

    function setAutomationInterval(uint256 newInterval) external onlyOwner {
        if (newInterval == 0 || newInterval > MAX_AUCTION_INTERVAL)
            revert InvalidMaxAuctionInterval();
        s_automationInterval = newInterval;
    }

    /*-----  INTERNAL FUNCTIONS -----*/
    function _generateUniqueId(
        address nftAddress,
        uint256 tokenId
    ) internal pure returns (bytes32) {
        return keccak256(abi.encodePacked(nftAddress, tokenId));
    }

    function _getNearestTimeBucket(
        uint256 timestamp
    ) internal view returns (uint256) {
        return timestamp - (timestamp % s_automationInterval);
    }

    function _handleFailedSettlement(NFT_Auction storage auction) internal {
        if (auction.highestBidder != address(0)) {
            emit MarketplaceNotApprovedAuctionSettlementFailed(
                auction.nftAddress,
                auction.tokenId,
                auction.seller,
                auction.highestBidder
            );
            s_balances[auction.highestBidder] += auction.highestBid;
        }

        auction.isActive = false;
    }

    function _handleNoBidsSettlement(NFT_Auction storage auction) internal {
        auction.isActive = false;

        emit AuctionEnded(
            auction.nftAddress,
            auction.tokenId,
            auction.seller,
            auction.minimumPrice
        );
    }

    function _processSuccessfulAuction(
        NFT_Auction storage auction,
        address nftOwner
    ) internal {
        // Calculate fees
        (
            uint256 platformFee,
            uint256 royaltyAmount,
            address royaltyReceiver
        ) = _calculateFees(
                auction.nftAddress,
                auction.tokenId,
                auction.highestBid,
                s_platformAuctionFee
            );

        // Transfer NFT
        IERC721(auction.nftAddress).safeTransferFrom(
            nftOwner,
            auction.highestBidder,
            auction.tokenId
        );

        // Distribute payments
        _distributePayments(
            auction.highestBid,
            auction.seller,
            platformFee,
            royaltyAmount,
            royaltyReceiver
        );

        auction.isActive = false;

        emit NFTAuctioned(
            auction.nftAddress,
            auction.tokenId,
            auction.seller,
            nftOwner,
            auction.highestBidder,
            auction.highestBid,
            royaltyAmount,
            platformFee
        );
    }

    function _calculateMinimumBid(
        NFT_Auction memory auction
    ) internal view returns (uint256) {
        if (auction.highestBidder == address(0)) return auction.minimumPrice;

        return
            auction.highestBid +
            (auction.highestBid * s_minBidIncrement) /
            PERCENTAGE_BASIS;
    }

    /*----- RECEIVE FUNCTION -----*/
    receive() external payable {
        s_balances[owner()] += msg.value;
    }
}
