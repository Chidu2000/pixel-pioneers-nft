const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("PixelPioneersNFT", function () {
  async function deployFixture() {
    const [owner, buyer, otherAccount] = await ethers.getSigners();
    const Contract = await ethers.getContractFactory("PixelPioneersNFT");
    const contract = await Contract.deploy("ipfs://pixel-pioneers/");
    await contract.waitForDeployment();

    return { contract, owner, buyer, otherAccount };
  }

  it("mints an NFT when enough ETH is sent", async function () {
    const { contract, buyer } = await deployFixture();
    const mintPrice = await contract.mintPrice();

    await expect(contract.connect(buyer).mint({ value: mintPrice }))
      .to.emit(contract, "Minted")
      .withArgs(buyer.address, 1);

    expect(await contract.ownerOf(1)).to.equal(buyer.address);
    expect(await contract.totalSupply()).to.equal(1);
    expect(await contract.tokenURI(1)).to.equal("ipfs://pixel-pioneers/1.json");
  });

  it("reverts when the minter does not send enough ETH", async function () {
    const { contract, buyer } = await deployFixture();

    await expect(contract.connect(buyer).mint({ value: ethers.parseEther("0.001") })).to.be.revertedWith(
      "Insufficient ETH sent"
    );
  });

  it("lets the owner update the mint price", async function () {
    const { contract } = await deployFixture();
    const newPrice = ethers.parseEther("0.02");

    await contract.setMintPrice(newPrice);

    expect(await contract.mintPrice()).to.equal(newPrice);
  });

  it("blocks non-owners from changing the mint price", async function () {
    const { contract, buyer } = await deployFixture();

    await expect(contract.connect(buyer).setMintPrice(ethers.parseEther("0.02"))).to.be.revertedWith(
      "Ownable: caller is not the owner"
    );
  });

  it("lets the owner withdraw mint proceeds", async function () {
    const { contract, owner, buyer } = await deployFixture();
    const mintPrice = await contract.mintPrice();

    await contract.connect(buyer).mint({ value: mintPrice });

    await expect(() => contract.withdraw()).to.changeEtherBalances([owner, contract], [mintPrice, -mintPrice]);
  });

  it("stops minting once the collection sells out", async function () {
    const { contract, buyer, otherAccount } = await deployFixture();
    const mintPrice = await contract.mintPrice();

    for (let i = 0; i < 50; i += 1) {
      await contract.connect(buyer).mint({ value: mintPrice });
      await contract.connect(otherAccount).mint({ value: mintPrice });
    }

    expect(await contract.totalSupply()).to.equal(100);

    await expect(contract.connect(buyer).mint({ value: mintPrice })).to.be.revertedWith("Sold out");
  });
});
