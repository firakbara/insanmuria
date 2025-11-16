"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react"
import SectionContainer from "@/components/common/SectionContainer"
import SectionHeading from "@/components/common/SectionHeading"
import { trackWhatsAppClick, trackEmailClick, trackPhoneClick } from "@/lib/analytics"

export default function Contact() {
  const handleWhatsAppClick = () => {
    trackWhatsAppClick('contact_section')
    window.open('https://wa.me/6281328588004', '_blank')
  }

  const handleEmailClick = () => {
    trackEmailClick()
    window.location.href = 'mailto:insanmuria@gmail.com'
  }

  const handlePhoneClick = (number: string) => {
    trackPhoneClick()
    window.location.href = `tel:${number}`
  }

  const handleMapsClick = () => {
    const address = "Jl. Raya Besito, Grogol RT 02 RW 04 No. 483, Bakalankrapyak, Kaliwungu, Kudus, Jawa Tengah 59332"
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank')
  }

  return (
    <SectionContainer id="kontak" background="gray">
      <SectionHeading
        title="Hubungi Kami"
        subtitle="Mari bergabung dalam misi mulia membangun generasi berkualitas"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Information */}
        <div className="space-y-6">
          {/* WhatsApp */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center">
                  <MessageCircle className="h-6 w-6 text-brand-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 mb-2">WhatsApp</h3>
                  <p className="text-slate-600 mb-3">Hubungi kami via WhatsApp (respon cepat)</p>
                  <div className="space-y-2">
                    <a 
                      href="https://wa.me/6281328588004" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-brand-primary hover:text-brand-secondary font-medium"
                    >
                      0813-2858-8004
                    </a>
                    <a 
                      href="https://wa.me/6285228109222" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-brand-primary hover:text-brand-secondary font-medium"
                    >
                      0852-2810-9222
                    </a>
                  </div>
                  <Button 
                    onClick={handleWhatsAppClick} 
                    className="mt-4 bg-brand-primary hover:bg-brand-primary/90"
                    size="sm"
                  >
                    Chat Sekarang
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Phone */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center">
                  <Phone className="h-6 w-6 text-brand-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 mb-2">Telepon Kantor</h3>
                  <p className="text-slate-600 mb-3">Hubungi kantor kami</p>
                  <a 
                    href="tel:02912918473"
                    onClick={() => handlePhoneClick('02912918473')}
                    className="block text-brand-primary hover:text-brand-secondary font-medium text-lg"
                  >
                    0291-2918473
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Email */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center">
                  <Mail className="h-6 w-6 text-brand-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 mb-2">Email</h3>
                  <p className="text-slate-600 mb-3">Kirim email ke kami</p>
                  <a 
                    href="mailto:insanmuria@gmail.com"
                    onClick={handleEmailClick}
                    className="block text-brand-primary hover:text-brand-secondary font-medium"
                  >
                    insanmuria@gmail.com
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Address */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-brand-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 mb-2">Alamat Kantor</h3>
                  <p className="text-slate-600 mb-3">
                    Jl. Raya Besito, Grogol RT 02 RW 04 No. 483<br />
                    Bakalankrapyak, Kec. Kaliwungu<br />
                    Kab. Kudus, Jawa Tengah, 59332
                  </p>
                  <Button 
                    onClick={handleMapsClick} 
                    variant="outline" 
                    size="sm"
                    className="gap-2"
                  >
                    <MapPin className="h-4 w-4" />
                    Buka di Google Maps
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Office Hours */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-brand-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 mb-2">Jam Operasional</h3>
                  <div className="text-slate-600 space-y-1">
                    <p><span className="font-medium">Senin - Sabtu:</span> 08.00 - 16.00 WIB</p>
                    <p><span className="font-medium">Minggu:</span> Libur</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Google Maps */}
        <div className="lg:sticky lg:top-20 h-fit">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="aspect-square lg:aspect-[4/5]">
                {/* Google Maps Embed */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.234567!2d110.84!3d-6.80!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNDgnMDAuMCJTIDExMMKwNTAnMjQuMCJF!5e0!3m2!1sen!2sid!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi Yayasan Insan Muria Bakti Pertiwi"
                  className="grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <div className="p-4 bg-slate-50 border-t">
                <p className="text-sm text-slate-600 text-center">
                  Klik peta untuk membuka di Google Maps
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </SectionContainer>
  )
}
