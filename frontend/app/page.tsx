import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Hero from "@/components/sections/Hero"
import SectionContainer from "@/components/common/SectionContainer"
import SectionHeading from "@/components/common/SectionHeading"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import VisiMisi from "@/components/sections/VisiMisi"
import Legality from "@/components/sections/Legality"
import History from "@/components/sections/History"
import Programs from "@/components/sections/Programs"
import Donation from "@/components/sections/Donation"
import Testimonials from "@/components/sections/Testimonials"
import FAQ from "@/components/sections/FAQ"
import CTAFinal from "@/components/sections/CTAFinal"
import Contact from "@/components/sections/Contact"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Tentang Section */}
        <SectionContainer id="tentang">
          <SectionHeading
            title="Yayasan Terpercaya Sejak 2019"
            subtitle="Yayasan Insan Muria Bakti Pertiwi (YIMBP) hadir sebagai jawaban atas kebutuhan masyarakat akan lembaga sosial yang transparan dan terpercaya."
          />
          
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-4xl text-brand-primary text-center">2019</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-slate-600">Tahun Didirikan</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-4xl text-brand-primary text-center">39</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-slate-600">Anak Binaan</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-4xl text-brand-primary text-center">100%</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-slate-600">Resmi & Legal</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-4xl text-brand-primary text-center">3</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-slate-600">Bidang Fokus</p>
              </CardContent>
            </Card>
          </div>
        </SectionContainer>

        {/* Visi Misi Section - Enhanced */}
        <VisiMisi />

        {/* Legalitas Section */}
        <Legality />

        {/* Sejarah Section */}
        <History />

        {/* Program Section */}
        <Programs />

        {/* Cara Donasi Section */}
        <Donation />

        {/* Testimonials Section */}
        <Testimonials />

        {/* FAQ Section */}
        <FAQ />

        {/* CTA Final Section */}
        <CTAFinal />

        {/* Kontak Section */}
        <Contact />
      </main>
      <Footer />
    </>
  )
}
