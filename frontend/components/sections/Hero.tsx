"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, ArrowDown, MessageCircle, BookOpen, CheckCircle } from "lucide-react"
import { trackWhatsAppClick } from "@/lib/analytics"

export default function Hero() {
  const handleWhatsAppClick = () => {
    trackWhatsAppClick('hero')
    const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER_1 || '6281328588004'
    const message = encodeURIComponent('Assalamualaikum, saya ingin bertanya tentang donasi untuk YIMBP')
    window.open(`https://wa.me/${waNumber}?text=${message}`, '_blank')
  }

  const handleLearnMoreClick = () => {
    const element = document.querySelector('#tentang')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center text-white overflow-hidden shine-effect group">
      {/* Background Image with overlay */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/images/hero-yimbp.jpg)',
            filter: 'brightness(0.5)'
          }}
        />
        {/* Solid green overlay - pojok kanan saja */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 90% 50%, rgba(45, 106, 79, 0.5) 0%, transparent 40%)'
          }}
        />
        {/* Dark overlay untuk readability */}
        <div className="absolute inset-0 bg-black/25" />
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20px 20px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Shine Effect Overlay - Better animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div 
            className="absolute top-0 left-0 w-full h-full shine-sweep"
          />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust Badge */}
          <Badge 
            variant="outline" 
            className="mb-6 text-white border-white/50 bg-white/10 backdrop-blur-sm px-4 py-2 text-sm inline-flex items-center gap-2"
          >
            <CheckCircle className="h-4 w-4" />
            Resmi Kemenkumham sejak 2019
          </Badge>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Bersama Membangun<br />
            <span className="text-yellow-300">Generasi Berkualitas</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl md:text-2xl mb-4 text-white/90 max-w-3xl mx-auto">
            Yayasan resmi berizin Kemenkumham sejak 2019, fokus memberdayakan anak yatim, piatu, dan dhuafa di Kudus, Jawa Tengah
          </p>

          {/* Supporting Text */}
          <p className="text-base md:text-lg mb-8 text-white/80 flex items-center justify-center gap-2">
            <Heart className="h-5 w-5" fill="currentColor" />
            39 anak binaan telah merasakan manfaat program sosial, pendidikan, dan kemanusiaan kami
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              onClick={handleWhatsAppClick}
              className="bg-white text-brand-primary hover:bg-white/90 shadow-lg text-base sm:text-lg px-8 py-6 gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              Salurkan Donasi
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={handleLearnMoreClick}
              className="bg-white/10 hover:bg-white/20 text-white border-white/50 backdrop-blur-sm text-base sm:text-lg px-8 py-6 gap-2"
            >
              <BookOpen className="h-5 w-5" />
              Pelajari Lebih Lanjut
            </Button>
          </div>


        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-white/60" />
      </div>
    </section>
  )
}
