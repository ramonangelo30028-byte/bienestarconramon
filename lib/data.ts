// ✏️ Para agregar contenido nuevo: copia el archivo a /public/media y añade un objeto en `media` y/o `products`.
export const PHONE = '573143196626';
export const PHONE_LABEL = '+57 314 319 6626';
export const wa = (msg: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
export const GENERAL_MSG = '¡Hola, Ramón! 👋 Acabo de visitar tu página Bienestar con Ramón y me gustaría conocer más sobre los productos Atomy, sus precios y cómo puedo adquirirlos.';
export const EMPRENDE_MSG = '¡Hola, Ramón! 👋 Vi tu página y me interesa conocer cómo funciona el emprendimiento con Atomy. ¿Podrías compartir más información?';
export const productMsg = (name: string) => `¡Hola, Ramón! 👋 Estoy interesado en ${name}. Me gustaría conocer su precio, disponibilidad y forma de entrega.`;

export type MediaItem = { id: string; type: 'image' | 'video'; src: string; poster?: string; w: number; h: number; alt: string };
const V: Record<number,string> = { 2:'/media/ato2.mp4',3:'/media/ato3.mp4',4:'/media/ato4.mp4',5:'/media/ato5.mp4',9:'/media/ato9.mp4' };
const P: Record<number,string> = { 2:'/media/ato2-poster.jpg',3:'/media/ato3-poster.jpg',4:'/media/ato4-poster.jpg',5:'/media/ato5-poster.jpg',9:'/media/ato9-poster.jpg' };
const I: Record<number,string> = { 1:'/media/ato1.jpg',6:'/media/ato6.jpg',7:'/media/ato7.jpg', 10:'/media/ato10.jpg', 11:'/media/ato11.jpg', 12:'/media/ato12.jpg', 13:'/media/ato13.jpg', 14:'/media/ato2.jpg', 15:'/media/tienda.jpg' };
const v = (n: number, w: number, h: number, alt: string): MediaItem => ({ id: `ato${n}`, type: 'video', src: V[n], poster: P[n], w, h, alt });
const i = (n: number, w: number, h: number, alt: string): MediaItem => ({ id: `ato${n}`, type: 'image', src: I[n], w, h, alt });
// Orden inicial del carrusel (ato8.mp4 excluido: duplicado de ato2.mp4)
export const media: MediaItem[] = [
  i(1, 736, 736, 'Pasta dental Atomy con propóleo junto a miel'),
  v(2, 478, 850, 'Video de la pasta dental Atomy con flúor y propóleos'),
  i(7, 640, 713, 'Pasta dental Atomy con propóleo, miel y cepillo'),
  v(3, 478, 850, 'Video de productos de cuidado personal Atomy'),
  i(6, 564, 609, 'Pasta dental Atomy con propóleo en distintos formatos'),
  v(4, 720, 1280, 'Video de Atomy Café Arabica Black'),
  v(5, 720, 1280, 'Video del set Atomy Evening Care 4 Set'),
  v(9, 478, 850, 'Video de la línea Atomy Skin Care System The Fame'),
  i(10, 736, 1105, 'Línea facial Atomy Absolute CellActive'),
  i(11, 720, 960, 'Protector solar Atomy SPF 50+, caja y tubo'),
  i(12, 564, 812, 'Crema corporal Atomy Ultra Rich Body Cream'),
  i(13, 564, 676, 'Ollas y sartén Atomy Medi Cook'),
  i(14, 564, 679, '¿Sabes qué es Atomy? Un supermercado en línea del que puedes ser parte'),
  i(15, 720, 1077, 'Compra tus productos de todos los días en Atomy'),
];

export type Product = { id: string; name: string; short: string; desc: string; features: string[]; src: string; poster?: string; type: 'image' | 'video'; featured?: boolean };
export const products: Product[] = [
  { id: 'pasta', name: 'Pasta dental Atomy con propóleo', short: 'la pasta dental Atomy con propóleo', featured: true, type: 'image', src: '/media/ato6.jpg',
    desc: 'Nuestro producto estrella: una pasta dental con la esencia del propóleo, en una presentación que se luce en tu baño y acompaña tu rutina de higiene bucal.',
    features: ['Con flúor y propóleos, según su empaque', 'Contenido neto de 200 g', 'Hecho en la República de Corea'] },
  { id: 'cafe', name: 'Atomy Café Arabica Black', short: 'el Atomy Café Arabica Black', type: 'video', src: '/media/ato4.mp4', poster: '/media/ato4-poster.jpg',
    desc: 'Café instantáneo en sobres individuales para disfrutar una taza en cualquier momento, en casa o en la oficina.',
    features: ['Café instantáneo Arabica Black', 'Sobres individuales fáciles de llevar', 'Presentación en caja'] },
  { id: 'evening', name: 'Atomy Evening Care 4 Set', short: 'el set Atomy Evening Care 4 Set', type: 'video', src: '/media/ato5.mp4', poster: '/media/ato5-poster.jpg',
    desc: 'Un estuche pensado para tu momento de cuidado de la noche, con varios productos reunidos en una sola presentación.',
    features: ['Set de cuidado nocturno', 'Presentación en estuche', 'Marca Atomy'] },
  { id: 'fame', name: 'Skin Care System The Fame', short: 'la línea Atomy Skin Care System The Fame', type: 'video', src: '/media/ato9.mp4', poster: '/media/ato9-poster.jpg',
    desc: 'Una línea de cuidado facial de diseño minimalista para construir una rutina completa de belleza.',
    features: ['Incluye esencia, tónico, loción y crema para ojos', 'Línea de cuidado facial', 'Marca Atomy'] },
  { id: 'cuidado', name: 'Colección de cuidado personal', short: 'los productos de cuidado personal Atomy', type: 'video', src: '/media/ato3.mp4', poster: '/media/ato3-poster.jpg',
    desc: 'Una variedad de productos Atomy para tu rutina diaria: del cuidado de la piel al cuidado bucal.',
    features: ['Mascarillas faciales y cremas', 'Cepillos y cuidado bucal', 'Marca Atomy'] },
  { id: 'absolute', name: 'Atomy Absolute CellActive', short: 'la línea Atomy Absolute CellActive', type: 'image', src: '/media/ato10.jpg',
    desc: 'Una línea facial coreana de seis productos para acompañar tu rutina de cuidado de principio a fin.',
    features: ['Tónico, ampolla, sérum y loción', 'Contorno de ojos y crema nutritiva', 'Marca Atomy'] },
  { id: 'solar', name: 'Atomy Protector Solar SPF 50+', short: 'el protector solar Atomy SPF 50+', type: 'image', src: '/media/ato11.jpg',
    desc: 'Un protector solar de amplio espectro para completar tu rutina de todos los días.',
    features: ['SPF 50+, según su empaque', 'Amplio espectro UVA y UVB', 'Tubo de 60 mL'] },
  { id: 'corporal', name: 'Atomy Ultra Rich Body Cream', short: 'la crema corporal Atomy Ultra Rich Body Cream', type: 'image', src: '/media/ato12.jpg',
    desc: 'Una crema de textura rica para el cuidado de la piel del cuerpo.',
    features: ['Con manteca de karité y moringa, según su empaque', 'Contenido de 200 mL', 'Para uso corporal'] },
  { id: 'ollas', name: 'Atomy Medi Cook', short: 'las ollas Atomy Medi Cook', type: 'image', src: '/media/ato13.jpg',
    desc: 'Una línea de ollas y sartén de acero inoxidable para cocinar en casa.',
    features: ['Acero inoxidable 316, según su presentación', 'Ollas de varios tamaños y sartén', 'Marca Atomy'] },
];

export const introVideo = { src: '/media/ato-intro.mp4', poster: '/media/ato-intro-poster.jpg', title: 'Conoce Atomy en 2 minutos' };
