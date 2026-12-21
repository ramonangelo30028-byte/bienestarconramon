import type { Metadata, Viewport } from 'next';
import './globals.css';
const title = 'Bienestar con Ramón | Productos Atomy';
const description = 'Descubre productos Atomy de cuidado personal, belleza y bienestar con la asesoría personalizada de Ramón. Consulta precios y disponibilidad por WhatsApp.';
export const metadata: Metadata = {
  metadataBase: new URL('https://bienestarconramon.vercel.app'),
  title, description,
  openGraph: { title, description, url: 'https://bienestarconramon.vercel.app', siteName: 'Bienestar con Ramón', locale: 'es_LA', type: 'website', images: [{ url: '/media/ato1.jpg', width: 736, height: 736 }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/media/ato1.jpg'] },
};
export const viewport: Viewport = { themeColor: '#071B35', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
