// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/interfaces/IERC721.sol";
import "@openzeppelin/contracts/interfaces/IERC165.sol";
import "@openzeppelin/contracts/utils/Address.sol";

contract Marketplace {
    //Using the openZeppelin function for ETH transfers
    using Address for address payable;

    error InvalidItem(address nftAddress, uint256 tokenId);
    error SellerNeitherOwnerNorApproved(address nftAddress, uint256 tokenId);
    error MarketplaceBalanceLowCannotWithdraw(uint256 marketplaceBalance);

    event BalanceWithdrawn(uint256 amount);

    modifier checkValidItem(address nftAddress, uint256 tokenId) {
        //Check if address of nft is 0x0
        if (nftAddress == address(0)) revert InvalidItem(nftAddress, tokenId);

        //Check if IERC721 is supported
        if (!IERC165(nftAddress).supportsInterface(type(IERC721).interfaceId))
            revert InvalidItem(nftAddress, tokenId);

        //Check if seller is approved to handle this item
        IERC721 nft = IERC721(nftAddress);
        address owner = nft.ownerOf(tokenId);
        address toBeVerified = msg.sender;

        if (
            owner != toBeVerified &&
            nft.getApproved(tokenId) != toBeVerified &&
            !nft.isApprovedForAll(owner, toBeVerified)
        ) revert SellerNeitherOwnerNorApproved(nftAddress, tokenId);

        _;
    }

    function _generateUniqueId(
        address nftAddress,
        uint256 tokenId
    ) internal pure returns (bytes32) {
        return keccak256(abi.encodePacked(nftAddress, tokenId));
    }

    function _hasApproval(
        address nftAddress,
        uint256 tokenId
    ) internal view returns (bool) {
        IERC721 nft = IERC721(nftAddress);
        address nftOwner = nft.ownerOf(tokenId);
        return
            nft.getApproved(tokenId) == address(this) ||
            nft.isApprovedForAll(nftOwner, address(this));
    }

    function _transferOwnership(
        address nftAddress,
        uint256 tokenId,
        address transferTo
    ) internal {
        IERC721 erc721 = IERC721(nftAddress);
        address owner = erc721.ownerOf(tokenId);

        erc721.safeTransferFrom(owner, transferTo, tokenId);
    }

    function _withdrawMoney(
        uint256 minPlatformBalance,
        address owner
    ) internal {
        uint256 contractBalance = address(this).balance;

        if (contractBalance <= minPlatformBalance)
            revert MarketplaceBalanceLowCannotWithdraw(contractBalance);

        payable(owner).sendValue(contractBalance - minPlatformBalance);
        emit BalanceWithdrawn(contractBalance - minPlatformBalance);
    }
}
