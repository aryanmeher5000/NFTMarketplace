// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/interfaces/IERC721.sol";
import "@openzeppelin/contracts/interfaces/IERC2981.sol";
import "@openzeppelin/contracts/interfaces/IERC165.sol";
import "@openzeppelin/contracts/utils/Address.sol";

contract NFT_Marketplace is Ownable, ReentrancyGuard {
    using Address for address payable;
    error NoBalanceToWithdraw();
    error SellerNeitherOwnerNorApproved(
        address nftAddress,
        uint256 tokenId,
        address sender
    );
    error PlatformFeeTooHigh();
    error InvalidNFTAddress(address nftAddress);
    error PriceShouldBeGreaterThanZeroAndSmallerThanMaxETHSupply();
    error MarketplaceNotApproved(address nftAddress, uint256 tokenId);
    error SellerAmountAfterDeductionLessThanZero();

    /*----- Constants -----*/
    uint256 internal constant PERCENTAGE_BASIS = 10000;
    uint256 internal constant MAX_PLATFORM_FEE = 2000;
    uint256 internal constant MAX_PRICE = 1000000 ether; // Maximum listing price

    /*----- Variables -----*/
    mapping(address => uint256) internal s_balances;

    event BalanceWithdrawn(address indexed account, uint256 amount);
    event PlatformFeeUpdated(uint96 newFee);

    constructor() Ownable(msg.sender) {}

    /*----- Modifiers -----*/
    modifier checkValidation(
        address nftAddress,
        uint256 tokenId,
        address toBeVerified
    ) {
        if (!IERC165(nftAddress).supportsInterface(type(IERC721).interfaceId))
            revert InvalidNFTAddress(nftAddress);

        IERC721 nft = IERC721(nftAddress);
        address owner = nft.ownerOf(tokenId);

        if (
            owner != toBeVerified &&
            nft.getApproved(tokenId) != toBeVerified &&
            !nft.isApprovedForAll(owner, toBeVerified)
        )
            revert SellerNeitherOwnerNorApproved(
                nftAddress,
                tokenId,
                toBeVerified
            );

        if (!_hasApproval(owner, nftAddress, tokenId))
            revert MarketplaceNotApproved(nftAddress, tokenId);

        _;
    }

    modifier checkPrice(uint96 price) {
        if (price == 0 || price > MAX_PRICE)
            revert PriceShouldBeGreaterThanZeroAndSmallerThanMaxETHSupply();
        _;
    }

    /*----- Contract Functions -----*/
    function withdrawBalance() external nonReentrant {
        uint256 balance = s_balances[msg.sender];
        if (balance == 0) revert NoBalanceToWithdraw();

        // Update state before transfer
        s_balances[msg.sender] = 0;

        // Transfer balance
        payable(msg.sender).sendValue(balance);

        emit BalanceWithdrawn(msg.sender, balance);
    }

    /*----- Helper Functions -----*/
    function _getRoyaltyInfo(
        address nftAddress,
        uint256 tokenId,
        uint256 salePrice
    ) internal view returns (address receiver, uint256 amount) {
        try IERC2981(nftAddress).royaltyInfo(tokenId, salePrice) returns (
            address royaltyReceiver,
            uint256 royaltyAmount
        ) {
            return (royaltyReceiver, royaltyAmount);
        } catch {
            return (address(0), 0);
        }
    }

    function _calculateFees(
        address nftAddress,
        uint256 tokenId,
        uint96 price,
        uint256 feePercentage
    )
        internal
        view
        returns (
            uint256 platformFee,
            uint256 royaltyAmount,
            address royaltyReceiver
        )
    {
        platformFee = (price * feePercentage) / PERCENTAGE_BASIS;

        (royaltyReceiver, royaltyAmount) = _getRoyaltyInfo(
            nftAddress,
            tokenId,
            price
        );

        return (platformFee, royaltyAmount, royaltyReceiver);
    }

    function _distributePayments(
        uint96 sellingPrice,
        address nftSeller,
        uint256 platformFee,
        uint256 royaltyAmount,
        address royaltyReceiver
    ) internal {
        // Platform fee
        s_balances[owner()] += platformFee;

        // Royalty payment
        if (royaltyAmount > 0 && royaltyReceiver != address(0))
            payable(royaltyReceiver).sendValue(royaltyAmount);

        // Seller payment
        if (sellingPrice <= platformFee + royaltyAmount)
            revert SellerAmountAfterDeductionLessThanZero();
        payable(nftSeller).sendValue(
            sellingPrice - platformFee - royaltyAmount
        );
    }

    function _hasApproval(
        address nftOwner,
        address nftAddress,
        uint256 tokenId
    ) internal view returns (bool) {
        IERC721 nft = IERC721(nftAddress);
        return
            nft.getApproved(tokenId) == address(this) ||
            nft.isApprovedForAll(nftOwner, address(this));
    }

    /*----- Getter Functions -----*/
    function getBalance(address account) external view returns (uint256) {
        return s_balances[account];
    }

    function getMarketplaceOwner() public view returns (address) {
        return owner();
    }

    function getMaximumPlatformFeePercentage() public pure returns (uint256) {
        return MAX_PLATFORM_FEE;
    }
}
