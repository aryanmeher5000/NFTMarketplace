// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/interfaces/IERC721.sol";
import "@openzeppelin/contracts/interfaces/IERC2981.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "./NFT_Marketplace.sol";

error ListingPriceInvalid(uint256 price);
error ItemDelistedOrDoesNotExist(address nftAddress, uint256 tokenId);
error ListingAlreadyExists(address nftAddress, uint256 tokenId);
error NotEnoughETHSent(
    address nftAddress,
    uint256 tokenId,
    uint256 amountSent,
    uint256 amountRequired
);
error RefundForRemainingETHFailed(
    address nftAddress,
    uint256 tokenId,
    address sender
);
error MarketplaceNotApproved();
error NFTTransferFailed(bytes reason);
error RefundFailed();
error ETHRefundFailed(address sender);

contract NFT_Marketplace_Listings is NFT_Marketplace {
    using Address for address payable;

    /*----- Custom Data Types -----*/
    struct NFT_Listing {
        address seller;
        uint96 price;
        bool isActive;
    }

    /*----- Marketplace Variables -----*/
    uint96 private s_platformListingFeePercentage;
    mapping(address => mapping(uint256 => NFT_Listing)) private s_nftListings;

    /*----- Events -----*/
    event ItemListed(
        address indexed nftAddress,
        uint256 indexed tokenId,
        address indexed seller,
        uint96 price,
        uint256 royaltyPercentage
    );
    event ListingPriceUpdated(
        address indexed nftAddress,
        uint256 indexed tokenId,
        uint96 newPrice
    );
    event ItemDelisted(address indexed nftAddress, uint256 indexed tokenId);
    event ItemSold(
        address indexed nftAddress,
        uint256 indexed tokenId,
        address indexed soldTo,
        uint96 price,
        uint256 platformFee,
        uint256 royaltyAmount
    );

    constructor(uint96 platformListingFeePercentage) {
        if (platformListingFeePercentage > MAX_PLATFORM_FEE)
            revert PlatformFeeTooHigh();
        s_platformListingFeePercentage = platformListingFeePercentage;
    }

    /*----- Modifiers -----*/
    modifier checkPrice(uint96 price) {
        if (price == 0 || price > MAX_PRICE) revert ListingPriceInvalid(price);
        _;
    }

    modifier checkListingExists(address nftAddress, uint256 tokenId) {
        if (!s_nftListings[nftAddress][tokenId].isActive) {
            revert ItemDelistedOrDoesNotExist(nftAddress, tokenId);
        }
        _;
    }

    /*----- Listing Related Functions -----*/
    function listItem(
        address nftAddress,
        uint256 tokenId,
        uint96 price
    )
        external
        validNFTAddress(nftAddress)
        checkOwnerOrApproved(nftAddress, tokenId, msg.sender)
    {
        if (price == 0 || price > MAX_PRICE) revert ListingPriceInvalid(price);

        if (s_nftListings[nftAddress][tokenId].isActive)
            revert ListingAlreadyExists(nftAddress, tokenId);

        address nftOwner = IERC721(nftAddress).ownerOf(tokenId);
        s_nftListings[nftAddress][tokenId] = NFT_Listing(nftOwner, price, true);

        uint256 royaltyPercentage = calcRoyaltyPercentage(
            nftAddress,
            tokenId,
            price
        );

        emit ItemListed(
            nftAddress,
            tokenId,
            nftOwner,
            price,
            royaltyPercentage
        );
    }

    function updateListingPrice(
        address nftAddress,
        uint256 tokenId,
        uint96 newPrice
    )
        external
        checkOwnerOrApproved(nftAddress, tokenId, msg.sender)
        checkListingExists(nftAddress, tokenId)
    {
        if (newPrice == 0 || newPrice > MAX_PRICE)
            revert ListingPriceInvalid(newPrice);

        s_nftListings[nftAddress][tokenId].price = newPrice;
        emit ListingPriceUpdated(nftAddress, tokenId, newPrice);
    }

    function delistItem(
        address nftAddress,
        uint256 tokenId
    )
        external
        checkOwnerOrApproved(nftAddress, tokenId, msg.sender)
        checkListingExists(nftAddress, tokenId)
    {
        delete s_nftListings[nftAddress][tokenId];

        emit ItemDelisted(nftAddress, tokenId);
    }

    /*----- Finance Related Functions -----*/
    function buyItem(
        address nftAddress,
        uint256 tokenId
    ) external payable nonReentrant checkListingExists(nftAddress, tokenId) {
        NFT_Listing memory nft = s_nftListings[nftAddress][tokenId];

        if (msg.value < nft.price)
            revert NotEnoughETHSent(nftAddress, tokenId, msg.value, nft.price);

        (address royaltyReceiver, uint256 royaltyAmount) = getRoyaltyInfo(
            nftAddress,
            tokenId,
            nft.price
        );

        uint256 platformFee = (s_platformListingFeePercentage * nft.price) /
            PERCENTAGE_BASIS;
        uint256 sellerAmount = nft.price - royaltyAmount - platformFee;
        address seller = nft.seller;

        // Check approval before proceeding
        if (IERC721(nftAddress).getApproved(tokenId) != address(this))
            revert MarketplaceNotApproved();

        // Transfer NFT before modifying state
        IERC721(nftAddress).safeTransferFrom(seller, msg.sender, tokenId);

        // Update balances safely
        s_balances[owner()] += platformFee;
        s_balances[seller] += sellerAmount;
        if (royaltyReceiver != address(0) && royaltyAmount > 0)
            s_balances[royaltyReceiver] += royaltyAmount;

        // Delete listing only after successful transfer
        delete s_nftListings[nftAddress][tokenId];

        // Refund excess ETH safely
        uint256 excess = msg.value - nft.price;
        if (excess > 0) payable(msg.sender).sendValue(excess);

        emit ItemSold(
            nftAddress,
            tokenId,
            msg.sender,
            nft.price,
            platformFee,
            royaltyAmount
        );
    }

    /*----- Admin Functions -----*/
    function updatePlatformListingFee(uint96 newFee) external onlyOwner {
        if (newFee > MAX_PLATFORM_FEE) revert PlatformFeeTooHigh();
        s_platformListingFeePercentage = newFee;
        emit PlatformFeeUpdated(newFee);
    }

    /*----- Getter functions -----*/
    function getPlatformListingFee() public view returns (uint96) {
        return s_platformListingFeePercentage;
    }

    function getListing(
        address nftAddress,
        uint256 tokenId
    ) public view validNFTAddress(nftAddress) returns (NFT_Listing memory) {
        NFT_Listing memory listing = s_nftListings[nftAddress][tokenId];

        if (!listing.isActive)
            revert ItemDelistedOrDoesNotExist(nftAddress, tokenId);

        return listing;
    }
}
