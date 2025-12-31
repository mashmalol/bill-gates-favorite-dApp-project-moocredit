'use client';

import { useReadContract, useAccount } from 'wagmi';
import { MOOCREDITS_ABI } from '@/utils/abi';
import { CONTRACT_CONFIG, formatDate, formatCredits } from '@/utils/contract';

interface BatchDetailsProps {
  batchId: number;
}

export default function BatchDetails({ batchId }: BatchDetailsProps) {
  const { address } = useAccount();

  const { data: batch } = useReadContract({
    address: CONTRACT_CONFIG.address,
    abi: MOOCREDITS_ABI,
    functionName: 'getFartBatch',
    args: [BigInt(batchId)],
  });

  const { data: balance } = useReadContract({
    address: CONTRACT_CONFIG.address,
    abi: MOOCREDITS_ABI,
    functionName: 'balanceOf',
    args: address ? [address, BigInt(batchId)] : undefined,
  });

  if (!batch) {
    return (
      <div className="bg-dark-card rounded-xl p-8 border border-primary/30">
        <p className="text-gray-400">Loading batch details...</p>
      </div>
    );
  }

  return (
    <div className="bg-dark-card rounded-xl p-8 border border-primary/30 shadow-xl">
      <div className="flex justify-between items-start mb-6">
        <h2 className="text-3xl font-bold text-accent">Batch #{batchId}</h2>
        <span className="px-4 py-2 bg-primary/20 text-neon-green rounded-lg text-lg border border-primary/50 font-bold">
          {formatCredits(batch.totalCredits)} Credits
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="space-y-4">
          <div className="bg-dark rounded-lg p-4 border border-primary/20">
            <p className="text-gray-500 text-sm mb-1">Farm Name</p>
            <p className="text-white text-lg font-semibold">{batch.farmName}</p>
          </div>

          <div className="bg-dark rounded-lg p-4 border border-primary/20">
            <p className="text-gray-500 text-sm mb-1">Cow Breed</p>
            <p className="text-white text-lg font-semibold">{batch.cowBreed}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-dark rounded-lg p-4 border border-primary/20">
            <p className="text-gray-500 text-sm mb-1">Collection Date</p>
            <p className="text-white text-lg font-semibold">{formatDate(batch.collectionDate)}</p>
          </div>

          <div className="bg-dark rounded-lg p-4 border border-primary/20">
            <p className="text-gray-500 text-sm mb-1">Methane Offset</p>
            <p className="text-white text-lg font-semibold">{batch.methaneOffsetKg.toString()} kg CH₄</p>
          </div>
        </div>
      </div>

      {address && balance !== undefined && (
        <div className="bg-primary/10 rounded-lg p-4 border border-primary/30">
          <p className="text-gray-400 text-sm mb-1">Your Balance</p>
          <p className="text-neon-green text-2xl font-bold">{formatCredits(balance)} Credits</p>
        </div>
      )}

      <div className="mt-6 pt-6 border-t border-primary/20">
        <h3 className="text-lg font-semibold text-white mb-3">Impact Summary</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-3xl font-bold text-accent">{batch.methaneOffsetKg.toString()}</p>
            <p className="text-gray-500 text-sm">kg CH₄</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-accent">{(Number(batch.methaneOffsetKg) * 28).toString()}</p>
            <p className="text-gray-500 text-sm">kg CO₂ eq</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-accent">{formatCredits(batch.totalCredits)}</p>
            <p className="text-gray-500 text-sm">Credits</p>
          </div>
        </div>
      </div>
    </div>
  );
}
