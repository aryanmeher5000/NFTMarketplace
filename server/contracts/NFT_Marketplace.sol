// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/interfaces/IERC721.sol";
import "@openzeppelin/contracts/interfaces/IERC2981.sol";
import "@openzeppelin/contracts/utils/Address.sol";

error WithdrawalFailed();
error NoBalanceToWithdraw();
error SellerNeitherOwnerNorApproved(
    address nftAddress,
    uint256 tokenId,
    address sender
);
error PlatformFeeTooHigh();
error InvalidNFTAddress(address nftAddress);

contract NFT_Marketplace is Ownable, ReentrancyGuard {
    using Address for address payable;

    /*----- Constants -----*/
    uint256 internal constant PERCENTAGE_BASIS = 10000;
    uint256 internal constant MAX_PLATFORM_FEE = 2000;
    uint256 internal constant MAX_PRICE = 1000000 ether; // Maximum listing price

    /*----- Variables -----*/
    mapping(address => uint256) internal s_balances;

    event BalanceWithdrawn(address indexed account, uint256 amount);
    event PlatformFeeUpdated(uint96 newFee);

    constructor() Ownable(msg.sender) {}

    modifier checkOwnerOrApproved(
        address nftAddress,
        uint256 tokenId,
        address toBeVerified
    ) {
        IERC721 nft = IERC721(nftAddress);
        address owner = nft.ownerOf(tokenId);

        bool isOwner = owner == toBeVerified;
        bool isApproved = nft.getApproved(tokenId) == toBeVerified;
        bool isApprovedForAll = nft.isApprovedForAll(owner, toBeVerified);

        if (!isOwner && !isApproved && !isApprovedForAll) {
            revert SellerNeitherOwnerNorApproved(
                nftAddress,
                tokenId,
                toBeVerified
            );
        }
        _;
    }

    modifier validNFTAddress(address nftAddress) {
        if (nftAddress.code.length == 0) revert InvalidNFTAddress(nftAddress);
        if (!IERC165(nftAddress).supportsInterface(type(IERC721).interfaceId)) {
            revert InvalidNFTAddress(nftAddress);
        }
        _;
    }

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
    function getRoyaltyInfo(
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

    function _revokeApproval(address nftAddress, uint256 tokenId) internal {
        IERC721 nft = IERC721(nftAddress);
        if (nft.getApproved(tokenId) == address(this)) {
            nft.approve(address(0), tokenId);
        }
    }

    function calcRoyaltyPercentage(
        address nftAddress,
        uint256 tokenId,
        uint96 price
    ) internal view returns (uint256) {
        (, uint256 royaltyAmount) = getRoyaltyInfo(nftAddress, tokenId, price);
        uint256 royaltyPercentage = (royaltyAmount / price) * PERCENTAGE_BASIS;
        return royaltyPercentage;
    }

    /*----- Getter Functions -----*/
    function getBalance(address account) external view returns (uint256) {
        return s_balances[account];
    }

    function getMarketplaceOwner() public view returns (address) {
        return owner();
    }
}
