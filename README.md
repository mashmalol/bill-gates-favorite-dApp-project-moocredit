# MooCredits 🐄💨

A humorous yet functional Web3 dApp for tokenizing methane offset credits from cow emissions.

## Features

- **ERC1155 Smart Contract**: Multi-token standard for different fart batches
- **Batch Registration**: Register methane collection events with full metadata
- **On-Chain Metadata**: Farm name, cow breed, collection date, and methane offset stored on-chain
- **Credit System**: 1 credit = 10kg of CH₄ offset
- **Web3 Integration**: Connect wallet, view batches, and register new emissions
- **Digital Rain Background**: Cyberpunk-themed UI with animated background

## Tech Stack

### Smart Contract
- Solidity ^0.8.20
- OpenZeppelin Contracts (ERC1155, Ownable)
- Hardhat for deployment

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Wagmi + Viem for Web3 interactions
- ethers.js v6

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Deploy Smart Contract

First, compile and deploy the contract:

```bash
npx hardhat compile
npx hardhat run scripts/deploy.js --network localhost
```

Update the contract address in `src/utils/contract.ts`:

```typescript
export const CONTRACT_CONFIG: ContractConfig = {
  address: 'YOUR_DEPLOYED_CONTRACT_ADDRESS',
  chainId: 31337, // or your network's chain ID
};
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Connect Wallet

- Click "Connect Wallet" in the header
- Connect with MetaMask or another Web3 wallet
- Make sure you're on the correct network (localhost:8545 for local development)

## Usage

### Registering a Batch (Owner Only)

1. Navigate to "Register Batch" tab
2. Fill in:
   - Farm name
   - Cow breed
   - Methane offset in kg
   - Collection date
3. Click "Register Batch"
4. Confirm transaction in your wallet

### Viewing Batches

1. Navigate to "View Batches" tab
2. Browse all registered batches
3. Click on a batch to see detailed information
4. View your credit balance for each batch

## Smart Contract Functions

```solidity
// Register a new fart batch (owner only)
registerFartBatch(farmName, collectionDate, cowBreed, methaneOffsetKg)

// Get batch details
getFartBatch(batchId)

// Get metadata URI
uri(batchId)

// Standard ERC1155 functions
balanceOf(account, id)
```

## Configuration

### Supported Networks

Edit `src/components/Web3Provider.tsx` to add/remove networks:

```typescript
const config = createConfig({
  chains: [localhost, sepolia, mainnet],
  // ...
});
```

### WalletConnect Setup

Get a project ID from [WalletConnect Cloud](https://cloud.walletconnect.com) and update:

```typescript
const projectId = 'YOUR_WALLETCONNECT_PROJECT_ID';
```

## Project Structure

```
cowfart-project/
├── contracts/
│   └── cowfart.sol              # MooCredits smart contract
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Main page
│   │   └── globals.css          # Global styles
│   ├── components/
│   │   ├── WalletConnect.tsx    # Wallet connection
│   │   ├── RegisterBatch.tsx    # Batch registration form
│   │   ├── BatchList.tsx        # List of all batches
│   │   ├── BatchDetails.tsx     # Detailed batch view
│   │   ├── DigitalRain.tsx      # Background animation
│   │   └── Web3Provider.tsx     # Web3 context provider
│   ├── types/
│   │   └── index.ts             # TypeScript types
│   └── utils/
│       ├── abi.ts               # Contract ABI
│       └── contract.ts          # Contract config & helpers
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Deployment

### Deploy to Production

1. Build the frontend:
```bash
npm run build
```

2. Deploy the contract to your target network (e.g., Sepolia, Mainnet)

3. Update contract address and chain ID in config

4. Deploy frontend to Vercel, Netlify, or your preferred hosting

## License

MIT

## Contributing

This is a humorous project but contributions are welcome! Feel free to:
- Add new features
- Improve the UI
- Optimize gas usage
- Add tests

## Disclaimer

This project is for educational and entertainment purposes. While functional, it's meant to demonstrate Web3 concepts with humor. Always audit smart contracts before deploying to mainnet with real value.

---

Made with 💚 and a sense of humor about climate solutions.
