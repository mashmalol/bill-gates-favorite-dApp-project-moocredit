import { ContractConfig } from '@/types';

// Update this with your deployed contract address
export const CONTRACT_CONFIG: ContractConfig = {
  address: '0x0000000000000000000000000000000000000000', // Replace with deployed address
  chainId: 31337, // Localhost - change to 1 for mainnet, 11155111 for Sepolia, etc.
};

export const SUPPORTED_CHAINS = [
  {
    id: 31337,
    name: 'Localhost',
    nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    rpcUrls: {
      default: { http: ['http://127.0.0.1:8545'] },
      public: { http: ['http://127.0.0.1:8545'] },
    },
  },
  // Add more chains as needed
] as const;

export const formatAddress = (address: string): string => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const formatDate = (timestamp: bigint): string => {
  const date = new Date(Number(timestamp) * 1000);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatCredits = (credits: bigint): string => {
  return credits.toString();
};
