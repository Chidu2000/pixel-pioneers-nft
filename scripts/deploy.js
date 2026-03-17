const hre = require("hardhat");
require("dotenv").config();

async function main() {
  const baseURI = process.env.BASE_URI || "ipfs://QmReplaceThisWithYourMetadataFolder/";
  const contractFactory = await hre.ethers.getContractFactory("PixelPioneersNFT");
  const contract = await contractFactory.deploy(baseURI);

  await contract.waitForDeployment();

  console.log("PixelPioneersNFT deployed to:", await contract.getAddress());
  console.log("Base URI:", baseURI);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
