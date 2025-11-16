"use client"

import { useEffect, useState } from 'react'
import { trackEvent } from '@/lib/analytics'

export const useScrollTracking = () => {
  const [tracked, setTracked] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = window.scrollY
      const percentage = Math.round((scrolled / scrollHeight) * 100)

      // Track scroll depth milestones
      const milestones = [25, 50, 75, 100]
      milestones.forEach(depth => {
        if (percentage >= depth && !tracked[depth.toString()]) {
          trackEvent('scroll_depth', { 
            depth,
            event_category: 'engagement' 
          })
          setTracked(prev => ({ ...prev, [depth.toString()]: true }))
        }
      })
    }

    // Throttle scroll events
    let timeoutId: NodeJS.Timeout
    const throttledScroll = () => {
      if (timeoutId) {
        return
      }
      timeoutId = setTimeout(() => {
        handleScroll()
        clearTimeout(timeoutId)
      }, 200)
    }

    window.addEventListener('scroll', throttledScroll, { passive: true })
    return () => window.removeEventListener('scroll', throttledScroll)
  }, [tracked])
}
