import React from 'react'
import { Scissors, Code, BarChart3, ChevronLeft, ChevronRight } from 'lucide-react'
import Button from './Button'

function Sidebar({ collapsed, onToggle, activeTab, onTabChange }) {
  const menuItems = [
    { id: 'clips', label: 'Clip Studio', icon: Scissors },
    { id: 'env', label: 'ENV Assistant', icon: Code },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ]

  return (
    <div className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-surface border-r border-gray-700 transition-all duration-200 z-10 ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      <div className="p-4">
        <Button
          variant="secondary"
          onClick={onToggle}
          className="w-full justify-center mb-6 p-2"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </Button>
        
        <nav className="space-y-2">
          {menuItems.map(item => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-primary text-white' 
                    : 'text-text-secondary hover:bg-bg hover:text-text-primary'
                } ${collapsed ? 'justify-center' : 'justify-start'}`}
                title={collapsed ? item.label : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span className="font-medium">{item.label}</span>}
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}

export default Sidebar