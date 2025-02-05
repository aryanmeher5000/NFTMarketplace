// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/common/ERC2981.sol";

contract MockERC721 is ERC721, Ownable, ERC2981 {
    uint256 private _tokenIdCounter;

    // Mapping from tokenId to royalty info
    mapping(uint256 => address) private _royaltyReceivers;
    mapping(uint256 => uint256) private _royaltyAmounts; // In basis points (1% = 100, 100% = 10000)

    constructor() ERC721("MockNFT", "MNFT") Ownable(msg.sender) {}

    function mint(address to) external returns (uint256) {
        uint256 tokenId = _tokenIdCounter;
        _mint(to, tokenId);
        _tokenIdCounter++;

        return tokenId;
    }

    /**
     * @dev Set royalty information for a specific token.
     * @param tokenId The token ID
     * @param receiver The address that will receive the royalties
     * @param royaltyAmount The royalty amount in basis points (100 = 1%)
     */
    function setRoyalty(
        uint256 tokenId,
        address receiver,
        uint256 royaltyAmount
    ) external onlyOwner {
        require(royaltyAmount <= 10000, "Royalty too high"); // Maximum of 100% royalty
        _royaltyReceivers[tokenId] = receiver;
        _royaltyAmounts[tokenId] = royaltyAmount;
    }

    function royaltyInfo(
        uint256 tokenId,
        uint256 salePrice
    ) public view override returns (address receiver, uint256 royaltyAmount) {
        receiver = _royaltyReceivers[tokenId];
        royaltyAmount = (salePrice * _royaltyAmounts[tokenId]) / 10000;
    }

    function supportsInterface(
        bytes4 interfaceId
    ) public view virtual override(ERC721, ERC2981) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}
