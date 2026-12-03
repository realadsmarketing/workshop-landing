import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { workshop } from "@/content/workshop";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const c = workshop.compartir;
const url = `${c.url}/`;
const imagen = { url: `${c.url}${c.imagen}`, width: 1200, height: 630, alt: c.imagenAlt, type: "image/jpeg" };

export const metadata: Metadata = {
  title: c.titulo,
  description: c.descripcion,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    locale: "es_VE",
    url,
    siteName: "Real ADS",
    title: c.titulo,
    description: c.descripcion,
    images: [imagen],
  },
  twitter: {
    card: "summary_large_image",
    title: c.titulo,
    description: c.descripcion,
    images: [imagen],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1540",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${montserrat.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
