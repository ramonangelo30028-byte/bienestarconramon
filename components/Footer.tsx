import { PHONE_LABEL, wa, GENERAL_MSG } from '@/lib/data';
export default function Footer() {
  return (
    <footer className="bg-night py-14 text-white/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 md:flex-row md:justify-between">
        <div>
          <p className="font-display text-xl font-semibold text-white">Bienestar con Ramón</p>
          <p className="mt-2">Bienestar, belleza y calidad de vida.</p>
          <p className="mt-4 text-sm">Distribuidor independiente de Atomy.</p>
        </div>
        <div><p className="text-sm uppercase tracking-widest text-gold">Contacto</p>
          <a href={wa(GENERAL_MSG)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-white hover:underline">WhatsApp: {PHONE_LABEL}</a></div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-5 pt-6 text-xs">© 2026 Bienestar con Ramón. Todos los derechos reservados.</p>
    </footer>
  );
}
