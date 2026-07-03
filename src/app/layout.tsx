import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import FooterWrapper from "@/components/ui/FooterWrapper";
import FloatingContact from "@/components/ui/FloatingContact";
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://hotel-angostura.com'),
  title: {
    default: "Hotel Angostura & Restaurante Las Gaviotas",
    template: "%s | Hotel Angostura"
  },
  description: "Una experiencia de exclusividad, lujo y tradición a orillas de la represa de la Angostura en Cochabamba, Bolivia. Hospedaje y alta gastronomía.",
  keywords: ["Hotel Cochabamba", "Restaurante La Angostura", "Cabaña Las Gaviotas", "Turismo Bolivia", "Hotel con piscina Cochabamba", "Restaurante Cochabamba", "Eventos Cochabamba"],
  authors: [{ name: "Cabaña Las Gaviotas" }],
  openGraph: {
    title: "Hotel Angostura & Restaurante Las Gaviotas",
    description: "Una experiencia de exclusividad y tradición a orillas de la represa de la Angostura en Cochabamba. El lugar perfecto para tu descanso.",
    url: "https://hotel-angostura.com", // Puedes cambiar esto por el dominio real
    siteName: "Hotel Angostura",
    images: [
      {
        url: "/images/hotel/hero.jpg", // Asegúrate de tener una imagen llamativa aquí
        width: 1200,
        height: 630,
        alt: "Vista del Hotel Angostura",
      },
    ],
    locale: "es_BO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Angostura & Restaurante Las Gaviotas",
    description: "Una experiencia de exclusividad y tradición en Cochabamba, Bolivia.",
    images: ["/images/hotel/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${playfair.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-angostura-cream text-angostura-dark selection:bg-angostura-green selection:text-white relative">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <FooterWrapper />
        <FloatingContact />
      </body>
    </html>
  );
}
