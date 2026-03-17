const contractAddress = "0x5A61503788821dA79CafE6a1c93BE5EA7B396b7a";

const contractAbi = [
  "function mint() payable",
  "function mintPrice() view returns (uint256)",
  "function totalSupply() view returns (uint256)",
  "function MAX_SUPPLY() view returns (uint256)"
];

const connectButton = document.getElementById("connectButton");
const mintButton = document.getElementById("mintButton");
const statusEl = document.getElementById("status");
const mintPriceValue = document.getElementById("mintPriceValue");
const maxSupplyValue = document.getElementById("maxSupplyValue");
const totalSupplyValue = document.getElementById("totalSupplyValue");

let provider;
let signer;
let contract;

function setStatus(message) {
  statusEl.textContent = message;
}

async function loadContractStats() {
  if (!contract) {
    return;
  }

  const [mintPrice, maxSupply, totalSupply] = await Promise.all([
    contract.mintPrice(),
    contract.MAX_SUPPLY(),
    contract.totalSupply()
  ]);

  mintPriceValue.textContent = `${ethers.formatEther(mintPrice)} ETH`;
  maxSupplyValue.textContent = maxSupply.toString();
  totalSupplyValue.textContent = totalSupply.toString();
}

async function connectWallet() {
  if (!window.ethereum) {
    setStatus("MetaMask not detected. Install it to test the dApp.");
    return;
  }

  if (contractAddress === "0xYourDeployedContractAddress") {
    setStatus("Update frontend/app.js with the deployed contract address first.");
    return;
  }

  provider = new ethers.BrowserProvider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  signer = await provider.getSigner();
  contract = new ethers.Contract(contractAddress, contractAbi, signer);

  const address = await signer.getAddress();
  await loadContractStats();
  setStatus(`Connected: ${address}`);
}

async function mintNft() {
  if (!contract) {
    setStatus("Connect your wallet before minting.");
    return;
  }

  try {
    const mintPrice = await contract.mintPrice();
    setStatus("Mint transaction submitted. Confirm it in MetaMask.");
    const tx = await contract.mint({ value: mintPrice });
    await tx.wait();
    await loadContractStats();
    setStatus(`Mint successful. Tx hash: ${tx.hash}`);
  } catch (error) {
    setStatus(error.shortMessage || error.message);
  }
}

connectButton.addEventListener("click", connectWallet);
mintButton.addEventListener("click", mintNft);
