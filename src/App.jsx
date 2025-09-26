import React, { useState, useEffect } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import Markets from './components/Markets'
import Alerts from './components/Alerts'
import Analytics from './components/Analytics'
import Settings from './components/Settings'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [user, setUser] = useState({
    subscriptionTier: 'pro',
    email: 'trader@example.com'
  })

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'markets':
        return <Markets />
      case 'alerts':
        return <Alerts />
      case 'analytics':
        return <Analytics />
      case 'settings':
        return <Settings user={user} />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AppShell>
  )
}

export default App