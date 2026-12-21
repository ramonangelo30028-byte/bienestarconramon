'use client';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WaButton } from './ui';
import { wa, GENERAL_MSG } from '@/lib/data';
const links = [['Inicio', '#inicio'], ['Productos', '#productos'], ['Beneficios', '#beneficios'], ['Galería', '#galeria'], ['Emprende', '#emprende'], ['Preguntas frecuentes', '#faq'], ['Contacto', '#contacto']];
export default function Header() {
  const [open, setOpen] = useState(false); const [solid, setSolid] = useState(false);
  useEffect(() => { const f = () => setSolid(scrollY > 20); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${solid || open ? 'bg-night/90 shadow-lg backdrop-blur-xl' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5">
        <a href="#inicio" className="font-display text-lg font-semibold tracking-tight text-white">Bienestar <span className="font-medium text-gold">con Ramón</span></a>
        <nav aria-label="Principal" className="hidden items-center gap-6 xl:flex">
          {links.map(([l, h]) => <a key={h} href={h} className="text-[13px] font-medium text-white/80 transition hover:text-white">{l}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <WaButton href={wa(GENERAL_MSG)} className="hidden !py-2.5 sm:inline-flex">WhatsApp</WaButton>
          <button aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full text-white xl:hidden">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <nav aria-label="Móvil" className="flex flex-col gap-1 px-5 pb-6 xl:hidden">
          {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-display text-lg text-white/90 hover:bg-white/10">{l}</a>)}
          <WaButton href={wa(GENERAL_MSG)} className="mt-3">Escribir por WhatsApp</WaButton>
        </nav>
      )}
    </header>
  );
}
