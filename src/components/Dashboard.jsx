import React, { useState, useEffect } from 'react'
import SignalCard from './SignalCard'
import PerformanceChart from './PerformanceChart'
import { TrendingUp, TrendingDown, Activity } from 'lucide-react'

const Dashboard = () => {
  const [signals, setSignals] = useState([])
  const [stats, setStats] = useState({
    totalSignals: 0,
    winRate: 0,
    profitLoss: 0
  })

  // Mock real-time signal generation
  useEffect(() => {
    const generateSignal = () => {
      const pairs = ['BTC/USDT', 'ETH/USDT', 'BNB/USDT', 'ADA/USDT', 'SOL/USDT']
      const directions = ['bullish', 'bearish']
      const types = ['spot', 'futures']
      
      const newSignal = {
        signalId: Date.now(),
        pair: pairs[Math.floor(Math.random() * pairs.length)],
        type: types[Math.floor(Math.random() * types.length)],
        direction: directions[Math.floor(Math.random() * directions.length)],
        confidenceScore: Math.floor(Math.random() * 30) + 70,
        timestamp: new Date(),
        price: (Math.random() * 50000 + 20000).toFixed(2),
        change: (Math.random() * 10 - 5).toFixed(2)
      }

      setSignals(prev => [newSignal, ...prev].slice(0, 10))
      setStats(prev => ({
        totalSignals: prev.totalSignals + 1,
        winRate: Math.floor(Math.random() * 20) + 65,
        profitLoss: (Math.random() * 1000 - 500).toFixed(2)
      }))
    }

    // Generate initial signals
    for (let i = 0; i < 5; i++) {
      setTimeout(() => generateSignal(), i * 1000)
    }

    // Continue generating signals
    const interval = setInterval(generateSignal, 8000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6 pb-20 sm:pb-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Signals</p>
              <p className="text-2xl font-semibold text-text-primary">{stats.totalSignals}</p>
            </div>
            <Activity className="w-8 h-8 text-primary" />
          </div>
        </div>

        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Win Rate</p>
              <p className="text-2xl font-semibold text-secondary">{stats.winRate}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-secondary" />
          </div>
        </div>

        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">P&L</p>
              <p className={`text-2xl font-semibold ${
                parseFloat(stats.profitLoss) >= 0 ? 'text-secondary' : 'text-red-400'
              }`}>
                ${stats.profitLoss}
              </p>
            </div>
            {parseFloat(stats.profitLoss) >= 0 ? (
              <TrendingUp className="w-8 h-8 text-secondary" />
            ) : (
              <TrendingDown className="w-8 h-8 text-red-400" />
            )}
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="bg-surface rounded-lg p-4 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Performance Chart</h3>
        <PerformanceChart />
      </div>

      {/* Recent Signals */}
      <div className="bg-surface rounded-lg p-4 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Live Signals</h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
            <span className="text-xs text-text-secondary">Real-time</span>
          </div>
        </div>
        
        <div className="space-y-3">
          {signals.length === 0 ? (
            <div className="text-center py-8">
              <Activity className="w-12 h-12 text-text-secondary mx-auto mb-3" />
              <p className="text-text-secondary">Waiting for signals...</p>
            </div>
          ) : (
            signals.map((signal) => (
              <SignalCard key={signal.signalId} signal={signal} />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard