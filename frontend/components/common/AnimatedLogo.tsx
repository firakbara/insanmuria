"use client"

import Image from "next/image"
import { useEffect, useState } from "react"

interface AnimatedLogoProps {
  size?: number
  showSpinner?: boolean
}

export default function AnimatedLogo({ size = 40, showSpinner = true }: AnimatedLogoProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="relative inline-flex items-center justify-center">
      {/* Spinning Circle Border */}
      {showSpinner && mounted && (
        <svg
          className="absolute animate-spin-slow"
          width={size + 16}
          height={size + 16}
          viewBox="0 0 100 100"
          style={{
            filter: "drop-shadow(0 0 4px rgba(45, 106, 79, 0.5))"
          }}
        >
          {/* Circular gradient path */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2D6A4F" stopOpacity="1" />
              <stop offset="50%" stopColor="#52B788" stopOpacity="1" />
              <stop offset="100%" stopColor="#95D5B2" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          
          {/* Animated circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="url(#logoGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="200 80"
          />
        </svg>
      )}

      {/* Logo */}
      <div 
        className="relative z-10 flex items-center justify-center rounded-full bg-white shadow-sm overflow-hidden"
        style={{ width: size, height: size }}
      >
        <Image
          src="/images/logo-yimbp.png"
          alt="YIMBP Logo"
          width={size - 8}
          height={size - 8}
          className="object-cover"
          priority
          unoptimized
        />
      </div>

      {/* Pulsing glow effect */}
      {showSpinner && (
        <div 
          className="absolute inset-0 rounded-full bg-brand-primary/10 animate-pulse-slow"
          style={{ width: size + 16, height: size + 16 }}
        />
      )}
    </div>
  )
}
