// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721Enumerable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

contract PixelPioneersNFT is ERC721Enumerable, Ownable {
    using Strings for uint256;

    uint256 public constant MAX_SUPPLY = 100;
    uint256 public mintPrice = 0.01 ether;
    string private baseTokenURI;

    event Minted(address indexed minter, uint256 indexed tokenId);

    constructor(
        string memory initialBaseURI
    ) ERC721("Pixel Pioneers", "PXP") {
        baseTokenURI = initialBaseURI;
    }

    function mint() external payable {
        require(totalSupply() < MAX_SUPPLY, "Sold out");
        require(msg.value >= mintPrice, "Insufficient ETH sent");

        uint256 tokenId = totalSupply() + 1;
        _safeMint(msg.sender, tokenId);
        emit Minted(msg.sender, tokenId);
    }

    function setMintPrice(uint256 newPrice) external onlyOwner {
        mintPrice = newPrice;
    }

    function setBaseURI(string calldata newBaseURI) external onlyOwner {
        baseTokenURI = newBaseURI;
    }

    function withdraw() external onlyOwner {
        (bool success, ) = payable(owner()).call{value: address(this).balance}("");
        require(success, "Withdraw failed");
    }

    function _baseURI() internal view override returns (string memory) {
        return baseTokenURI;
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        require(_exists(tokenId), "ERC721Metadata: URI query for nonexistent token");

        return string.concat(baseTokenURI, tokenId.toString(), ".json");
    }
}
