import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import AnimatedLogo from "@/components/common/AnimatedLogo"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Column 1: About */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <AnimatedLogo size={40} showSpinner={true} />
              <div>
                <span className="text-lg font-bold">YIMBP</span>
              </div>
            </div>
            <p className="text-sm text-slate-300 mb-2">
              Membangun Generasi Berkualitas
            </p>
            <p className="text-xs text-slate-400">
              Yayasan sosial, pendidikan, dan kemanusiaan yang fokus pada pemberdayaan anak yatim, piatu, dan dhuafa di Kudus, Jawa Tengah.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Link Cepat</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a href="#tentang" className="hover:text-brand-accent transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#program" className="hover:text-brand-accent transition-colors">
                  Program
                </a>
              </li>
              <li>
                <a href="#donasi" className="hover:text-brand-accent transition-colors">
                  Cara Donasi
                </a>
              </li>
              <li>
                <a href="#kontak" className="hover:text-brand-accent transition-colors">
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Program */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Program Kami</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>Program Pendidikan</li>
              <li>Program Sosial</li>
              <li>Program Kemanusiaan</li>
              <li>Kegiatan Ramadan</li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Kontak</h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <div>0813-2858-8004</div>
                  <div>0852-2810-9222</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <a href="mailto:insanmuria@gmail.com" className="hover:text-brand-accent transition-colors">
                  insanmuria@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span className="text-xs">
                  Kudus, Jawa Tengah
                </span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-slate-700" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} Yayasan Insan Muria Bakti Pertiwi. All rights reserved.
          </p>
          <p>
            SK Kemenkumham: AHU-0016500.AH.01.04.Tahun 2019
          </p>
        </div>
      </div>
    </footer>
  )
}
