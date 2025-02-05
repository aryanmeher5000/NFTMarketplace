// // SPDX-License-Identifier: MIT
// pragma solidity ^0.8.0;

// import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
// import "@openzeppelin/contracts/access/Ownable.sol";
// import "@openzeppelin/contracts/interfaces/IERC721.sol";
// import "@openzeppelin/contracts/interfaces/IERC2981.sol";
// import "./NFT_Marketplace.sol";

// error InvalidAuctionTime(uint256 startDate, uint256 endDate);
// error MinimumAuctionPriceInvalid(uint96 minAuctionPrice);
// error AuctionAlreadyExists(address nftAddress, uint256 tokenId, address sender);
// error AuctionEndedOrNotFound(address nftAddress, uint256 tokenId);
// error BiddingAmountCannotBeZero(address sender);
// error BiddingAmountTooLow(uint256 currentHighestBid, uint256 newBid);
// error AuctionHasEndedCannotBid(
//     address nftAddress,
//     uint256 tokenId,
//     address sender
// );

// contract NFT_Marketplace_Auctions is NFT_Marketplace {
//     /*----- Custom Data Types -----*/
//     struct NFT_Auction {
//         address seller;
//         uint96 minimumPrice;
//         bool isActive;
//         uint256 endsAt;
//         address highestBidder;
//         uint96 highestBid;
//     }

//     /*----- Marketplace Variables -----*/
//     uint256 public immutable s_maxAuctionTime;
//     uint256 public immutable s_minBidIncrement; // Minimum bid increase percentage (in basis points)

//     mapping(address => mapping(uint256 => NFT_Auction))
//         private s_nftAuctionListings;

//     /*----- Events -----*/
//     event AuctionStarted(
//         address indexed nftAddress,
//         uint256 indexed tokenId,
//         address indexed seller,
//         uint96 minimumPrice,
//         uint256 startTime,
//         uint256 endTime
//     );
//     event AuctionCanceled(
//         address indexed nftAddress,
//         uint256 indexed tokenId,
//         address indexed canceledBy
//     );
//     event AuctionEnded(
//         address indexed nftAddress,
//         uint256 indexed tokenId,
//         uint256 soldFor,
//         address indexed buyer,
//         address seller
//     );
//     event NewBidMade(
//         address indexed nftAddress,
//         uint256 indexed tokenId,
//         address indexed bidder,
//         uint96 biddingAmount
//     );

//     constructor(
//         uint256 maxAuctionTime,
//         uint256 minBidIncrement
//     ) NFT_Marketplace() {
//         require(maxAuctionTime > 0, "Max auction time must be positive");
//         require(
//             minBidIncrement > 0 && minBidIncrement <= 5000,
//             "Invalid min bid increment"
//         ); // Max 50% increase
//         s_maxAuctionTime = maxAuctionTime;
//         s_minBidIncrement = minBidIncrement;
//     }

//     /*----- Auction Related Functions -----*/
//     function auctionItem(
//         address nftAddress,
//         uint256 tokenId,
//         uint256 auctionEndsAt,
//         uint96 minAuctionPrice
//     )
//         external
//         validNFTAddress(nftAddress)
//         checkOwnerOrApproved(nftAddress, tokenId, msg.sender)
//         nonReentrant
//     {
//         if (s_nftAuctionListings[nftAddress][tokenId].isActive)
//             revert AuctionAlreadyExists(nftAddress, tokenId, msg.sender);

//         if (minAuctionPrice > MAX_PRICE)
//             revert MinimumAuctionPriceInvalid(minAuctionPrice);

//         uint256 currentTime = block.timestamp;
//         if (
//             auctionEndsAt <= currentTime ||
//             auctionEndsAt - currentTime > s_maxAuctionTime
//         ) revert InvalidAuctionTime(currentTime, auctionEndsAt);

//         // Approve NFT to contract
//         IERC721(nftAddress).approve(address(this), tokenId);

//         NFT_Auction memory newAuction = NFT_Auction({
//             seller: msg.sender,
//             minimumPrice: minAuctionPrice,
//             isActive: true,
//             endsAt: auctionEndsAt,
//             highestBidder: address(0),
//             highestBid: 0
//         });

//         s_nftAuctionListings[nftAddress][tokenId] = newAuction;

//         emit AuctionStarted(
//             nftAddress,
//             tokenId,
//             msg.sender,
//             minAuctionPrice,
//             currentTime,
//             auctionEndsAt
//         );
//     }

