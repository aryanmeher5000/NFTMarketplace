// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/interfaces/IERC721.sol";
import "@openzeppelin/contracts/interfaces/IERC2981.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "./NFT_Marketplace.sol";

contract NFT_Marketplace_Listings is NFT_Marketplace {
    using Address for address payable;

    error ItemDelistedOrNotFound(address nftAddress, uint256 tokenId);
    error ListingAlreadyExists(address nftAddress, uint256 tokenId);
    error NotEnoughETHSent(
        address nftAddress,
        uint256 tokenId,
        uint256 amountSent,
        uint256 amountRequired
    );
    error NFTTransferFailed(bytes reason);
    error NotAuthorizedToPerformThisAction(
        address nftAddress,
        uint256 tokenId,
        address sender
    );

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
        uint96 price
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
        address indexed seller,
        address owner,
        address buyer,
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
    modifier checkListingExists(address nftAddress, uint256 tokenId) {
        if (!s_nftListings[nftAddress][tokenId].isActive) {
            revert ItemDelistedOrNotFound(nftAddress, tokenId);
        }
        _;
    }

    modifier checkIsSeller(address nftAddress, uint256 tokenId) {
        if (s_nftListings[nftAddress][tokenId].seller != msg.sender)
            revert NotAuthorizedToPerformThisAction(
                nftAddress,
                tokenId,
                msg.sender
            );

        _;
    }

    /*----- Listing Related Functions -----*/
    function listItem(
        address nftAddress,
        uint256 tokenId,
        uint96 price
    )
        external
        checkValidation(nftAddress, tokenId, msg.sender)
        checkPrice(price)
    {
        if (s_nftListings[nftAddress][tokenId].isActive)
            revert ListingAlreadyExists(nftAddress, tokenId);

        s_nftListings[nftAddress][tokenId] = NFT_Listing(
            msg.sender,
            price,
            true
        );

        emit ItemListed(nftAddress, tokenId, msg.sender, price);
    }

    function updateListingPrice(
        address nftAddress,
        uint256 tokenId,
        uint96 newPrice
    )
        external
        checkListingExists(nftAddress, tokenId)
        checkIsSeller(nftAddress, tokenId)
        checkPrice(newPrice)
    {
        s_nftListings[nftAddress][tokenId].price = newPrice;
        emit ListingPriceUpdated(nftAddress, tokenId, newPrice);
    }

    function delistItem(
        address nftAddress,
        uint256 tokenId
    )
        external
        checkListingExists(nftAddress, tokenId)
        checkIsSeller(nftAddress, tokenId)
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

        // Check approval before proceeding
        address nftOwner = IERC721(nftAddress).ownerOf(tokenId);
        if (!_hasApproval(nftOwner, nftAddress, tokenId))
            revert MarketplaceNotApproved(nftAddress, tokenId);

        (
            uint256 platformFee,
            uint256 royaltyAmount,
            address royaltyReciever
        ) = _calculateFees(
                nftAddress,
                tokenId,
                nft.price,
                s_platformListingFeePercentage
            );

        // Refund excess ETH safely
        uint256 excess = msg.value - nft.price;
        if (excess > 0) payable(msg.sender).sendValue(excess);

        // Update balances safely
        _distributePayments(
            nft.price,
            nft.seller,
            platformFee,
            royaltyAmount,
            royaltyReciever
        );

        //Transfer NFT
        IERC721(nftAddress).safeTransferFrom(nftOwner, msg.sender, tokenId);

        // Delete listing only after successful transfer
        address seller = nft.seller;
        delete s_nftListings[nftAddress][tokenId];

        emit ItemSold(
            nftAddress,
            tokenId,
            seller,
            nftOwner,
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

    function getListingInfo(
        address nftAddress,
        uint256 tokenId
    )
        public
        view
        returns (
            address nftListingAddress,
            uint256 listingTokenId,
            address seller,
            uint96 price,
            bool isActive
        )
    {
        NFT_Listing memory listing = s_nftListings[nftAddress][tokenId];

        return (
            nftAddress,
            tokenId,
            listing.seller,
            listing.price,
            listing.isActive
        );
    }
}
