'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import WalletConnect from '@/components/WalletConnect';
import RegisterBatch from '@/components/RegisterBatch';
import BatchList from '@/components/BatchList';
import DigitalRain from '@/components/DigitalRain';

export default function Home() {
  const { address, isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState<'list' | 'register'>('list');

  return (
    <main className="min-h-screen relative">
      <DigitalRain />

      {/* Header */}
      <header className="border-b border-primary/30 bg-dark-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-accent flex items-center gap-3">
                🐄 MooCredits
              </h1>
              <p className="text-gray-400 mt-1">Methane Offset Credit Platform</p>
            </div>
            <WalletConnect />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {!isConnected ? (
          <div className="text-center py-20">
            <div className="bg-dark-card rounded-xl p-12 border border-primary/30 inline-block">
              <h2 className="text-3xl font-bold text-white mb-4">
                Welcome to MooCredits! 🐄💨
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl">
                The world's first blockchain-based methane offset credit system.
                <br />
                Connect your wallet to start trading carbon credits from cow emissions.
              </p>
              <div className="flex justify-center">
                <WalletConnect />
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={() => setActiveTab('list')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  activeTab === 'list'
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'bg-dark-card text-gray-400 hover:text-white border border-primary/30'
                }`}
              >
                📊 View Batches
              </button>
              <button
                onClick={() => setActiveTab('register')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  activeTab === 'register'
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'bg-dark-card text-gray-400 hover:text-white border border-primary/30'
                }`}
              >
                ➕ Register Batch
              </button>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-dark-card rounded-xl p-6 border border-primary/30">
                <p className="text-gray-400 text-sm mb-2">Total Methane Offset</p>
                <p className="text-3xl font-bold text-accent">-</p>
                <p className="text-gray-500 text-xs mt-1">kg CH₄</p>
              </div>
              <div className="bg-dark-card rounded-xl p-6 border border-primary/30">
                <p className="text-gray-400 text-sm mb-2">Credits Issued</p>
                <p className="text-3xl font-bold text-neon-green">-</p>
                <p className="text-gray-500 text-xs mt-1">Total Credits</p>
              </div>
              <div className="bg-dark-card rounded-xl p-6 border border-primary/30">
                <p className="text-gray-400 text-sm mb-2">Your Balance</p>
                <p className="text-3xl font-bold text-neon-blue">-</p>
                <p className="text-gray-500 text-xs mt-1">Credits Owned</p>
              </div>
            </div>

            {/* Content Area */}
            <div className="mb-8">
              {activeTab === 'list' ? <BatchList /> : <RegisterBatch />}
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-primary/30 bg-dark-card/80 backdrop-blur-sm mt-20">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center text-gray-400">
            <p className="mb-2">
              MooCredits - Making the world greener, one fart at a time 🌱
            </p>
            <p className="text-sm text-gray-500">
              Built with Solidity, Next.js, and a lot of humor
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
