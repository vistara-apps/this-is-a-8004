import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import ClipTimeline from './components/ClipTimeline'
import EnvVarEditor from './components/EnvVarEditor'
import FeatureCard from './components/FeatureCard'
import StreamPreview from './components/StreamPreview'

function App() {
  const [activeTab, setActiveTab] = useState('clips')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [user, setUser] = useState({
    userId: 'user123',
    email: 'streamer@example.com',
    subscriptionTier: 'Pro',
    linkedStreamAccounts: ['twitch', 'youtube']
  })

  const [clips, setClips] = useState([
    {
      clipId: 'clip1',
      userId: 'user123',
      streamId: 'stream123',
      startTime: 120,
      endTime: 150,
      suggestedByAI: true,
      status: 'ready',
      title: 'Epic Play Moment'
    },
    {
      clipId: 'clip2',
      userId: 'user123',
      streamId: 'stream123',
      startTime: 300,
      endTime: 320,
      suggestedByAI: true,
      status: 'processing',
      title: 'Funny Chat Reaction'
    },
    {
      clipId: 'clip3',
      userId: 'user123',
      streamId: 'stream123',
      startTime: 480,
      endTime: 510,
      suggestedByAI: false,
      status: 'ready',
      title: 'Manual Highlight'
    }
  ])

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <Header user={user} />
      
      <div className="flex">
        <Sidebar 
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        
        <main className={`flex-1 transition-all duration-200 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="p-6">
            {activeTab === 'clips' && (
              <div className="space-y-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="flex-1">
                    <StreamPreview />
                  </div>
                  <div className="w-full lg:w-80">
                    <div className="bg-surface rounded-lg p-4 shadow-card">
                      <h3 className="text-lg font-semibold mb-4">AI Suggested Clips</h3>
                      <div className="space-y-3">
                        {clips.filter(clip => clip.suggestedByAI).map(clip => (
                          <FeatureCard
                            key={clip.clipId}
                            title={clip.title}
                            description={`${clip.startTime}s - ${clip.endTime}s`}
                            variant={clip.status === 'ready' ? 'highlighted' : 'default'}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <ClipTimeline 
                  clips={clips}
                  onClipUpdate={setClips}
                  duration={600}
                />
              </div>
            )}
            
            {activeTab === 'env' && (
              <div className="space-y-6">
                <div className="bg-surface rounded-lg p-6 shadow-card">
                  <h2 className="text-2xl font-semibold mb-4">Environment Variable Assistant</h2>
                  <p className="text-text-secondary mb-6">
                    Validate and get intelligent hints for your .env files
                  </p>
                  <EnvVarEditor />
                </div>
              </div>
            )}
            
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold mb-6">Analytics Dashboard</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <FeatureCard
                    title="Total Clips Created"
                    description="156 clips this month"
                    variant="highlighted"
                  />
                  <FeatureCard
                    title="AI Suggestions Used"
                    description="89% acceptance rate"
                    variant="default"
                  />
                  <FeatureCard
                    title="View Time Generated"
                    description="2.4M views from clips"
                    variant="highlighted"
                  />
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App