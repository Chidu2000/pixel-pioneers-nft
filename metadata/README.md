# Metadata Notes

This folder contains sample metadata for the `Pixel Pioneers` NFTs.

## How to use it

1. Create artwork files such as `1.png`, `2.png`, and so on.
2. Upload the artwork folder to IPFS.
3. Replace the `image` values in each JSON file with the real IPFS image CID.
4. Upload this metadata folder to IPFS.
5. Use that metadata folder CID as the base URI when deploying the contract.

If your metadata folder CID is:

```text
ipfs://QmExampleMetadataCid/
```

Then token `1` resolves to:

```text
ipfs://QmExampleMetadataCid/1.json
```
