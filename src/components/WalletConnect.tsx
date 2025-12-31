'use client';

import { useState, useEffect } from 'react';
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { formatAddress } from '@/utils/contract';

export default function WalletConnect() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex items-center gap-4">
      {isConnected && address ? (
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-dark-card rounded-lg border border-primary/30">
            <p className="text-sm text-gray-400">Connected</p>
            <p className="text-neon-green font-mono">{formatAddress(address)}</p>
          </div>
          <button
            onClick={() => disconnect()}
            className="px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg border border-red-600/50 transition-all duration-200"
          >
            Disconnect
          </button>
        </div>
      ) : (
        <div className="flex gap-2">
          {connectors.map((connector) => (
            <button
              key={connector.id}
              onClick={() => connect({ connector })}
              className="px-6 py-3 bg-primary hover:bg-secondary text-white rounded-lg border border-accent/50 transition-all duration-200 shadow-lg shadow-primary/20 hover:shadow-primary/40"
            >
              Connect {connector.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
