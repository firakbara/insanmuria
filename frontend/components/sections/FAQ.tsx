import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import SectionContainer from "@/components/common/SectionContainer"
import SectionHeading from "@/components/common/SectionHeading"

export default function FAQ() {
  const faqs = [
    {
      question: "Apakah YIMBP benar-benar resmi?",
      answer: "Ya, YIMBP terdaftar resmi dengan SK Kemenkumham No. AHU-0016500.AH.01.04.Tahun 2019 dan Akta Notaris No. 09 tanggal 30 Oktober 2019. Kami adalah yayasan yang legal dan dapat diverifikasi."
    },
    {
      question: "Bagaimana cara donasi paling mudah?",
      answer: "Cara tercepat adalah melalui WhatsApp di nomor 0813-2858-8004 atau 0852-2810-9222. Anda juga bisa transfer bank, e-wallet, atau datang langsung ke kantor kami."
    },
    {
      question: "Apakah donasi saya akan tersalurkan dengan baik?",
      answer: "Ya, setiap donasi dicatat dan disalurkan langsung untuk program sosial, pendidikan, dan kemanusiaan. Kami berkomitmen untuk transparansi penuh dan dapat memberikan konfirmasi penyaluran donasi."
    },
    {
      question: "Siapa saja yang menjadi penerima manfaat?",
      answer: "Saat ini YIMBP membina 39 anak yatim, piatu, dan dhuafa dari lingkungan sekitar Kaliwungu, Kudus. Program kami juga menjangkau keluarga-keluarga kurang mampu di area tersebut."
    },
    {
      question: "Apakah bisa donasi selain uang?",
      answer: "Ya, kami juga menerima donasi dalam bentuk sembako, buku, pakaian layak pakai, atau perlengkapan sekolah. Hubungi kami via WhatsApp untuk koordinasi penerimaan barang."
    },
    {
      question: "Bagaimana cara menjadi relawan?",
      answer: "Silakan hubungi kami via WhatsApp di 0813-2858-8004 atau email ke insanmuria@gmail.com untuk informasi program relawan. Kami selalu terbuka untuk menerima relawan yang ingin berkontribusi."
    },
    {
      question: "Apakah ada laporan penyaluran donasi?",
      answer: "Kami menyediakan laporan berkala untuk donatur yang meminta. Silakan hubungi kami via WhatsApp atau email untuk mendapatkan informasi detail tentang penyaluran donasi."
    },
    {
      question: "Berapa minimal donasi?",
      answer: "Tidak ada minimal donasi. Setiap nominal sangat berarti bagi kami dan anak-anak binaan. Yang terpenting adalah niat baik dan keikhlasan Anda dalam membantu sesama."
    }
  ]

  return (
    <SectionContainer id="faq">
      <SectionHeading
        title="Pertanyaan yang Sering Diajukan"
        subtitle="Temukan jawaban atas pertanyaan umum tentang YIMBP"
      />

      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible>
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-slate-600">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* Additional Help */}
      <div className="mt-12 text-center">
        <p className="text-slate-600 mb-4">
          Masih ada pertanyaan lain?
        </p>
        <a 
          href={`https://wa.me/6281328588004?text=${encodeURIComponent('Assalamualaikum, saya ingin bertanya tentang YIMBP')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-primary hover:text-brand-secondary font-medium inline-flex items-center gap-2"
        >
          Hubungi kami via WhatsApp →
        </a>
      </div>
    </SectionContainer>
  )
}
