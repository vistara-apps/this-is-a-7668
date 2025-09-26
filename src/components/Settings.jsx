import React, { useState } from 'react'
import { User, Bell, Zap, CreditCard, Shield, HelpCircle } from 'lucide-react'

const Settings = ({ user }) => {
  const [activeSection, setActiveSection] = useState('account')

  const settingSections = [
    { id: 'account', icon: User, label: 'Account' },
    { id: 'notifications', icon: Bell, label: 'Notifications' },
    { id: 'trading', icon: Zap, label: 'Trading' },
    { id: 'subscription', icon: CreditCard, label: 'Subscription' },
    { id: 'security', icon: Shield, label: 'Security' },
    { id: 'help', icon: HelpCircle, label: 'Help' },
  ]

  const renderAccountSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Account Information</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Email</label>
            <input
              type="email"
              value={user.email}
              className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              readOnly
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Subscription Tier</label>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium capitalize">
                {user.subscriptionTier}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Notification Preferences</h3>
        <div className="space-y-4">
          {[
            { id: 'push', label: 'Push Notifications', description: 'Receive alerts on your device' },
            { id: 'email', label: 'Email Notifications', description: 'Get updates via email' },
            { id: 'telegram', label: 'Telegram Alerts', description: 'Real-time signals on Telegram' },
            { id: 'discord', label: 'Discord Alerts', description: 'Join our Discord community' },
          ].map((setting) => (
            <div key={setting.id} className="flex items-center justify-between">
              <div>
                <p className="font-medium text-text-primary">{setting.label}</p>
                <p className="text-sm text-text-secondary">{setting.description}</p>
              </div>
              <button className="w-12 h-6 bg-primary rounded-full relative transition-colors">
                <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderTradingSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Trading Preferences</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Default Market</label>
            <select className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary">
              <option>Spot Trading</option>
              <option>Futures Trading</option>
              <option>Both</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Risk Level</label>
            <select className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary">
              <option>Conservative</option>
              <option>Moderate</option>
              <option>Aggressive</option>
            </select>
          </div>
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Exchange Connections</h3>
        <div className="space-y-3">
          {['Binance', 'Bybit', 'OKX'].map((exchange) => (
            <div key={exchange} className="flex items-center justify-between p-3 bg-background border border-border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <span className="text-xs font-medium text-primary">{exchange.slice(0, 2)}</span>
                </div>
                <span className="font-medium text-text-primary">{exchange}</span>
              </div>
              <button className="px-3 py-1 bg-primary text-white rounded-lg text-sm hover:bg-primary/80 transition-colors">
                Connect
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderSubscriptionSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Subscription Plans</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { name: 'Free', price: '$0', features: ['Limited signals', 'Basic analytics'] },
            { name: 'Pro', price: '$29', features: ['All signals', 'Advanced analytics', 'Priority support'], current: true },
            { name: 'Premium', price: '$99', features: ['All Pro features', 'Custom strategies', '24/7 support'] },
          ].map((plan) => (
            <div key={plan.name} className={`p-4 border rounded-lg ${
              plan.current ? 'border-primary bg-primary/5' : 'border-border bg-surface'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-text-primary">{plan.name}</h4>
                {plan.current && (
                  <span className="px-2 py-1 bg-primary text-white text-xs rounded-full">Current</span>
                )}
              </div>
              <p className="text-2xl font-bold text-text-primary mb-3">{plan.price}<span className="text-sm font-normal text-text-secondary">/mo</span></p>
              <ul className="space-y-1 mb-4">
                {plan.features.map((feature, index) => (
                  <li key={index} className="text-sm text-text-secondary">• {feature}</li>
                ))}
              </ul>
              <button className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
                plan.current 
                  ? 'bg-border text-text-secondary cursor-not-allowed' 
                  : 'bg-primary text-white hover:bg-primary/80'
              }`}>
                {plan.current ? 'Current Plan' : 'Upgrade'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderContent = () => {
    switch (activeSection) {
      case 'account':
        return renderAccountSettings()
      case 'notifications':
        return renderNotificationSettings()
      case 'trading':
        return renderTradingSettings()
      case 'subscription':
        return renderSubscriptionSettings()
      case 'security':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-text-primary">Security Settings</h3>
            <p className="text-text-secondary">Two-factor authentication, password management, and API security options.</p>
          </div>
        )
      case 'help':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-text-primary">Help & Support</h3>
            <p className="text-text-secondary">Documentation, tutorials, and customer support resources.</p>
          </div>
        )
      default:
        return renderAccountSettings()
    }
  }

  return (
    <div className="space-y-6 pb-20 sm:pb-6">
      <h2 className="text-2xl font-semibold text-text-primary">Settings</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {settingSections.map((section) => {
              const Icon = section.icon
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    activeSection === section.id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{section.label}</span>
                </button>
              )
            })}
          </nav>
        </div>
        
        {/* Settings Content */}
        <div className="lg:col-span-3">
          <div className="bg-surface rounded-lg border border-border p-6">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings