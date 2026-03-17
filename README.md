# Pixel Pioneers NFT

A beginner-friendly Web3 portfolio project built with Solidity, Hardhat, ethers.js, and Ethereum testnet deployment.

## What it does

- Deploys an `ERC-721` NFT collection called `Pixel Pioneers`
- Allows anyone to mint one NFT by paying `0.01 ETH`
- Caps collection supply at `100`
- Lets the contract owner update the mint price and withdraw funds
- Includes a simple frontend that connects to MetaMask and calls the smart contract
- Includes sample NFT metadata ready to upload to IPFS

## Why this project is useful for a recruiter

This repository demonstrates the basic Web3 workflow:

- writing a Solidity smart contract
- using OpenZeppelin standards
- compiling and deploying with Hardhat
- connecting a frontend to MetaMask
- sending an on-chain transaction from the UI

## Stack

- Solidity
- Hardhat
- OpenZeppelin Contracts
- ethers.js
- HTML, CSS, JavaScript
- Ethereum Sepolia testnet

## Project structure

```text
contracts/          Solidity smart contracts
scripts/            Hardhat deployment scripts
frontend/           Simple wallet-connected UI
metadata/           Sample NFT metadata files
hardhat.config.js   Hardhat configuration
```

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Copy the environment file and fill in your values:

```bash
copy .env.example .env
```

Set:

- `SEPOLIA_RPC_URL`
- `PRIVATE_KEY`
- `BASE_URI` pointing to your uploaded IPFS metadata folder

3. Compile the contract:

```bash
npm run compile
```

4. Deploy to Sepolia:

```bash
npm run deploy:sepolia
```

5. Copy the deployed contract address into `frontend/app.js`

6. Start the frontend:

```bash
npm run serve:frontend
```

7. Open the frontend URL in a browser with MetaMask enabled

## Contract notes

The contract lives in `contracts/PixelPioneersNFT.sol` and includes:

- `mint()` for public minting
- `setMintPrice()` for admin pricing updates
- `setBaseURI()` for metadata updates
- `withdraw()` for owner withdrawals

## Tests

This project includes basic Hardhat tests for:

- successful minting
- insufficient payment reverts
- owner-only admin actions
- owner withdrawal
- sellout behavior at max supply

Run them with:

```bash
npm test
```

## Metadata and IPFS

Sample metadata is included in [metadata/README.md](./metadata/README.md). For a stronger recruiter demo:

- create 2 to 5 sample images
- upload images to IPFS
- update the JSON metadata image fields
- upload the metadata folder to IPFS
- set that metadata CID as `BASE_URI` in `.env`

<!-- ## Suggested next improvements

- add whitelist minting
- add per-wallet mint limits
- upload metadata and artwork to IPFS
- verify the contract on Etherscan
- add wallet-specific mint limits
- display minted NFTs in the frontend -->
