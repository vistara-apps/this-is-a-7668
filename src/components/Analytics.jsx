import React, { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, TrendingDown, Target, DollarSign } from 'lucide-react'

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d')

  // Mock analytics data
  const performanceData = [
    { day: 'Mon', signals: 12, successful: 8 },
    { day: 'Tue', signals: 15, successful: 11 },
    { day: 'Wed', signals: 8, successful: 6 },
    { day: 'Thu', signals: 20, successful: 14 },
    { day: 'Fri', signals: 18, successful: 15 },
    { day: 'Sat', signals: 10, successful: 7 },
    { day: 'Sun', signals: 14, successful: 10 },
  ]

  const pairDistribution = [
    { name: 'BTC/USDT', value: 35, color: '#3B82F6' },
    { name: 'ETH/USDT', value: 25, color: '#10B981' },
    { name: 'BNB/USDT', value: 15, color: '#F59E0B' },
    { name: 'Others', value: 25, color: '#6B7280' },
  ]

  const stats = {
    totalSignals: 97,
    successRate: 73,
    totalProfit: 2456.78,
    bestPair: 'BTC/USDT'
  }

  return (
    <div className="space-y-6 pb-20 sm:pb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-semibold text-text-primary">Analytics</h2>
        
        {/* Time Range Selector */}
        <div className="flex space-x-2">
          {['7d', '30d', '90d'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                timeRange === range
                  ? 'bg-primary text-white'
                  : 'bg-surface text-text-secondary hover:text-text-primary border border-border'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between mb-2">
            <Target className="w-5 h-5 text-primary" />
            <span className="text-xs text-text-secondary">Total</span>
          </div>
          <p className="text-xl font-semibold text-text-primary">{stats.totalSignals}</p>
          <p className="text-xs text-text-secondary">Signals</p>
        </div>

        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-5 h-5 text-secondary" />
            <span className="text-xs text-text-secondary">Success</span>
          </div>
          <p className="text-xl font-semibold text-secondary">{stats.successRate}%</p>
          <p className="text-xs text-text-secondary">Win Rate</p>
        </div>

        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-5 h-5 text-accent" />
            <span className="text-xs text-text-secondary">Profit</span>
          </div>
          <p className="text-xl font-semibold text-text-primary">${stats.totalProfit}</p>
          <p className="text-xs text-text-secondary">Total P&L</p>
        </div>

        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between mb-2">
            <Target className="w-5 h-5 text-primary" />
            <span className="text-xs text-text-secondary">Best</span>
          </div>
          <p className="text-sm font-semibold text-text-primary">{stats.bestPair}</p>
          <p className="text-xs text-text-secondary">Top Pair</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Signal Performance Chart */}
        <div className="bg-surface rounded-lg border border-border p-4">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Signal Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 25%, 30%)" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(0, 0%, 70%)', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'hsl(0, 0%, 70%)', fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(220, 25%, 18%)',
                    border: '1px solid hsl(210, 25%, 30%)',
                    borderRadius: '8px',
                    color: 'hsl(0, 0%, 95%)'
                  }}
                />
                <Bar dataKey="signals" fill="hsl(210, 80%, 50%)" name="Total Signals" />
                <Bar dataKey="successful" fill="hsl(140, 60%, 45%)" name="Successful" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pair Distribution */}
        <div className="bg-surface rounded-lg border border-border p-4">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Trading Pairs Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pairDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pairDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(220, 25%, 18%)',
                    border: '1px solid hsl(210, 25%, 30%)',
                    borderRadius: '8px',
                    color: 'hsl(0, 0%, 95%)'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          {/* Legend */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            {pairDistribution.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-text-secondary">{item.name}</span>
                <span className="text-sm text-text-primary font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Trades Table */}
      <div className="bg-surface rounded-lg border border-border">
        <div className="p-4 border-b border-border">
          <h3 className="text-lg font-semibold text-text-primary">Recent Signal Performance</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr className="text-left">
                <th className="px-4 py-3 text-xs font-medium text-text-secondary uppercase">Time</th>
                <th className="px-4 py-3 text-xs font-medium text-text-secondary uppercase">Pair</th>
                <th className="px-4 py-3 text-xs font-medium text-text-secondary uppercase">Direction</th>
                <th className="px-4 py-3 text-xs font-medium text-text-secondary uppercase">Confidence</th>
                <th className="px-4 py-3 text-xs font-medium text-text-secondary uppercase">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { time: '2m ago', pair: 'BTC/USDT', direction: 'bullish', confidence: 85, result: 'success' },
                { time: '5m ago', pair: 'ETH/USDT', direction: 'bearish', confidence: 78, result: 'success' },
                { time: '8m ago', pair: 'BNB/USDT', direction: 'bullish', confidence: 72, result: 'failed' },
                { time: '12m ago', pair: 'SOL/USDT', direction: 'bullish', confidence: 90, result: 'success' },
                { time: '15m ago', pair: 'ADA/USDT', direction: 'bearish', confidence: 68, result: 'success' },
              ].map((trade, index) => (
                <tr key={index} className="hover:bg-border/30 transition-colors">
                  <td className="px-4 py-3 text-sm text-text-secondary">{trade.time}</td>
                  <td className="px-4 py-3 text-sm font-medium text-text-primary">{trade.pair}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center space-x-1 text-xs font-medium ${
                      trade.direction === 'bullish' ? 'text-secondary' : 'text-red-400'
                    }`}>
                      {trade.direction === 'bullish' ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      <span className="capitalize">{trade.direction}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-text-primary">{trade.confidence}%</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      trade.result === 'success' 
                        ? 'bg-secondary/20 text-secondary' 
                        : 'bg-red-400/20 text-red-400'
                    }`}>
                      {trade.result}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Analytics