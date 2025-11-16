// Analytics Helper Functions

export const trackEvent = (
  eventName: string,
  eventParams?: Record<string, any>
) => {
  // Google Analytics 4
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, eventParams)
  }

  // Database tracking
  const sessionId = getSessionId()

  fetch(`${process.env.NEXT_PUBLIC_API_URL}/analytics/event`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      eventType: 'custom',
      eventName,
      sessionId,
      pageUrl: typeof window !== 'undefined' ? window.location.href : '',
      data: eventParams
    })
  }).catch(err => console.error('Analytics DB error:', err))
}

export const trackWhatsAppClick = (source: string) => {
  trackEvent('whatsapp_click', {
    event_category: 'conversion',
    event_label: source,
    value: 1
  })
}

export const trackSectionView = (sectionName: string) => {
  trackEvent('section_view', {
    event_category: 'engagement',
    event_label: sectionName
  })
}

export const trackPhoneClick = () => {
  trackEvent('phone_click', {
    event_category: 'conversion',
    value: 1
  })
}

export const trackEmailClick = () => {
  trackEvent('email_click', {
    event_category: 'conversion',
    value: 1
  })
}

// Session ID management
export const getSessionId = (): string => {
  if (typeof window === 'undefined') return ''

  let sessionId = localStorage.getItem('session_id')
  if (!sessionId) {
    sessionId = `sess_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    localStorage.setItem('session_id', sessionId)
    
    // Create session in database
    createSession(sessionId)
  }
  return sessionId
}

const createSession = (sessionId: string) => {
  const deviceType = /Mobile/.test(navigator.userAgent) ? 'mobile' : 'desktop'
  const browser = navigator.userAgent

  fetch(`${process.env.NEXT_PUBLIC_API_URL}/analytics/session`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sessionId,
      deviceType,
      browser,
      entryPage: window.location.href
    })
  }).catch(err => console.error('Session creation error:', err))
}
