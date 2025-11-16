import { Calendar, CheckCircle } from "lucide-react"
import SectionContainer from "@/components/common/SectionContainer"
import SectionHeading from "@/components/common/SectionHeading"

export default function History() {
  const timeline = [
    {
      date: "30 Oktober 2019",
      title: "Akta Notaris Ditandatangani",
      description: "Pendirian yayasan diresmikan melalui Akta Notaris No. 09"
    },
    {
      date: "07 November 2019",
      title: "SK Kemenkumham Terbit",
      description: "Mendapat pengesahan resmi dari Kementerian Hukum dan HAM RI"
    },
    {
      date: "20 Desember 2019",
      title: "Peresmian Yayasan",
      description: "Peresmian bertepatan dengan Hari Kesetiakawanan Sosial Nasional"
    },
    {
      date: "2019 - 2025",
      title: "Membina 39 Anak",
      description: "Melayani anak yatim, piatu, dan dhuafa di lingkungan sekitar"
    }
  ]

  return (
    <SectionContainer id="sejarah">
      <SectionHeading
        title="Perjalanan Kami"
        subtitle="Berawal dari kepedulian terhadap anak-anak kurang mampu di sekitar Kaliwungu, Kudus"
      />

      {/* Story Text */}
      <div className="max-w-3xl mx-auto mb-12 text-center">
        <p className="text-slate-600 mb-4">
          YIMBP diresmikan pada 20 Desember 2019, bertepatan dengan Hari Kesetiakawanan Sosial Nasional. 
          Meski saat ini belum memiliki panti atau pondok, dengan dukungan para dermawan, tokoh masyarakat, 
          dan alim ulama, kami yakin cita-cita memiliki fasilitas yang lebih baik dapat terwujud.
        </p>
        <p className="text-slate-600">
          Saat ini, YIMBP telah membina 39 anak yatim, piatu, dan dhuafa dari lingkungan sekitar. 
          <span className="font-semibold text-brand-primary"> Setiap donasi yang Anda berikan adalah investasi untuk masa depan mereka.</span>
        </p>
      </div>

      {/* Timeline */}
      <div className="max-w-4xl mx-auto">
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-brand-primary/20 md:transform md:-translate-x-1/2" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {timeline.map((item, index) => (
              <div key={index} className="relative flex items-start md:items-center gap-8">
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-white border-4 border-brand-primary rounded-full flex items-center justify-center md:transform md:-translate-x-1/2 z-10">
                  <CheckCircle className="h-4 w-4 text-brand-primary" />
                </div>

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-16' : 'md:pl-16'} pl-16 md:w-1/2`}>
                  <div className={`inline-block ${index % 2 === 0 ? 'md:ml-auto' : ''}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-4 w-4 text-brand-primary" />
                      <span className="text-sm font-semibold text-brand-primary">{item.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600">{item.description}</p>
                  </div>
                </div>

                {/* Spacer for alternating layout on desktop */}
                {index % 2 !== 0 && <div className="hidden md:block md:w-1/2" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}
