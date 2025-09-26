import React, { useState, useEffect } from 'react'
import { Search, Star, TrendingUp, TrendingDown } from 'lucide-react'

const Markets = () => {
  const [markets, setMarkets] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    // Mock market data
    const mockMarkets = [
      { pair: 'BTC/USDT', price: 43250.50, change: 2.4, volume: '1.2B', type: 'spot' },
      { pair: 'ETH/USDT', price: 2650.30, change: -1.2, volume: '890M', type: 'spot' },
      { pair: 'BNB/USDT', price: 315.45, change: 4.1, volume: '230M', type: 'spot' },
      { pair: 'ADA/USDT', price: 0.485, change: -0.8, volume: '180M', type: 'spot' },
      { pair: 'SOL/USDT', price: 98.20, change: 3.2, volume: '340M', type: 'spot' },
      { pair: 'DOGE/USDT', price: 0.095, change: 1.8, volume: '150M', type: 'spot' },
      { pair: 'BTC/USDT-PERP', price: 43280.75, change: 2.6, volume: '2.1B', type: 'futures' },
      { pair: 'ETH/USDT-PERP', price: 2655.80, change: -0.9, volume: '1.5B', type: 'futures' },
    ]
    setMarkets(mockMarkets)
  }, [])

  const filteredMarkets = markets.filter(market => {
    const matchesSearch = market.pair.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === 'all' || market.type === filter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6 pb-20 sm:pb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-semibold text-text-primary">Markets</h2>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search pairs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent w-full sm:w-64"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex space-x-2">
        {['all', 'spot', 'futures'].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === type
                ? 'bg-primary text-white'
                : 'bg-surface text-text-secondary hover:text-text-primary border border-border'
            }`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Markets Table */}
      <div className="bg-surface rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr className="text-left">
                <th className="px-4 py-3 text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Pair
                </th>
                <th className="px-4 py-3 text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Price
                </th>
                <th className="px-4 py-3 text-xs font-medium text-text-secondary uppercase tracking-wider">
                  24h Change
                </th>
                <th className="px-4 py-3 text-xs font-medium text-text-secondary uppercase tracking-wider hidden sm:table-cell">
                  Volume
                </th>
                <th className="px-4 py-3 text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredMarkets.map((market, index) => (
                <tr key={index} className="hover:bg-border/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-3">
                      <button className="text-text-secondary hover:text-accent transition-colors">
                        <Star className="w-4 h-4" />
                      </button>
                      <div>
                        <p className="font-medium text-text-primary">{market.pair}</p>
                        <p className="text-xs text-text-secondary uppercase">{market.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-text-primary">
                      ${market.price.toLocaleString()}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <div className={`flex items-center space-x-1 ${
                      market.change >= 0 ? 'text-secondary' : 'text-red-400'
                    }`}>
                      {market.change >= 0 ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span className="font-medium">
                        {market.change > 0 ? '+' : ''}{market.change}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <p className="text-text-secondary">{market.volume}</p>
                  </td>
                  <td className="px-4 py-3">
                    <button className="px-3 py-1 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/80 transition-colors">
                      Trade
                    </button>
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

export default Markets