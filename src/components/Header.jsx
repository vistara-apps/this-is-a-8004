import React from 'react'
import { Settings, User, Crown } from 'lucide-react'
import Button from './Button'

function Header({ user }) {
  const getTierIcon = (tier) => {
    switch (tier) {
      case 'Pro':
      case 'Dev':
        return <Crown className="w-4 h-4 text-accent" />
      default:
        return null
    }
  }

  const getTierColor = (tier) => {
    switch (tier) {
      case 'Pro':
        return 'text-accent'
      case 'Dev':
        return 'text-primary'
      default:
        return 'text-text-secondary'
    }
  }

  return (
    <header className="bg-surface border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            StreamClips Pro
          </h1>
          <div className="hidden md:flex items-center space-x-2 bg-bg px-3 py-1 rounded-lg">
            {getTierIcon(user.subscriptionTier)}
            <span className={`text-sm font-medium ${getTierColor(user.subscriptionTier)}`}>
              {user.subscriptionTier} Plan
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex items-center space-x-2 text-sm text-text-secondary">
            <span>Connected:</span>
            {user.linkedStreamAccounts.map(account => (
              <span key={account} className="bg-primary/20 text-primary px-2 py-1 rounded capitalize">
                {account}
              </span>
            ))}
          </div>
          
          <Button variant="secondary" className="p-2">
            <Settings className="w-4 h-4" />
          </Button>
          
          <Button variant="secondary" className="p-2">
            <User className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}

export default Header