//     function cancelAuction(
//         address nftAddress,
//         uint256 tokenId
//     ) public checkOwnerOrApproved(nftAddress, tokenId, msg.sender) {
//         NFT_Auction storage auction = s_nftAuctionListings[nftAddress][tokenId];
//         if (!auction.isActive)
//             revert AuctionEndedOrNotFound(nftAddress, tokenId);

//         //Remburse highest bidder and remove listing
//         s_balances[auction.highestBidder] += auction.highestBid;
//         delete (s_nftAuctionListings[nftAddress][tokenId]);

//         emit AuctionCanceled(nftAddress, tokenId, auction.seller);
//     }

//     /*----- Bidding Related Functions -----*/
//     function bid(
//         address nftAddress,
//         uint256 tokenId
//     ) external payable nonReentrant {
//         if (msg.value == 0) revert BiddingAmountCannotBeZero(msg.sender);

//         NFT_Auction storage auction = s_nftAuctionListings[nftAddress][tokenId];

//         if (!auction.isActive || block.timestamp >= auction.endsAt)
//             revert AuctionHasEndedCannotBid(nftAddress, tokenId, msg.sender);

//         if (msg.value < auction.minimumPrice)
//             revert BiddingAmountTooLow(auction.minimumPrice, msg.value);

//         if (auction.highestBid > 0) {
//             uint256 minBidRequired = auction.highestBid +
//                 (auction.highestBid * s_minBidIncrement) /
//                 PERCENTAGE_BASIS;
//             if (msg.value < minBidRequired)
//                 revert BiddingAmountTooLow(minBidRequired, msg.value);

//             // Return previous highest bid
//             s_balances[auction.highestBidder] += auction.highestBid;
//         }

//         // Update auction state
//         auction.highestBidder = msg.sender;
//         auction.highestBid = uint96(msg.value);

//         emit NewBidMade(nftAddress, tokenId, msg.sender, uint96(msg.value));
//     }

//     function finalizeAuction(
//         address nftAddress,
//         uint256 tokenId
//     ) private nonReentrant {
//         NFT_Auction storage auction = s_nftAuctionListings[nftAddress][tokenId];
//         auction.isActive = false;

//         (address royaltyReceiver, uint256 royaltyAmount) = getRoyaltyInfo(
//             nftAddress,
//             tokenId,
//             auction.highestBid
//         );
//         uint256 platformFee = (uint256(s_platformFeePercentage) *
//             uint256(auction.highestBid)) / PERCENTAGE_BASIS;

//         s_balances[owner()] += platformFee;
//         s_balances[royaltyReceiver] += royaltyAmount;
//         s_balances[auction.seller] +=
//             auction.highestBid -
//             royaltyAmount -
//             platformFee;

//         delete (s_nftAuctionListings[nftAddress][tokenId]);
//         IERC721 nftInfo = IERC721(nftAddress);
//         address ogOwner = nftInfo.ownerOf(tokenId);
//         nftInfo.safeTransferFrom(ogOwner, auction.highestBidder, tokenId);

//         emit AuctionEnded(
//             nftAddress,
//             tokenId,
//             auction.highestBid,
//             auction.highestBidder,
//             auction.seller
//         );
//     }

//     /*----- View Functions -----*/
//     function getAuction(
//         address nftAddress,
//         uint256 tokenId
//     )
//         external
//         view
//         returns (
//             address seller,
//             uint96 minimumPrice,
//             bool isActive,
//             uint256 endsAt,
//             address highestBidder,
//             uint96 highestBid
//         )
//     {
//         NFT_Auction memory auction = s_nftAuctionListings[nftAddress][tokenId];
//         return (
//             auction.seller,
//             auction.minimumPrice,
//             auction.isActive,
//             auction.endsAt,
//             auction.highestBidder,
//             auction.highestBid
//         );
//     }

//     function getMinimumBidAmount(
//         address nftAddress,
//         uint256 tokenId
//     ) external view returns (uint256) {
//         NFT_Auction memory auction = s_nftAuctionListings[nftAddress][tokenId];

//         if (auction.highestBid > 0) {
//             return
//                 auction.highestBid +
//                 (auction.highestBid * s_minBidIncrement) /
//                 PERCENTAGE_BASIS;
//         }

//         return auction.minimumPrice;
//     }
// }
