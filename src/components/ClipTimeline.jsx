import React, { useState, useRef, useEffect } from 'react'
import { Play, Pause, Scissors, Download, Sparkles } from 'lucide-react'
import Button from './Button'

function ClipTimeline({ clips, onClipUpdate, duration = 600 }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [selectedClip, setSelectedClip] = useState(null)
  const timelineRef = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false)
            return 0
          }
          return prev + 1
        })
      }, 100)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [isPlaying, duration])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleTimelineClick = (e) => {
    if (!timelineRef.current) return
    
    const rect = timelineRef.current.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const newTime = (clickX / rect.width) * duration
    setCurrentTime(newTime)
  }

  const createClip = (startTime, endTime) => {
    const newClip = {
      clipId: `clip${Date.now()}`,
      userId: 'user123',
      streamId: 'stream123',
      startTime: Math.floor(startTime),
      endTime: Math.floor(endTime),
      suggestedByAI: false,
      status: 'ready',
      title: `Manual Clip ${Math.floor(startTime)}s`
    }
    
    onClipUpdate(prev => [...prev, newClip])
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <h3 className="text-lg font-semibold">Clip Timeline</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="secondary"
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center space-x-2"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play'}</span>
          </Button>
          <Button variant="primary" className="flex items-center space-x-2">
            <Scissors className="w-4 h-4" />
            <span className="hidden sm:inline">New Clip</span>
          </Button>
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-4">
        <div 
          ref={timelineRef}
          className="timeline-track h-16 rounded-lg cursor-pointer relative overflow-hidden"
          onClick={handleTimelineClick}
        >
          {/* Playhead */}
          <div 
            className="absolute top-0 w-0.5 h-full bg-accent z-20 transition-all duration-100"
            style={{ left: `${(currentTime / duration) * 100}%` }}
          />
          
          {/* Clip segments */}
          {clips.map(clip => (
            <div
              key={clip.clipId}
              className={`clip-segment h-12 top-2 flex items-center justify-center text-xs font-medium text-white ${
                selectedClip?.clipId === clip.clipId ? 'ring-2 ring-accent' : ''
              }`}
              style={{
                left: `${(clip.startTime / duration) * 100}%`,
                width: `${((clip.endTime - clip.startTime) / duration) * 100}%`
              }}
              onClick={(e) => {
                e.stopPropagation()
                setSelectedClip(clip)
              }}
            >
              {clip.suggestedByAI && <Sparkles className="w-3 h-3 mr-1" />}
              <span className="truncate">{clip.title}</span>
            </div>
          ))}
        </div>
        
        {/* Time markers */}
        <div className="flex justify-between text-xs text-text-secondary mt-2">
          <span>0:00</span>
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Clip details */}
      {selectedClip && (
        <div className="bg-bg rounded-lg p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h4 className="font-semibold flex items-center">
                {selectedClip.suggestedByAI && <Sparkles className="w-4 h-4 text-accent mr-2" />}
                {selectedClip.title}
              </h4>
              <p className="text-sm text-text-secondary">
                {formatTime(selectedClip.startTime)} - {formatTime(selectedClip.endTime)}
                {selectedClip.suggestedByAI && ' • AI Suggested'}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="secondary" className="text-sm">
                Edit
              </Button>
              <Button variant="primary" className="flex items-center space-x-2 text-sm">
                <Download className="w-4 h-4" />
                <span>Export</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ClipTimeline