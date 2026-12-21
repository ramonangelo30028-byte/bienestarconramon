'use client';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { WaButton } from './ui';
import { wa, GENERAL_MSG } from '@/lib/data';
export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-gradient-to-br from-night via-deep to-[#0a5a9c] pt-28 pb-20 text-white">
      <div className="pointer-events-none absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-atomy/25 blur-[120px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-5 font-display text-xs font-semibold tracking-[.25em] text-gold">BIENESTAR • BELLEZA • CALIDAD DE VIDA</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }} className="font-display text-[2.6rem] font-semibold leading-[1.08] tracking-tight sm:text-6xl">
            El bienestar comienza <span className="bg-gradient-to-r from-atomy to-white bg-clip-text text-transparent">con lo que eliges cada día.</span>
          </motion.h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">Descubre productos coreanos que combinan innovación, calidad y cuidado personal para acompañarte en tu rutina diaria.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#productos" className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 font-display text-sm font-semibold text-deep shadow-xl transition hover:-translate-y-0.5 active:scale-95">QUIERO CONOCER LOS PRODUCTOS</a>
            <WaButton href={wa(GENERAL_MSG)}>HABLAR CON RAMÓN</WaButton>
          </div>
          <ul className="mt-10 grid gap-3 text-sm text-white/85 sm:grid-cols-3">
            {['Atención personalizada.', 'Productos de origen coreano.', 'Asesoría directa por WhatsApp.'].map(t => (
              <li key={t} className="flex items-start gap-2"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-night"><Check className="h-3 w-3" strokeWidth={3} /></span>{t}</li>
            ))}
          </ul>
        </div>
        <motion.div initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .2 }} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <img src="/media/ato1.jpg" alt="Pasta dental Atomy con propóleo junto a un tazón de miel" width={736} height={736} className="aspect-square w-full rounded-[2rem] object-cover shadow-[0_40px_80px_-20px_rgba(0,0,0,.6)] ring-1 ring-white/20" />
          <img src="/media/ato7.jpg" alt="Pasta dental Atomy con propóleo sobre un frasco de miel" width={640} height={713} className="absolute -bottom-8 -left-3 w-[42%] rounded-3xl border-4 border-white object-cover shadow-2xl sm:-left-8" />
          <div className="absolute -right-2 top-6 rounded-2xl bg-white/95 px-4 py-3 text-night shadow-xl sm:-right-6">
            <p className="font-display text-[11px] font-semibold uppercase tracking-widest text-atomy">Destacado</p>
            <p className="font-display text-sm font-semibold">Pasta dental con propóleo</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
