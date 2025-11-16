"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Quote, Building2, User, Users } from "lucide-react"
import SectionContainer from "@/components/common/SectionContainer"
import SectionHeading from "@/components/common/SectionHeading"

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<any[]>([])

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/testimonials?featured=true`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setTestimonials(data.testimonials)
        }
      })
      .catch(err => console.error('Error fetching testimonials:', err))
  }, [])

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const getAvatarColor = (index: number) => {
    const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500']
    return colors[index % colors.length]
  }

  return (
    <SectionContainer id="testimoni" background="gray">
      <SectionHeading
        title="Didukung oleh Masyarakat & Pemerintah"
        subtitle="Kepercayaan dan dukungan dari berbagai pihak memperkuat komitmen kami"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.length > 0 ? (
          testimonials.map((testimonial, index) => (
            <Card key={testimonial.id} className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                {/* Quote Icon */}
                <Quote className="h-8 w-8 text-brand-primary/20 mb-4" />

                {/* Testimonial Text */}
                <p className="text-slate-700 mb-6 italic">
                  &ldquo;{testimonial.testimonial_text}&rdquo;
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-3">
                  <Avatar className={`${getAvatarColor(index)} h-12 w-12`}>
                    <AvatarFallback className="text-white font-semibold">
                      {getInitials(testimonial.author_name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-slate-900">{testimonial.author_name}</p>
                    <p className="text-sm text-slate-600">{testimonial.author_title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          // Loading state
          Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-8 w-8 bg-slate-200 rounded mb-4" />
                <div className="space-y-2 mb-6">
                  <div className="h-4 bg-slate-200 rounded" />
                  <div className="h-4 bg-slate-200 rounded w-5/6" />
                  <div className="h-4 bg-slate-200 rounded w-4/6" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 bg-slate-200 rounded-full" />
                  <div className="flex-1">
                    <div className="h-4 bg-slate-200 rounded w-2/3 mb-2" />
                    <div className="h-3 bg-slate-200 rounded w-1/2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Supporter Logos (Optional) */}
      <div className="mt-12 text-center">
        <p className="text-sm text-slate-500 mb-6">Didukung oleh:</p>
        <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
          <div className="flex items-center gap-2">
            <Building2 className="h-6 w-6 text-slate-400" />
            <span className="text-sm text-slate-600">Dinas Sosial Kab. Kudus</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-6 w-6 text-slate-400" />
            <span className="text-sm text-slate-600">Kec. Kaliwungu</span>
          </div>
          <div className="flex items-center gap-2">
            <User className="h-6 w-6 text-slate-400" />
            <span className="text-sm text-slate-600">Desa Bakalankrapyak</span>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}
