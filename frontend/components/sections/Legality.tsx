import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, FileText, Award, Users, Landmark } from "lucide-react"
import SectionContainer from "@/components/common/SectionContainer"
import SectionHeading from "@/components/common/SectionHeading"

export default function Legality() {
  const credentials = [
    {
      icon: FileText,
      title: "Akta Notaris",
      description: "No. 09, tanggal 30 Oktober 2019",
      detail: "Notaris Maulana Fachrurrozi, S.H."
    },
    {
      icon: Award,
      title: "SK Kemenkumham",
      description: "No. AHU-0016500.AH.01.04.Tahun 2019",
      detail: "Terbit 07 November 2019"
    },
    {
      icon: Landmark,
      title: "Peresmian Yayasan",
      description: "20 Desember 2019",
      detail: "Hari Kesetiakawanan Sosial Nasional"
    },
    {
      icon: Users,
      title: "Dukungan Pemerintah",
      description: "Dinas Sosial Kab. Kudus",
      detail: "Muspika Kecamatan Kaliwungu"
    },
    {
      icon: CheckCircle2,
      title: "Dukungan Lokal",
      description: "Petinggi Desa Bakalankrapyak",
      detail: "RT/RW setempat"
    }
  ]

  return (
    <SectionContainer id="legalitas" background="gray">
      <SectionHeading
        title="Yayasan Resmi & Terpercaya"
        subtitle="Transparansi dan legalitas adalah prioritas kami. YIMBP telah terdaftar resmi dan mendapat dukungan penuh dari pemerintah."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {credentials.map((item, index) => {
          const Icon = item.icon
          return (
            <Card key={index} className="border-2 hover:border-brand-primary transition-colors hover:shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-brand-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start gap-2 mb-2">
                      <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <h3 className="font-semibold text-slate-900">{item.title}</h3>
                    </div>
                    <p className="text-sm text-slate-600 mb-1">{item.description}</p>
                    <p className="text-xs text-slate-500">{item.detail}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Additional Trust Message */}
      <div className="mt-12 text-center">
        <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-6 py-3">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <span className="text-sm font-medium text-green-900">
            Legalitas lengkap dan dapat diverifikasi
          </span>
        </div>
      </div>
    </SectionContainer>
  )
}
