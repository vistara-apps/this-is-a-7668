import React, { useState } from 'react'
import { Bell, Plus, Trash2, MessageSquare, Smartphone } from 'lucide-react'

const Alerts = () => {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      pair: 'BTC/USDT',
      condition: 'bullish',
      channel: 'push',
      isActive: true
    },
    {
      id: 2,
      pair: 'ETH/USDT',
      condition: 'bearish',
      channel: 'telegram',
      isActive: false
    }
  ])
  
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newAlert, setNewAlert] = useState({
    pair: '',
    condition: 'bullish',
    channel: 'push'
  })

  const handleCreateAlert = () => {
    if (newAlert.pair) {
      setAlerts([...alerts, {
        id: Date.now(),
        ...newAlert,
        isActive: true
      }])
      setNewAlert({ pair: '', condition: 'bullish', channel: 'push' })
      setShowCreateForm(false)
    }
  }

  const toggleAlert = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, isActive: !alert.isActive } : alert
    ))
  }

  const deleteAlert = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id))
  }

  const getChannelIcon = (channel) => {
    switch (channel) {
      case 'push':
        return <Smartphone className="w-4 h-4" />
      case 'telegram':
        return <MessageSquare className="w-4 h-4" />
      case 'discord':
        return <MessageSquare className="w-4 h-4" />
      default:
        return <Bell className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6 pb-20 sm:pb-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-text-primary">Alert Settings</h2>
        <button
          onClick={() => setShowCreateForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Alert</span>
        </button>
      </div>

      {/* Create Alert Form */}
      {showCreateForm && (
        <div className="bg-surface rounded-lg border border-border p-4">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Create New Alert</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Trading Pair
              </label>
              <input
                type="text"
                placeholder="e.g., BTC/USDT"
                value={newAlert.pair}
                onChange={(e) => setNewAlert({ ...newAlert, pair: e.target.value })}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Signal Type
              </label>
              <select
                value={newAlert.condition}
                onChange={(e) => setNewAlert({ ...newAlert, condition: e.target.value })}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="bullish">Bullish</option>
                <option value="bearish">Bearish</option>
                <option value="any">Any Signal</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Notification Channel
              </label>
              <select
                value={newAlert.channel}
                onChange={(e) => setNewAlert({ ...newAlert, channel: e.target.value })}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="push">Push Notification</option>
                <option value="telegram">Telegram</option>
                <option value="discord">Discord</option>
              </select>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button
              onClick={handleCreateAlert}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors"
            >
              Create Alert
            </button>
            <button
              onClick={() => setShowCreateForm(false)}
              className="px-4 py-2 bg-border text-text-secondary rounded-lg hover:bg-border/80 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Alerts List */}
      <div className="bg-surface rounded-lg border border-border">
        <div className="p-4 border-b border-border">
          <h3 className="text-lg font-semibold text-text-primary">Active Alerts</h3>
        </div>
        
        <div className="divide-y divide-border">
          {alerts.map((alert) => (
            <div key={alert.id} className="p-4 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`w-3 h-3 rounded-full ${
                  alert.isActive ? 'bg-secondary' : 'bg-text-secondary'
                }`} />
                
                <div>
                  <p className="font-medium text-text-primary">{alert.pair}</p>
                  <div className="flex items-center space-x-2 text-sm text-text-secondary">
                    <span className="capitalize">{alert.condition} signals</span>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      {getChannelIcon(alert.channel)}
                      <span className="capitalize">{alert.channel}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleAlert(alert.id)}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    alert.isActive
                      ? 'bg-secondary/20 text-secondary hover:bg-secondary/30'
                      : 'bg-border text-text-secondary hover:bg-border/80'
                  }`}
                >
                  {alert.isActive ? 'Active' : 'Inactive'}
                </button>
                
                <button
                  onClick={() => deleteAlert(alert.id)}
                  className="p-2 text-text-secondary hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          
          {alerts.length === 0 && (
            <div className="p-8 text-center">
              <Bell className="w-12 h-12 text-text-secondary mx-auto mb-3" />
              <p className="text-text-secondary">No alerts configured</p>
              <p className="text-sm text-text-secondary mt-1">Create your first alert to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Alerts