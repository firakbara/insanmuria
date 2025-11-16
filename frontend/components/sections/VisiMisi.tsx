import { Target, Rocket, Users, GraduationCap, Scale, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function VisiMisi() {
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
        <div className="max-w-6xl mx-auto">
          {/* Visi Section */}
          <div className="mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Target className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Visi Kami</h2>
            </div>
            
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-8 md:p-10">
                <p className="text-xl md:text-2xl text-white font-medium text-center leading-relaxed">
                  Membangun generasi berkualitas dengan kekayaan pemikiran, moral, dan persahabatan yang kuat, berorientasi pada pembangunan nusa bangsa dan negara.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Misi Section */}
          <div>
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Rocket className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Misi Kami</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Misi 1 */}
              <Card className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 transition-all hover:scale-105">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-yellow-400/90 flex items-center justify-center mb-4 mx-auto">
                    <Scale className="h-6 w-6 text-brand-primary" />
                  </div>
                  <div className="text-center mb-3">
                    <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-white text-sm font-semibold">
                      Misi 1
                    </span>
                  </div>
                  <p className="text-white text-center leading-relaxed">
                    Membangun masyarakat sejahtera dalam pendidikan, ekonomi, dan hukum
                  </p>
                </CardContent>
              </Card>

              {/* Misi 2 */}
              <Card className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 transition-all hover:scale-105">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-yellow-400/90 flex items-center justify-center mb-4 mx-auto">
                    <GraduationCap className="h-6 w-6 text-brand-primary" />
                  </div>
                  <div className="text-center mb-3">
                    <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-white text-sm font-semibold">
                      Misi 2
                    </span>
                  </div>
                  <p className="text-white text-center leading-relaxed">
                    Mempersiapkan dan meningkatkan Sumber Daya Insani dengan keilmuan dan keterampilan memadai
                  </p>
                </CardContent>
              </Card>

              {/* Misi 3 */}
              <Card className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 transition-all hover:scale-105">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-yellow-400/90 flex items-center justify-center mb-4 mx-auto">
                    <Heart className="h-6 w-6 text-brand-primary" fill="currentColor" />
                  </div>
                  <div className="text-center mb-3">
                    <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-white text-sm font-semibold">
                      Misi 3
                    </span>
                  </div>
                  <p className="text-white text-center leading-relaxed">
                    Memberikan dampak nyata bagi anak yatim, piatu, dan dhuafa di lingkungan sekitar
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-12 text-center">
            <p className="text-white/90 text-lg">
              Bersama kita wujudkan visi dan misi ini untuk Indonesia yang lebih baik
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
