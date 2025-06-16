// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "./Marketplace.sol";
import "@openzeppelin/contracts/utils/Address.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {AutomationCompatibleInterface} from "@chainlink/contracts/src/v0.8/automation/AutomationCompatible.sol";

contract Marketplace_Auction is
    Marketplace,
    Ownable,
    ReentrancyGuard,
    AutomationCompatibleInterface
{
    using Address for address payable;

    /* Custom Errors */
    error ItemAlreadyExists(address nftAddress, uint256 tokenId);
    error ItemNotFound(address nftAddress, uint256 tokenId);
    error MarketplaceNotApproved(address nftAddress, uint256 tokenId);
    error InvalidStartingPrice(address nftAddress, uint256 tokenId);
    error AuctionEndTimeInPast(uint256 endTime);
    error EndTimeLessThanMinAuctionInterval(
        uint256 minimumAuctionInterval,
        uint256 endTime
    );
    error EndTimeMoreThanMaxAuctionInterval(
        uint256 maximumAuctionInterval,
        uint256 endTime
    );
    error OnlySellerCanCancelAuction(address nftAddress, uint256 tokenId);
    error BidMadeAuctionCannotBeCanceled(
        address nftAddress,
        uint256 tokenId,
        address highestBidder,
        uint256 highestBid
    );
    error BiddingAmountTooLow(uint256 minValueRequired, uint256 valueSent);
    error CannotSettleAuctionWithoutAnyBids(
        address nftAddress,
        uint256 tokenId
    );
    error InvalidPlatformFeePercentage(
        uint256 MIN_AUCTION_FEE_PERCENTAGE,
        uint256 MAX_AUCTION_FEE_PERCENTAGE,
        uint256 auctionFeePercentage
    );
    error InvalidMinBidIncrementPercentage(
        uint256 MIN_BID_INCREMENT_PERCENTAGE,
        uint256 MAX_BID_INCREMENT_PERCENTAGE,
        uint256 minBidIncrementPercentage
    );
    error InvalidMinAuctionInterval(
        uint256 MIN_AUCTION_INTERVAL,
        uint256 MAX_AUCTION_INTERVAL,
        uint256 minAuctionInterval
    );
    error InvalidMaxAuctionInterval(
        uint256 MIN_AUCTION_INTERVAL,
        uint256 MAX_AUCTION_INTERVAL,
        uint256 maxAuctionInterval
    );
    error MaxAuctionIntervalGreaterThanMinAuctionInterval(
        uint256 minAuctionInterval,
        uint256 maxAuctionInterval
    );
    error InvalidAutomationInterval(
        uint256 MIN_AUTOMATION_INTERVAL,
        uint256 MAX_AUTOMATION_INTERVAL,
        uint256 automationInterval
    );
    error AuctionHasEnded(address nftAddress, uint256 tokenId);
    error AuctionHasNotEndedYet(
        address nftAddress,
        uint256 tokenId,
        uint256 endsAt
    );
    error AuctionProcessingExceedsGasLimit();

    /* Custom Events */
    event AuctionStarted(
        address nftAddress,
        uint256 tokenId,
        uint256 startingPrice,
        address seller,
        uint256 endTime
    );
    event NewBidMade(
        address nftAddress,
        uint256 tokenId,
        address newHighestBidder,
        uint256 newHighestBid
    );
    event AuctionSettlementFailedMarketplaceApprovalRemoved(
        address nftAddress,
        uint256 tokenId,
        address highestBidder,
        uint256 highestBid,
        address seller
    );
    event AuctionSettled(
        address nftAddress,
        uint256 tokenId,
        address highestBidder,
        uint256 highestBid,
        address seller
    );
    event AuctionEnded(
        address nftAddress,
        uint256 tokenId,
        address highestBidder,
        uint256 highestBid,
        address seller
    );
    event AuctionCanceled(address nftAddress, uint256 tokenId, address seller);
    event PlatformFeeUpdated(uint256 oldFee, uint256 newFee);
    event AutomationIntervalUpdated(uint256 oldInterval, uint256 newInterval);
    event MinBidIncrementUpdated(uint256 oldIncrement, uint256 newIncrement);
    event AuctionIntervalsUpdated(
        uint256 oldMin,
        uint256 oldMax,
        uint256 newMin,
        uint256 newMax
    );
    event MinContractBalanceUpdated(uint256 newMinContractBalance);

    /* Custom Variables */
    struct Auction {
        address nftAddress;
        uint256 tokenId;
        address seller;
        uint256 startingPrice;
        uint256 endsAt;
        address highestBidder;
        uint256 highestBid;
    }

    /* Marketplace Variables */
    uint256 s_platformAuctionFeePercentage;
    uint256 s_minBidIncrementPercentage;
    uint256 s_minAuctionInterval;
    uint256 s_maxAuctionInterval;
    uint256 s_automationInterval;
    uint256 s_lastCleanup;
    uint256 s_minContractBalance;

    mapping(bytes32 => Auction) auctions;
    mapping(uint256 => bytes32[]) timeBuckets;

    /* Constants */
    uint256 constant PERCENTAGE_BASIS = 1000;
    uint256 constant MIN_AUCTION_FEE_PERCENTAGE = 5; //0.5%
    uint256 constant MAX_AUCTION_FEE_PERCENTAGE = 100; //10%
    uint256 constant MIN_BID_INCREMENT_PERCENTAGE = 5; //0.5%
    uint256 constant MAX_BID_INCREMENT_PERCENTAGE = 100; //10%
    uint256 constant MIN_AUCTION_INTERVAL = 3600; // 1 Hour
    uint256 constant MAX_AUCTION_INTERVAL = 15811200; // 6 Months
    uint256 constant MIN_AUTOMATION_INTERVAL = 60; // 1 Min
    uint256 constant MAX_AUTOMATION_INTERVAL = 86400; // 24 Hours
    uint256 constant MAX_SKIPABLE_BUCKETS_TIME = 86400; // 24 Hours - Even if there were no items in buckets after s_lastCleanup, update s_lastCleanup after 24 Hours
    uint256 constant MAX_PROCESS_COUNT = 10; // Maximum number of auctions to process in a single upkeep

    constructor(
        uint256 auctionFeePercentage,
        uint256 minBidIncrementPercentage,
        uint256 minAuctionInterval,
        uint256 maxAuctionInterval,
        uint256 automationInterval,
        uint256 minContractBalance
    ) Ownable(msg.sender) {
        _checkConstantsValues(
            auctionFeePercentage,
            minBidIncrementPercentage,
            minAuctionInterval,
            maxAuctionInterval,
            automationInterval,
            minContractBalance
        );
    }

    /* Helper Functions */
    function _checkConstantsValues(
        uint256 auctionFeePercentage,
        uint256 minBidIncrementPercentage,
        uint256 minAuctionInterval,
        uint256 maxAuctionInterval,
        uint256 automationInterval,
        uint256 minContractBalance
    ) internal {
        _checkPlatformFee(auctionFeePercentage);

        _checkMinBidIncrementPercentage(minBidIncrementPercentage);

        _checkMinMaxAuctionIntervals(minAuctionInterval, maxAuctionInterval);

        _checkAutomationInterval(automationInterval);

        s_platformAuctionFeePercentage = auctionFeePercentage;
        s_minBidIncrementPercentage = minBidIncrementPercentage;
        s_minAuctionInterval = minAuctionInterval;
        s_maxAuctionInterval = maxAuctionInterval;
        s_automationInterval = automationInterval;
        s_lastCleanup =
            block.timestamp -
            (block.timestamp % s_automationInterval);
        s_minContractBalance = minContractBalance;
    }

    function _checkPlatformFee(uint256 fee) internal pure {
        if (
            fee < MIN_AUCTION_FEE_PERCENTAGE || fee > MAX_AUCTION_FEE_PERCENTAGE
        )
            revert InvalidPlatformFeePercentage(
                MIN_AUCTION_FEE_PERCENTAGE,
                MAX_AUCTION_FEE_PERCENTAGE,
                fee
            );
    }

    function _checkMinBidIncrementPercentage(
        uint256 minBidIncePerc
    ) internal pure {
        if (
            minBidIncePerc < MIN_BID_INCREMENT_PERCENTAGE ||
            minBidIncePerc > MAX_BID_INCREMENT_PERCENTAGE
        )
            revert InvalidMinBidIncrementPercentage(
                MIN_BID_INCREMENT_PERCENTAGE,
                MAX_BID_INCREMENT_PERCENTAGE,
                minBidIncePerc
            );
    }

    function _checkMinMaxAuctionIntervals(
        uint256 minAuctionInterval,
        uint256 maxAuctionInterval
    ) internal pure {
        if (
            minAuctionInterval < MIN_AUCTION_INTERVAL ||
            minAuctionInterval > MAX_AUCTION_INTERVAL
        )
            revert InvalidMinAuctionInterval(
                MIN_AUCTION_INTERVAL,
                MAX_AUCTION_INTERVAL,
                minAuctionInterval
            );

        if (
            maxAuctionInterval < MIN_AUCTION_INTERVAL ||
            maxAuctionInterval > MAX_AUCTION_INTERVAL
        )
            revert InvalidMaxAuctionInterval(
                MIN_AUCTION_INTERVAL,
                MAX_AUCTION_INTERVAL,
                maxAuctionInterval
            );

        if (minAuctionInterval > maxAuctionInterval)
            revert MaxAuctionIntervalGreaterThanMinAuctionInterval(
                minAuctionInterval,
                maxAuctionInterval
            );
    }

    function _checkAutomationInterval(
        uint256 automationInterval
    ) internal pure {
        if (
            automationInterval < MIN_AUTOMATION_INTERVAL ||
            automationInterval > MAX_AUTOMATION_INTERVAL
        )
            revert InvalidAutomationInterval(
                MIN_AUTOMATION_INTERVAL,
                MAX_AUTOMATION_INTERVAL,
                automationInterval
            );
    }

    function _getNearestTimeBucket(
        uint256 endTime
    ) internal view returns (uint256) {
        return endTime - (endTime % s_automationInterval);
    }

    function _distributePayments(uint256 highestBid, address seller) internal {
        uint256 platformFee = (highestBid * s_platformAuctionFeePercentage) /
            PERCENTAGE_BASIS;

        if (highestBid - platformFee > 0)
            payable(seller).sendValue(highestBid - platformFee);
    }

    /* Contract Core Functions */
    function auctionItem(
        address nftAddress,
        uint256 tokenId,
        uint256 startingPrice,
        uint256 endTime
    ) external nonReentrant checkValidItem(nftAddress, tokenId) {
        bytes32 uniqueId = _generateUniqueId(nftAddress, tokenId);
        Auction memory item = auctions[uniqueId];

        //Check if auction already exists
        if (item.nftAddress != address(0))
            revert ItemAlreadyExists(nftAddress, tokenId);

        //Check marketplace approval
        if (!_hasApproval(nftAddress, tokenId))
            revert MarketplaceNotApproved(nftAddress, tokenId);

        //Check if valid min bid price
        if (startingPrice <= 0)
            revert InvalidStartingPrice(nftAddress, tokenId);

        //Check if time interval is correct
        if (endTime < block.timestamp) revert AuctionEndTimeInPast(endTime);

        if ((endTime - block.timestamp) < s_minAuctionInterval)
            revert EndTimeLessThanMinAuctionInterval(
                s_minAuctionInterval,
                endTime
            );

        if ((endTime - block.timestamp) > s_maxAuctionInterval)
            revert EndTimeMoreThanMaxAuctionInterval(
                s_maxAuctionInterval,
                endTime
            );

        //Create new auction
        uint256 nearestTimeBucket = _getNearestTimeBucket(endTime);
        timeBuckets[nearestTimeBucket].push(uniqueId);

        auctions[uniqueId] = Auction(
            nftAddress,
            tokenId,
            msg.sender,
            startingPrice,
            endTime,
            address(0),
            0
        );

        emit AuctionStarted(
            nftAddress,
            tokenId,
            startingPrice,
            msg.sender,
            endTime
        );
    }

    function cancelAuction(
        address nftAddress,
        uint256 tokenId
    ) external nonReentrant {
        bytes32 uniqueId = _generateUniqueId(nftAddress, tokenId);
        Auction memory item = auctions[uniqueId];

        //Check if auction exists
        if (item.nftAddress == address(0))
            revert ItemNotFound(nftAddress, tokenId);

        //Check if requester is the seller
        if (item.seller != msg.sender)
            revert OnlySellerCanCancelAuction(nftAddress, tokenId);

        //Check if time surpassed
        if (item.endsAt <= block.timestamp)
            revert AuctionHasEnded(nftAddress, tokenId);

        //Check if auction has bids
        if (item.highestBidder != address(0))
            revert BidMadeAuctionCannotBeCanceled(
                nftAddress,
                tokenId,
                item.highestBidder,
                item.highestBid
            );

        delete auctions[uniqueId];
        emit AuctionCanceled(nftAddress, tokenId, msg.sender);
    }

    function makeBid(
        address nftAddress,
        uint256 tokenId
    ) external payable nonReentrant {
        bytes32 uniqueId = _generateUniqueId(nftAddress, tokenId);
        Auction storage item = auctions[uniqueId];

        //Check if auction exists
        if (item.nftAddress == address(0))
            revert ItemNotFound(nftAddress, tokenId);

        //Check if time exceeded
        if (item.endsAt <= block.timestamp)
            revert AuctionHasEnded(nftAddress, tokenId);

        //Check if bidding amount passes minmum citeria
        if (item.highestBidder == address(0)) {
            if (msg.value < item.startingPrice)
                revert BiddingAmountTooLow(item.startingPrice, msg.value);

            item.highestBidder = msg.sender;
            item.highestBid = msg.value;
        } else {
            uint256 minBidAmount = item.highestBid +
                ((item.highestBid * s_minBidIncrementPercentage) /
                    PERCENTAGE_BASIS);

            if (msg.value < minBidAmount)
                revert BiddingAmountTooLow(minBidAmount, msg.value);

            uint256 valueToSend = item.highestBid;
            address previousHighestBidder = item.highestBidder;

            item.highestBid = msg.value;
            item.highestBidder = msg.sender;

            //Remburse previous bidder
            payable(previousHighestBidder).sendValue(valueToSend);
        }

        emit NewBidMade(nftAddress, tokenId, msg.sender, msg.value);
    }

    function settleAuction(bytes32 uniqueId) internal {
        Auction memory item = auctions[uniqueId];

        //Check if auction exists
        if (item.nftAddress == address(0)) return;

        //Check if auction has bids
        if (item.highestBidder == address(0)) {
            delete auctions[uniqueId];
            emit AuctionEnded(
                item.nftAddress,
                item.tokenId,
                item.highestBidder,
                item.highestBid,
                item.seller
            );
            return;
        }
        //Check if marketplace still has approval
        if (!_hasApproval(item.nftAddress, item.tokenId)) {
            delete auctions[uniqueId];
            emit AuctionSettlementFailedMarketplaceApprovalRemoved(
                item.nftAddress,
                item.tokenId,
                item.highestBidder,
                item.highestBid,
                item.seller
            );
            return;
        }

        _distributePayments(item.highestBid, item.seller);
        _transferOwnership(item.nftAddress, item.tokenId, item.highestBidder);

        delete auctions[uniqueId];
        emit AuctionSettled(
            item.nftAddress,
            item.tokenId,
            item.highestBidder,
            item.highestBid,
            item.seller
        );
    }

    function settleAuctionImmediately(
        address nftAddress,
        uint256 tokenId
    ) external nonReentrant {
        bytes32 uniqueId = _generateUniqueId(nftAddress, tokenId);
        Auction memory item = auctions[uniqueId];

        //Check if auction exists
        if (item.nftAddress == address(0))
            revert ItemNotFound(nftAddress, tokenId);

        //Check if auction has any bids
        if (item.highestBidder == address(0))
            revert CannotSettleAuctionWithoutAnyBids(nftAddress, tokenId);

        //Check if marketplace still has approval
        if (!_hasApproval(nftAddress, tokenId)) {
            delete auctions[uniqueId];
            emit AuctionSettlementFailedMarketplaceApprovalRemoved(
                nftAddress,
                tokenId,
                item.highestBidder,
                item.highestBid,
                item.seller
            );
            return;
        }

        _distributePayments(item.highestBid, item.seller);
        _transferOwnership(nftAddress, tokenId, item.highestBidder);

        delete auctions[uniqueId];
        emit AuctionSettled(
            nftAddress,
            tokenId,
            item.highestBidder,
            item.highestBid,
            item.seller
        );
    }

    /* Automation functions */
    function checkUpkeep(
        bytes calldata /* checkData */
    )
        external
        view
        override
        returns (bool upkeepNeeded, bytes memory performData)
    {
        uint256 currentBucket = s_lastCleanup;
        uint256 timeInNextTwentyFourHours = s_lastCleanup +
            MAX_SKIPABLE_BUCKETS_TIME;

        // Check for buckets in next 24 Hours
        while (
            currentBucket < block.timestamp &&
            currentBucket < timeInNextTwentyFourHours
        ) {
            if (timeBuckets[currentBucket].length > 0)
                return (true, abi.encode(currentBucket));

            currentBucket += s_automationInterval;
        }

        // If more than 24 hours passed since last cleanup, trigger upkeep to advance the pointer
        if (block.timestamp - s_lastCleanup > MAX_SKIPABLE_BUCKETS_TIME)
            return (true, abi.encode(currentBucket));

        return (false, "");
    }

    function performUpkeep(
        bytes calldata performData
    ) external override nonReentrant {
        uint256 bucket = abi.decode(performData, (uint256));
        s_lastCleanup = bucket;

        // Track starting gas to estimate per-item cost
        uint256 startGas = gasleft();
        uint256 processed = 0;
        uint256 gasBuffer = 300000; // Conservative buffer for completing the function

        // Get bucket length once to save gas
        uint256 bucketLength = timeBuckets[bucket].length;

        // Process items dynamically based on gas consumption
        while (bucketLength > 0 && processed < MAX_PROCESS_COUNT) {
            // Calculate average gas usage after first item
            if (processed > 0) {
                uint256 averageGasPerItem = (startGas - gasleft()) / processed;
                if (gasleft() < averageGasPerItem + gasBuffer) break;
            }

            // More efficient to remove from end of array
            uint256 lastIndex = bucketLength - 1;
            bytes32 auctionId = timeBuckets[bucket][lastIndex];

            // Remove from bucket first to prevent reentrancy issues
            timeBuckets[bucket].pop();
            bucketLength--;

            // Settle the auction
            settleAuction(auctionId);
            processed++;
        }
    }

    /* Admin Functions */
    function getCurrentAutomationInterval() public view returns (uint256) {
        return s_automationInterval;
    }

    function updatePlatformAuctionFee(
        uint256 newAuctionFeePercentage
    ) external onlyOwner {
        uint256 oldFee = s_platformAuctionFeePercentage;
        _checkPlatformFee(newAuctionFeePercentage);
        s_platformAuctionFeePercentage = newAuctionFeePercentage;
        emit PlatformFeeUpdated(oldFee, newAuctionFeePercentage);
    }

    function updateAutomationInterval(
        uint256 newAutomationInterval
    ) external onlyOwner {
        uint256 oldInterval = s_automationInterval;
        _checkAutomationInterval(newAutomationInterval);
        s_automationInterval = newAutomationInterval;
        emit AutomationIntervalUpdated(oldInterval, newAutomationInterval);
    }

    function updateMinBidIncrement(
        uint256 newMinBidIncrementPercentage
    ) external onlyOwner {
        uint256 oldIncrement = s_minBidIncrementPercentage;
        _checkMinBidIncrementPercentage(newMinBidIncrementPercentage);
        s_minBidIncrementPercentage = newMinBidIncrementPercentage;
        emit MinBidIncrementUpdated(oldIncrement, newMinBidIncrementPercentage);
    }

    function updateMinMaxAuctionInterval(
        uint256 newMinAuctionInterval,
        uint256 newMaxAuctionInterval
    ) external onlyOwner {
        uint256 oldMin = s_minAuctionInterval;
        uint256 oldMax = s_maxAuctionInterval;
        _checkMinMaxAuctionIntervals(
            newMinAuctionInterval,
            newMaxAuctionInterval
        );
        s_minAuctionInterval = newMinAuctionInterval;
        s_maxAuctionInterval = newMaxAuctionInterval;
        emit AuctionIntervalsUpdated(
            oldMin,
            oldMax,
            newMinAuctionInterval,
            newMaxAuctionInterval
        );
    }

    function withdrawBalance() external onlyOwner nonReentrant {
        _withdrawMoney(s_minContractBalance, owner());
    }

    function updateMinContractBalance(
        uint256 newMinContractBalance
    ) external onlyOwner {
        s_minContractBalance = newMinContractBalance;

        emit MinContractBalanceUpdated(newMinContractBalance);
    }

    /* Getter Functions */
    function getPlatformAuctionFee() public view returns (uint256) {
        return s_platformAuctionFeePercentage;
    }

    function getMinimumBidIncrement() public view returns (uint256) {
        return s_minBidIncrementPercentage;
    }

    function getMinAuctionInterval() public view returns (uint256) {
        return s_minAuctionInterval;
    }

    function getMaxAuctionInterval() public view returns (uint256) {
        return s_maxAuctionInterval;
    }

    function getItemInfo(
        address nftAddress,
        uint256 tokenId
    ) public view returns (Auction memory) {
        bytes32 uniqueId = _generateUniqueId(nftAddress, tokenId);

        return auctions[uniqueId];
    }

    function getMarketplaceOwner() public view returns (address) {
        return owner();
    }
}
