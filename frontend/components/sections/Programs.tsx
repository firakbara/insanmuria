"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Users, Heart, Moon, Sparkles } from "lucide-react"
import SectionContainer from "@/components/common/SectionContainer"
import SectionHeading from "@/components/common/SectionHeading"

export default function Programs() {
  const [programs, setPrograms] = useState<any[]>([])

  useEffect(() => {
    // Fetch programs from API
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/programs`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setPrograms(data.programs)
        }
      })
      .catch(err => console.error('Error fetching programs:', err))
  }, [])

  const getIcon = (category: string) => {
    switch (category) {
      case 'pendidikan': return BookOpen
      case 'sosial': return Users
      case 'kemanusiaan': return Heart
      case 'ramadan': return Moon
      default: return Sparkles
    }
  }

  const galleryImages = [
    { id: 1, title: "Kegiatan Belajar Bersama", url: "/images/kegiatan1.jpg" },
    { id: 2, title: "Pembagian Sembako", url: "/images/kegiatan2.jpg" },
    { id: 3, title: "Donor Darah", url: "/images/kegiatan3.jpg" },
    { id: 4, title: "Buka Puasa Bersama", url: "/images/kegiatan4.jpg" },
    { id: 5, title: "Bakti Sosial", url: "/images/kegiatan5.jpg" },
    { id: 6, title: "Peresmian Yayasan", url: "/images/kegiatan3.jpg" }
  ]

  return (
    <SectionContainer id="program" background="gray">
      <SectionHeading
        title="Program yang Berdampak Nyata"
        subtitle="Setiap program dirancang untuk memberikan dampak jangka panjang bagi anak-anak binaan kami"
      />

      {/* Program Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {programs.length > 0 ? (
          programs.map((program) => {
            const Icon = getIcon(program.category)
            return (
              <Card key={program.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                {/* Program Image */}
                <div className="relative h-48 bg-slate-100">
                  <Image 
                    src={`/images/programs/program-${program.category}.jpg`} 
                    alt={program.title} 
                    fill 
                    className="object-cover"
                    unoptimized
                  />
                </div>

                <CardHeader>
                  <CardTitle className="text-xl">{program.title}</CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-slate-600 mb-4">{program.description}</p>
                  {program.impact && (
                    <Badge variant="secondary" className="text-xs flex items-center gap-1 w-fit">
                      <Sparkles className="h-3 w-3" />
                      {program.impact}
                    </Badge>
                  )}
                </CardContent>
              </Card>
            )
          })
        ) : (
          // Loading state
          Array.from({ length: 5 }).map((_, i) => (
            <Card key={i} className="overflow-hidden animate-pulse">
              <div className="h-48 bg-slate-200" />
              <CardHeader>
                <div className="h-6 bg-slate-200 rounded w-3/4" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-4 bg-slate-200 rounded" />
                  <div className="h-4 bg-slate-200 rounded w-5/6" />
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Gallery Section */}
      <div className="mt-16">
        <h3 className="text-2xl font-bold text-center mb-8 text-slate-900">
          Galeri Kegiatan
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image) => (
            <div 
              key={image.id} 
              className="relative aspect-video rounded-lg overflow-hidden hover:scale-105 transition-transform cursor-pointer group"
            >
              <Image 
                src={image.url} 
                alt={image.title} 
                fill 
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-white text-sm font-medium">{image.title}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </SectionContainer>
  )
}
