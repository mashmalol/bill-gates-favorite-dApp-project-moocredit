'use client';

import { useState } from 'react';
import { useReadContract } from 'wagmi';
import { MOOCREDITS_ABI } from '@/utils/abi';
import { CONTRACT_CONFIG, formatDate, formatCredits } from '@/utils/contract';
import { BatchWithId } from '@/types';
import BatchDetails from './BatchDetails';

export default function BatchList() {
  const [selectedBatch, setSelectedBatch] = useState<number | null>(null);
  const [maxBatches] = useState(10); // In production, get this from contract events

  // This is a simplified approach - in production, use event logs to get all batches
  const batches: BatchWithId[] = [];

  for (let i = 0; i < maxBatches; i++) {
    const { data } = useReadContract({
      address: CONTRACT_CONFIG.address,
      abi: MOOCREDITS_ABI,
      functionName: 'getFartBatch',
      args: [BigInt(i)],
    });

    if (data && data.totalCredits > 0n) {
      batches.push({
        batchId: i,
        farmName: data.farmName,
        collectionDate: data.collectionDate,
        cowBreed: data.cowBreed,
        methaneOffsetKg: data.methaneOffsetKg,
        totalCredits: data.totalCredits,
      });
    }
  }

  if (selectedBatch !== null) {
    return (
      <div>
        <button
          onClick={() => setSelectedBatch(null)}
          className="mb-4 px-4 py-2 bg-dark-card hover:bg-dark text-accent rounded-lg border border-primary/30 transition-all"
        >
          ← Back to List
        </button>
        <BatchDetails batchId={selectedBatch} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-accent mb-6">💨 Registered Fart Batches</h2>

      {batches.length === 0 ? (
        <div className="bg-dark-card rounded-xl p-8 border border-primary/30 text-center">
          <p className="text-gray-400 text-lg">No batches registered yet. Time to capture some methane! 🐄</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {batches.map((batch) => (
            <div
              key={batch.batchId}
              onClick={() => setSelectedBatch(batch.batchId)}
              className="bg-dark-card rounded-xl p-6 border border-primary/30 hover:border-primary cursor-pointer transition-all duration-200 shadow-lg hover:shadow-primary/20 hover:scale-105"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white">Batch #{batch.batchId}</h3>
                <span className="px-3 py-1 bg-primary/20 text-accent rounded-full text-sm border border-primary/50">
                  {formatCredits(batch.totalCredits)} Credits
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <p className="text-gray-300">
                  <span className="text-gray-500">Farm:</span> {batch.farmName}
                </p>
                <p className="text-gray-300">
                  <span className="text-gray-500">Breed:</span> {batch.cowBreed}
                </p>
                <p className="text-gray-300">
                  <span className="text-gray-500">Date:</span> {formatDate(batch.collectionDate)}
                </p>
                <p className="text-gray-300">
                  <span className="text-gray-500">CH₄ Offset:</span> {batch.methaneOffsetKg.toString()} kg
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-primary/20">
                <button className="text-primary hover:text-accent transition-colors text-sm font-semibold">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
