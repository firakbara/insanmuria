import type { Metadata } from 'next'
import './globals.css'
import ClientLayout from './ClientLayout'

export const metadata: Metadata = {
  title: 'Yayasan Insan Muria Bakti Pertiwi | Yayasan Sosial Kudus',
  description: 'Yayasan resmi SK Kemenkumham sejak 2019. Fokus pemberdayaan anak yatim, piatu & dhuafa di Kudus, Jawa Tengah.',
  keywords: 'yayasan kudus, yayasan insan muria, donasi anak yatim kudus, yayasan sosial jawa tengah',
  openGraph: {
    title: 'YIMBP - Yayasan Sosial Terpercaya Kudus',
    description: 'Yayasan resmi membina 39 anak yatim, piatu & dhuafa sejak 2019',
    type: 'website',
    locale: 'id_ID',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className="antialiased">
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  )
}
