import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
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
      <body>
        {children}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '2958836631169696');
          fbq('track', 'PageView');`}
        </Script>
        <noscript>
          <img height="1" width="1" style={{ display: 'none' }} alt=""
            src="https://www.facebook.com/tr?id=2958836631169696&ev=PageView&noscript=1" />
        </noscript>
        <Script id="tiktok-pixel" strategy="afterInteractive">
          {`!function (w, d, t) {
          w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(
          var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script")
          ;n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
          ttq.load('DCLA77JC77U6PVDIVI8G');
          ttq.page();
        }(window, document, 'ttq');`}
        </Script>
      </body>
    </html>
  );
}
