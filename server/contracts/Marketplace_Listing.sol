// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "./Marketplace.sol";
import "@openzeppelin/contracts/utils/Address.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract Marketplace_Listing is Marketplace, Ownable, ReentrancyGuard {
    using Address for address payable;

    /* Custom Errors */
    error ItemAlreadyExists(
        address nftAddress,
        uint256 tokenId,
        address seller
    );
    error InvalidListingPrice(
        address nftAddress,
        uint256 tokenId,
        address seller,
        uint256 price
    );
    error MarketplaceNotApproved(
        address nftAddress,
        uint256 tokenId,
        address seller
    );
    error ItemNotFound(address nftAddress, uint256 tokenId);
    error RelistItemBeforeUpdatingPrice(address nftAddress, uint256 tokenId);
    error OnlyListerCanDelistItem(address nftAddress, uint256 tokenId);
    error InvalidUpdatedPrice(
        address nftAddress,
        uint256 tokenId,
        uint256 newPrice
    );
    error OnlySellerCanUpdateItemPrice(address nftAddress, uint256 tokenId);
    error NotEnoughETHSent(
        address nftAddress,
        uint256 tokenId,
        uint256 nftPrice,
        uint256 ethSent
    );
    error ItemAlreadyActive(address nftAddress, uint256 tokenId);
    error ApprovalToMarketplaceNotProvided(address nftAddress, uint256 tokenId);
    error PlatformFeeTooLow(uint256 platformFee);
    error PlatformFeeTooHigh(uint256 platformFee);
    error MarketplaceBalanceLowCannotWithdrawCurrently();

    /* Custom Events */
    event ItemListed(
        address nftAddress,
        uint256 tokenId,
        address seller,
        uint256 price
    );
    event ItemPriceUpdated(
        address nftAddress,
        uint256 tokenId,
        uint256 newPrice
    );
    event ItemDelisted(address nftAddress, uint256 tokenId);
    event ItemSold(
        address nftAddress,
        uint256 tokenId,
        uint256 nftPrice,
        address buyer
    );
    event MarketplaceApprovalRemoved(address nftAddress, uint256 tokenId);
    event ItemRelisted(address nftAddress, uint256 tokenId, address seller);
    event WithdrawalSuccessful(address owner, uint256 amount);
    event ItemCurrentlyUnavailable(
        address nftAddress,
        uint256 tokenId,
        address buyer
    );
    event PlatformFeeUpdated(uint256 newPlatformFeePercentage);

    /* Custom Datatypes */
    struct Listing {
        address nftAddress;
        uint256 tokenId;
        address seller;
        uint256 price;
        bool isActive;
    }

    /* Contract Variables */
    mapping(bytes32 => Listing) listings;
    uint256 s_platformListingFeePercentage;
    uint256 immutable PERCENTAGE_BASIS = 1000;

    constructor(uint256 platformFee) Ownable(msg.sender) {
        if (platformFee < 100) revert PlatformFeeTooLow(platformFee);
        if (platformFee > 1000) revert PlatformFeeTooHigh(platformFee);

        s_platformListingFeePercentage = platformFee;
    }

    /* Helper Functions */
    function _distributePayments(uint256 itemPrice, address seller) internal {
        uint256 pltfrmFee = (itemPrice * s_platformListingFeePercentage) /
            PERCENTAGE_BASIS;

        //Refund excess ETH
        if (msg.value - itemPrice > 0)
            payable(msg.sender).sendValue(msg.value - itemPrice);

        //Transfer money to seller
        if (itemPrice - pltfrmFee > 0)
            payable(seller).sendValue(itemPrice - pltfrmFee);
    }

    /* Marketplace Core Functions */
    function listItem(
        address nftAddress,
        uint256 tokenId,
        uint256 price
    ) external checkValidItem(nftAddress, tokenId) {
        bytes32 uniqueId = _generateUniqueId(nftAddress, tokenId);

        //Check if listing already exists
        if (listings[uniqueId].isActive)
            revert ItemAlreadyExists(nftAddress, tokenId, msg.sender);

        //Check marketplace approval
        if (!_hasApproval(nftAddress, tokenId))
            revert MarketplaceNotApproved(nftAddress, tokenId, msg.sender);

        //Check if valid price
        if (price <= 0)
            revert InvalidListingPrice(nftAddress, tokenId, msg.sender, price);

        //Create new listing
        listings[uniqueId] = Listing(
            nftAddress,
            tokenId,
            msg.sender,
            price,
            true
        );
        emit ItemListed(nftAddress, tokenId, msg.sender, price);
    }

    function relistItem(address nftAddress, uint256 tokenId) external {
        bytes32 uniqueId = _generateUniqueId(nftAddress, tokenId);
        Listing storage item = listings[uniqueId];

        //Check if item exists
        if (item.nftAddress == address(0))
            revert ItemNotFound(nftAddress, tokenId);

        //Check if listing is deactivated
        if (item.isActive) revert ItemAlreadyActive(nftAddress, tokenId);

        //Check if approval is provided
        if (!_hasApproval(nftAddress, tokenId))
            revert ApprovalToMarketplaceNotProvided(nftAddress, tokenId);

        item.isActive = true;
        emit ItemRelisted(nftAddress, tokenId, item.seller);
    }

    function delistItem(address nftAddress, uint256 tokenId) public {
        bytes32 uniqueId = _generateUniqueId(nftAddress, tokenId);
        Listing memory item = listings[uniqueId];

        //Check if listing exists
        if (item.nftAddress == address(0))
            revert ItemNotFound(nftAddress, tokenId);

        //Check if requester is seller
        if (item.seller != msg.sender)
            revert OnlyListerCanDelistItem(nftAddress, tokenId);

        delete listings[uniqueId];
        emit ItemDelisted(nftAddress, tokenId);
    }

    function updateItemPrice(
        address nftAddress,
        uint256 tokenId,
        uint256 newPrice
    ) external {
        //Check if new price is  valid
        if (newPrice <= 0)
            revert InvalidUpdatedPrice(nftAddress, tokenId, newPrice);

        bytes32 uniqueId = _generateUniqueId(nftAddress, tokenId);
        Listing storage item = listings[uniqueId];

        //Check if requester is the seller
        if (item.seller != msg.sender)
            revert OnlySellerCanUpdateItemPrice(nftAddress, tokenId);

        //Check if listing exists
        if (!item.isActive) {
            if (item.nftAddress == address(0))
                revert ItemNotFound(nftAddress, tokenId);
            else revert RelistItemBeforeUpdatingPrice(nftAddress, tokenId);
        }

        //Update listing price
        listings[uniqueId].price = newPrice;
        emit ItemPriceUpdated(nftAddress, tokenId, newPrice);
    }

    function buyItem(
        address nftAddress,
        uint256 tokenId
    ) external payable nonReentrant {
        bytes32 uniqueId = _generateUniqueId(nftAddress, tokenId);
        Listing memory item = listings[uniqueId];

        //Check if item exists
        if (item.nftAddress == address(0))
            revert ItemNotFound(nftAddress, tokenId);

        //Check if item is active
        if (!item.isActive) {
            emit ItemCurrentlyUnavailable(nftAddress, tokenId, msg.sender);
            return;
        }

        //Check if enough ETH sent
        if (msg.value < item.price)
            revert NotEnoughETHSent(nftAddress, tokenId, item.price, msg.value);

        //Check if marketplace still has approval
        if (!_hasApproval(nftAddress, tokenId)) {
            listings[uniqueId].isActive = false;
            emit ItemCurrentlyUnavailable(nftAddress, tokenId, msg.sender);
            emit MarketplaceApprovalRemoved(nftAddress, tokenId);
            return;
        }

        //Transfer money
        _distributePayments(item.price, item.seller);

        //Transfer ownership
        _transferOwnership(nftAddress, tokenId, msg.sender);

        //Remove the listing and emit required event
        delete listings[uniqueId];
        emit ItemSold(nftAddress, tokenId, item.price, msg.sender);
    }

    /* Admin Functions */
    function updateListingFee(uint256 newPlatformFee) external onlyOwner {
        //Platform fee should be greater than 1 percent and less than 10 percent
        if (newPlatformFee < 100) revert PlatformFeeTooLow(newPlatformFee);
        if (newPlatformFee > 1000) revert PlatformFeeTooHigh(newPlatformFee);

        s_platformListingFeePercentage = newPlatformFee;
        emit PlatformFeeUpdated(newPlatformFee);
    }

    function withdrawMoney() external onlyOwner nonReentrant {
        //Maintain minimum balance of 1e5 in the contract for smooth functioning
        uint256 currBal = address(this).balance;
        if (currBal < 1e5)
            revert MarketplaceBalanceLowCannotWithdrawCurrently();

        payable(msg.sender).sendValue(currBal - 1e5);
        emit WithdrawalSuccessful(owner(), currBal - 1e5);
    }

    /* Getter Functions */
    function getItemInfo(
        address nftAddress,
        uint256 tokenId
    ) public view returns (Listing memory) {
        bytes32 uniqueId = _generateUniqueId(nftAddress, tokenId);

        return listings[uniqueId];
    }

    function getPlatformFeePercentage() public view returns (uint256) {
        return s_platformListingFeePercentage;
    }

    function getMarketplaceOwner() public view returns (address) {
        return owner();
    }
}
