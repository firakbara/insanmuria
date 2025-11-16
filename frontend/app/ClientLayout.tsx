"use client"

import { useEffect } from 'react'
import { useScrollTracking } from '@/hooks/useScrollTracking'
import { getSessionId } from '@/lib/analytics'

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  // Initialize scroll tracking
  useScrollTracking()

  // Initialize session on mount
  useEffect(() => {
    getSessionId()
  }, [])

  return <>{children}</>
}
