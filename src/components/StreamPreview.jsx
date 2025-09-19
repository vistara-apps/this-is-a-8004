import React, { useState } from 'react'
import { Camera, Mic, MicOff, Video, VideoOff } from 'lucide-react'
import Button from './Button'

function StreamPreview() {
  const [isLive, setIsLive] = useState(true)
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [videoEnabled, setVideoEnabled] = useState(true)

  return (
    <div className="bg-surface rounded-lg overflow-hidden shadow-card">
      <div className="aspect-video bg-black relative flex items-center justify-center">
        {videoEnabled ? (
          <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            <div className="text-center">
              <Camera className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">Stream Preview</p>
              <p className="text-xs text-gray-500 mt-1">Demo content - Real stream would appear here</p>
            </div>
          </div>
        ) : (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <VideoOff className="w-16 h-16 text-gray-600" />
          </div>
        )}
        
        {/* Live indicator */}
        {isLive && (
          <div className="absolute top-4 left-4 bg-red-600 text-white px-2 py-1 rounded text-xs font-medium flex items-center">
            <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
            LIVE
          </div>
        )}
        
        {/* Controls overlay */}
        <div className="absolute bottom-4 left-4 flex items-center space-x-2">
          <Button
            variant="secondary"
            onClick={() => setAudioEnabled(!audioEnabled)}
            className="p-2"
          >
            {audioEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
          </Button>
          <Button
            variant="secondary"
            onClick={() => setVideoEnabled(!videoEnabled)}
            className="p-2"
          >
            {videoEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
          </Button>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold mb-2">Current Stream</h3>
        <p className="text-sm text-text-secondary mb-3">
          Gaming Session - Viewer Count: 1,247
        </p>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs text-text-secondary">
            Stream Duration: 2:34:12
          </div>
          <div className="text-xs">
            <span className="text-accent">●</span> Recording enabled
          </div>
        </div>
      </div>
    </div>
  )
}

export default StreamPreview