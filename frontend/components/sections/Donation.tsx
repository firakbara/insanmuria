"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageCircle, Copy, CheckCircle } from "lucide-react"
import SectionContainer from "@/components/common/SectionContainer"
import SectionHeading from "@/components/common/SectionHeading"
import { trackWhatsAppClick } from "@/lib/analytics"

export default function Donation() {
  const [copiedText, setCopiedText] = useState<string | null>(null)

  const handleWhatsAppClick = () => {
    trackWhatsAppClick('donasi_section')
    const message = encodeURIComponent('Assalamualaikum, saya ingin berdonasi untuk YIMBP. Mohon informasi rekening dan cara transfer.')
    window.open(`https://wa.me/6281328588004?text=${message}`, '_blank')
  }

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    setCopiedText(label)
    setTimeout(() => setCopiedText(null), 2000)
  }

  return (
    <SectionContainer id="donasi">
      <SectionHeading
        title="Salurkan Kebaikan Anda"
        subtitle="Yayasan Insan Muria Bakti Pertiwi menerima dan menyalurkan Zakat, Infaq, Shadaqah, dan Wakaf"
      />

      <div className="max-w-4xl mx-auto space-y-8">
        {/* WhatsApp Section */}
        <Card className="border-2 border-green-500 shadow-lg">
          <CardHeader className="text-center pb-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4 mx-auto">
              <MessageCircle className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl">Hubungi Kami via WhatsApp</CardTitle>
            <p className="text-slate-600">Cara tercepat untuk bertanya dan berdonasi</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-slate-600 mb-2 font-medium">Nomor 1:</p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 bg-slate-100 px-4 py-3 rounded-lg text-base font-semibold">0813-2858-8004</code>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => handleCopy('081328588004', 'wa1')}
                  >
                    {copiedText === 'wa1' ? <CheckCircle className="h-5 w-5 text-green-600" /> : <Copy className="h-5 w-5" />}
                  </Button>
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-2 font-medium">Nomor 2:</p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 bg-slate-100 px-4 py-3 rounded-lg text-base font-semibold">0852-2810-9222</code>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => handleCopy('085228109222', 'wa2')}
                  >
                    {copiedText === 'wa2' ? <CheckCircle className="h-5 w-5 text-green-600" /> : <Copy className="h-5 w-5" />}
                  </Button>
                </div>
              </div>
            </div>
            <Button 
              size="lg"
              className="w-full gap-2 bg-green-600 hover:bg-green-700 text-lg py-6"
              onClick={handleWhatsAppClick}
            >
              <MessageCircle className="h-5 w-5" />
              Chat WhatsApp Sekarang
            </Button>
          </CardContent>
        </Card>

        {/* Bank Transfer Section */}
        <div>
          <h3 className="text-xl font-bold text-center mb-6 text-slate-900">Atau Transfer ke Rekening Bank</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Bank BRI */}
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-3">
                <div className="h-16 flex items-center justify-center mb-3">
                  <div className="text-4xl font-bold text-blue-600">BRI</div>
                </div>
                <CardTitle className="text-lg">Bank Rakyat Indonesia</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Atas Nama</p>
                  <p className="font-medium text-slate-900">Yayasan Insan Muria Bakti Pertiwi</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Nomor Rekening</p>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 bg-blue-50 border border-blue-200 px-3 py-2 rounded text-base font-bold text-blue-900">
                      0000-0000-0000-0000
                    </code>
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => handleCopy('00000000000000', 'bri')}
                    >
                      {copiedText === 'bri' ? <CheckCircle className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Bank Mandiri */}
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-3">
                <div className="h-16 flex items-center justify-center mb-3">
                  <div className="text-4xl font-bold text-yellow-600">Mandiri</div>
                </div>
                <CardTitle className="text-lg">Bank Mandiri</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Atas Nama</p>
                  <p className="font-medium text-slate-900">Yayasan Insan Muria Bakti Pertiwi</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Nomor Rekening</p>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 bg-yellow-50 border border-yellow-200 px-3 py-2 rounded text-base font-bold text-yellow-900">
                      0000-0000-0000-0000
                    </code>
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => handleCopy('00000000000000', 'mandiri')}
                    >
                      {copiedText === 'mandiri' ? <CheckCircle className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Trust Message */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span className="font-semibold text-green-800">Konfirmasi Donasi</span>
          </div>
          <p className="text-slate-700">
            Setelah transfer, mohon konfirmasi via WhatsApp dengan menyertakan bukti transfer. 
            Semua donasi dicatat dengan transparan dan akan disalurkan untuk program yayasan.
          </p>
        </div>
      </div>
    </SectionContainer>
  )
}
