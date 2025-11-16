"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, MessageCircle, Mail, Phone, BookOpen, CheckCircle } from "lucide-react"
import { trackWhatsAppClick, trackEmailClick, trackPhoneClick } from "@/lib/analytics"

export default function CTAFinal() {
  const handleWhatsAppClick = () => {
    trackWhatsAppClick('cta_final')
    const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER_1 || '6281328588004'
    const message = encodeURIComponent('Assalamualaikum, saya tertarik untuk membantu program YIMBP. Bagaimana caranya?')
    window.open(`https://wa.me/${waNumber}?text=${message}`, '_blank')
  }

  const handleEmailClick = () => {
    trackEmailClick()
    window.location.href = 'mailto:insanmuria@gmail.com'
  }

  const handlePhoneClick = () => {
    trackPhoneClick()
    window.location.href = 'tel:02912918473'
  }

  return (
    <section className="relative py-24 bg-brand-primary overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20px 20px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      {/* Subtle overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Headline */}
          <Heart className="h-16 w-16 text-white mx-auto mb-6" fill="white" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Mari Bersama Membangun<br />Masa Depan Mereka
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Donasi Anda hari ini adalah investasi untuk generasi Indonesia yang lebih baik. 
            Setiap rupiah yang Anda salurkan membawa harapan baru bagi anak-anak yang membutuhkan.
          </p>

          {/* Stats Reminder */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 max-w-2xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-4">
              <div className="text-white flex flex-col items-center">
                <Heart className="h-6 w-6 mb-2" fill="currentColor" />
                <div className="text-3xl font-bold text-yellow-300">39</div>
                <div className="text-sm text-white/80 text-center">Anak binaan menanti bantuan Anda</div>
              </div>
            </Card>
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-4">
              <div className="text-white flex flex-col items-center">
                <BookOpen className="h-6 w-6 mb-2" />
                <div className="text-3xl font-bold text-yellow-300">100%</div>
                <div className="text-sm text-white/80 text-center">Setiap donasi memberikan akses pendidikan</div>
              </div>
            </Card>
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-4">
              <div className="text-white flex flex-col items-center">
                <CheckCircle className="h-6 w-6 mb-2" />
                <div className="text-3xl font-bold text-yellow-300">Transparan</div>
                <div className="text-sm text-white/80 text-center">100% transparan dan amanah</div>
              </div>
            </Card>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              onClick={handleWhatsAppClick}
              className="bg-white text-brand-primary hover:bg-white/90 shadow-lg text-lg px-8 py-6 gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              Donasi via WhatsApp
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={handleEmailClick}
              className="bg-white/10 hover:bg-white/20 text-white border-white/50 backdrop-blur-sm text-lg px-8 py-6 gap-2"
            >
              <Mail className="h-5 w-5" />
              Email Kami
            </Button>
            <Button 
              size="lg"
              variant="ghost"
              onClick={handlePhoneClick}
              className="text-white hover:bg-white/10 text-lg px-8 py-6 gap-2"
            >
              <Phone className="h-5 w-5" />
              Hubungi Kantor
            </Button>
          </div>

          {/* Trust Message */}
          <p className="mt-8 text-sm text-white/70">
            Yayasan resmi SK Kemenkumham • Transparan • Amanah
          </p>
        </div>
      </div>
    </section>
  )
}
