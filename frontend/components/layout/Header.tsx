"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, X, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import AnimatedLogo from "@/components/common/AnimatedLogo"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const navLinks = [
    { href: "#tentang", label: "Tentang Kami" },
    { href: "#program", label: "Program" },
    { href: "#donasi", label: "Cara Donasi" },
    { href: "#kontak", label: "Kontak" },
  ]

  const handleWhatsAppClick = () => {
    const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER_1 || '6281328588004'
    const message = encodeURIComponent('Assalamualaikum, saya ingin bertanya tentang donasi untuk YIMBP')
    window.open(`https://wa.me/${waNumber}?text=${message}`, '_blank')
  }

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <AnimatedLogo size={40} showSpinner={true} />
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-brand-primary">YIMBP</span>
              <p className="text-xs text-slate-600">Yayasan Insan Muria</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:items-center md:space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-sm font-medium text-slate-700 transition-colors hover:text-brand-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <Button onClick={handleWhatsAppClick} className="gap-2">
              <MessageCircle className="h-4 w-4" />
              Donasi Sekarang
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-slate-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
            isMenuOpen ? "max-h-96 pb-4" : "max-h-0"
          )}
        >
          <nav className="flex flex-col space-y-3 pt-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-sm font-medium text-slate-700 py-2 hover:text-brand-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Button onClick={handleWhatsAppClick} className="w-full gap-2 mt-2">
              <MessageCircle className="h-4 w-4" />
              Donasi Sekarang
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}
