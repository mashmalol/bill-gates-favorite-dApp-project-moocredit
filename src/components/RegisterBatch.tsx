'use client';

import { useState } from 'react';
import { useWriteContract, useWaitForTransactionReceipt, useAccount } from 'wagmi';
import { MOOCREDITS_ABI } from '@/utils/abi';
import { CONTRACT_CONFIG } from '@/utils/contract';

export default function RegisterBatch() {
  const { address, isConnected } = useAccount();
  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const [formData, setFormData] = useState({
    farmName: '',
    cowBreed: '',
    methaneOffsetKg: '',
    collectionDate: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isConnected || !address) {
      alert('Please connect your wallet first!');
      return;
    }

    const timestamp = Math.floor(new Date(formData.collectionDate).getTime() / 1000);

    try {
      writeContract({
        address: CONTRACT_CONFIG.address,
        abi: MOOCREDITS_ABI,
        functionName: 'registerFartBatch',
        args: [
          formData.farmName,
          BigInt(timestamp),
          formData.cowBreed,
          BigInt(formData.methaneOffsetKg),
        ],
      });
    } catch (error) {
      console.error('Error registering batch:', error);
      alert('Failed to register batch. Check console for details.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (isSuccess) {
    setTimeout(() => {
      setFormData({ farmName: '', cowBreed: '', methaneOffsetKg: '', collectionDate: '' });
    }, 2000);
  }

  return (
    <div className="bg-dark-card rounded-xl p-6 border border-primary/30 shadow-xl">
      <h2 className="text-2xl font-bold text-accent mb-6">🐄 Register New Fart Batch</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Farm Name
          </label>
          <input
            type="text"
            name="farmName"
            value={formData.farmName}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-dark border border-primary/30 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
            placeholder="Green Pastures Farm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Cow Breed
          </label>
          <input
            type="text"
            name="cowBreed"
            value={formData.cowBreed}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-dark border border-primary/30 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
            placeholder="Holstein"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Methane Offset (kg)
          </label>
          <input
            type="number"
            name="methaneOffsetKg"
            value={formData.methaneOffsetKg}
            onChange={handleChange}
            required
            min="1"
            className="w-full px-4 py-2 bg-dark border border-primary/30 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
            placeholder="100"
          />
          <p className="text-xs text-gray-500 mt-1">
            Credits minted: {formData.methaneOffsetKg ? Math.floor(Number(formData.methaneOffsetKg) / 10) : 0}
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Collection Date
          </label>
          <input
            type="date"
            name="collectionDate"
            value={formData.collectionDate}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-dark border border-primary/30 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={isPending || isConfirming || !isConnected}
          className="w-full px-6 py-3 bg-primary hover:bg-secondary disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-all duration-200 shadow-lg shadow-primary/20 hover:shadow-primary/40 font-semibold"
        >
          {isPending || isConfirming ? 'Registering...' : isSuccess ? '✅ Registered!' : 'Register Batch'}
        </button>
      </form>

      {hash && (
        <p className="mt-4 text-sm text-gray-400 break-all">
          Transaction: <span className="text-neon-green font-mono">{hash}</span>
        </p>
      )}
    </div>
  );
}
