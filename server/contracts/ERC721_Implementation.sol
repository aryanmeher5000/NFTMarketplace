// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";

contract ERC721_Implementation is ERC721 {
    uint256 private _tokenIdCounter; // Tracks the next token ID

    event Minted(address indexed owner, uint256 tokenId);

    constructor() ERC721("MockNFT", "MNFT") {
        _tokenIdCounter = 1; // Start token IDs from 1
    }

    function mint(address to) external returns (uint256) {
        uint256 tokenId = _tokenIdCounter; // Get current token ID
        _mint(to, tokenId); // Mint the NFT
        _tokenIdCounter++; // Increment for the next mint

        emit Minted(to, tokenId); // Emit event for tracking
        return tokenId;
    }

    function totalMinted() external view returns (uint256) {
        return _tokenIdCounter - 1; // Since counter starts at 1
    }

    function supportsInterface(
        bytes4 interfaceId
    ) public view virtual override(ERC721) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}
