import React from 'react'
import { TrendingUp, TrendingDown, Clock, Zap } from 'lucide-react'

const SignalCard = ({ signal, variant = 'default' }) => {
  const isBullish = signal.direction === 'bullish'
  const timeAgo = Math.floor((Date.now() - signal.timestamp) / 1000 / 60)

  const getVariantStyles = () => {
    switch (variant) {
      case 'bullish':
        return 'border-secondary bg-secondary/5'
      case 'bearish':
        return 'border-red-400 bg-red-400/5'
      case 'neutral':
        return 'border-border bg-surface'
      default:
        return isBullish ? 'border-secondary bg-secondary/5' : 'border-red-400 bg-red-400/5'
    }
  }

  const getConfidenceColor = () => {
    if (signal.confidenceScore >= 80) return 'text-secondary'
    if (signal.confidenceScore >= 70) return 'text-accent'
    return 'text-text-secondary'
  }

  return (
    <div className={`rounded-lg border p-4 transition-all hover:shadow-card ${getVariantStyles()}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            isBullish ? 'bg-secondary/20' : 'bg-red-400/20'
          }`}>
            {isBullish ? (
              <TrendingUp className="w-4 h-4 text-secondary" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-400" />
            )}
          </div>
          <div>
            <h4 className="font-semibold text-text-primary">{signal.pair}</h4>
            <div className="flex items-center space-x-2 text-xs text-text-secondary">
              <span className="uppercase">{signal.type}</span>
              <span>•</span>
              <span>{signal.direction}</span>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-sm font-medium text-text-primary">${signal.price}</p>
          <p className={`text-xs ${
            parseFloat(signal.change) >= 0 ? 'text-secondary' : 'text-red-400'
          }`}>
            {signal.change > 0 ? '+' : ''}{signal.change}%
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Zap className="w-3 h-3 text-accent" />
            <span className={`text-xs font-medium ${getConfidenceColor()}`}>
              {signal.confidenceScore}% confidence
            </span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3 text-text-secondary" />
            <span className="text-xs text-text-secondary">
              {timeAgo < 1 ? 'Just now' : `${timeAgo}m ago`}
            </span>
          </div>
        </div>

        <button className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
          isBullish 
            ? 'bg-secondary text-white hover:bg-secondary/80' 
            : 'bg-red-400 text-white hover:bg-red-400/80'
        }`}>
          {isBullish ? 'Buy' : 'Sell'}
        </button>
      </div>
    </div>
  )
}

export default SignalCard