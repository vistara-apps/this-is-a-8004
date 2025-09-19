import React from 'react'

function FeatureCard({ title, description, variant = 'default', onClick }) {
  const variants = {
    default: 'bg-surface border-gray-700',
    highlighted: 'bg-gradient-to-br from-primary/10 to-accent/10 border-primary/30',
  }
  
  return (
    <div 
      className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-card cursor-pointer ${variants[variant]}`}
      onClick={onClick}
    >
      <h3 className="font-semibold text-text-primary mb-2">{title}</h3>
      <p className="text-sm text-text-secondary">{description}</p>
    </div>
  )
}

export default FeatureCard