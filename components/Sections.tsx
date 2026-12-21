'use client';
import { useState } from 'react';
import { ChevronDown, HeartHandshake, Sparkles, ShieldCheck, MessagesSquare } from 'lucide-react';
import { wa, GENERAL_MSG, EMPRENDE_MSG } from '@/lib/data';
import { Eyebrow, Reveal, WaButton } from './ui';

const benefits = [
  [HeartHandshake, 'Atención personalizada', 'Te acompaño para encontrar los productos que mejor se adapten a tus preferencias.'],
  [Sparkles, 'Innovación coreana', 'Descubre nuevas alternativas para tu rutina de cuidado personal.'],
  [ShieldCheck, 'Compra acompañada', 'Resuelve tus dudas antes de tomar una decisión.'],
  [MessagesSquare, 'Cercanía y confianza', 'Comunícate directamente conmigo a través de WhatsApp.'],
] as const;
export function Benefits() {
  return (
    <section id="beneficios" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center"><Eyebrow>Beneficios</Eyebrow><h2 className="font-display text-3xl font-semibold text-night sm:text-5xl">¿Por qué elegir Bienestar con Ramón?</h2></Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(([Icon, t, d], k) => (
            <Reveal key={t} delay={k * 0.08}>
              <div className="group h-full rounded-3xl border border-slate-100 bg-pearl p-8 transition duration-300 hover:-translate-y-1.5 hover:bg-gradient-to-br hover:from-deep hover:to-night hover:text-white hover:shadow-2xl">
                <div className="flex items-center justify-between"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-atomy shadow-sm"><Icon /></span><span className="font-display text-3xl font-semibold text-gold/70">0{k + 1}</span></div>
                <h3 className="mt-6 font-display text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 group-hover:text-white/75">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Emprende() {
  return (
    <section id="emprende" className="relative overflow-hidden bg-deep py-24 text-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <Reveal className="mx-auto max-w-3xl px-5 text-center">
        <Eyebrow light>Emprende</Eyebrow>
        <h2 className="font-display text-3xl font-semibold leading-tight sm:text-5xl">¿Y si además de consumir, descubres una nueva forma de emprender?</h2>
        <p className="mt-6 text-lg text-white/80">Conoce una comunidad de personas que comparten productos, aprenden nuevas habilidades y exploran una alternativa de emprendimiento con Atomy.</p>
        <p className="mt-4 text-white/70">Descubre cómo funciona el modelo de distribución independiente, sus requisitos y posibilidades.</p>
        <a href={wa(EMPRENDE_MSG)} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex rounded-full bg-gold px-8 py-4 font-display text-sm font-semibold text-night shadow-xl transition hover:-translate-y-0.5 hover:brightness-110 active:scale-95">QUIERO CONOCER LA OPORTUNIDAD</a>
      </Reveal>
    </section>
  );
}

const faqs = [
  ['¿Qué es Atomy?', 'Atomy es una marca de origen coreano de productos de cuidado personal, belleza y bienestar. Aquí te ayudo a conocer sus productos.'],
  ['¿Cómo puedo adquirir los productos?', 'Escríbeme por WhatsApp, cuéntame qué te interesa y te explico el proceso paso a paso.'],
  ['¿Cómo puedo consultar los precios?', 'Usa el botón “Consultar precio” de cada producto: se abrirá un chat conmigo con el mensaje ya redactado.'],
  ['¿Realizan envíos a mi ciudad?', 'Cuéntame desde qué ciudad y país nos escribes y te confirmo la disponibilidad y la forma de entrega.'],
  ['¿Cómo puedo registrarme?', 'Escríbeme por WhatsApp y te indico cómo hacerlo y qué datos necesitas.'],
  ['¿Puedo emprender con Atomy?', 'Existe un modelo de distribución independiente. Te explico cómo funciona, sus requisitos y sus posibilidades, sin promesas de ingresos.'],
  ['¿Cómo puedo recibir asesoría personalizada?', 'Toca cualquier botón de WhatsApp y conversamos directamente. La atención es personalizada y sin compromiso.'],
];
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-pearl py-24">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal className="text-center"><Eyebrow>Preguntas frecuentes</Eyebrow><h2 className="font-display text-3xl font-semibold text-night sm:text-5xl">Resolvamos tus dudas</h2></Reveal>
        <div className="mt-12 space-y-3">
          {faqs.map(([q, a], i) => (
            <div key={q} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
              <h3><button aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display font-medium text-night">
                {q}<ChevronDown className={`h-5 w-5 shrink-0 text-atomy transition ${open === i ? 'rotate-180' : ''}`} /></button></h3>
              <div id={`faq-${i}`} className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}><div className="overflow-hidden"><p className="px-6 pb-5 text-slate-600">{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section id="contacto" className="bg-gradient-to-br from-night via-deep to-atomy/80 py-24 text-center text-white">
      <Reveal className="mx-auto max-w-2xl px-5">
        <h2 className="font-display text-3xl font-semibold sm:text-5xl">Da el primer paso hacia tu bienestar.</h2>
        <p className="mt-5 text-lg text-white/80">Estoy aquí para ayudarte a conocer los productos y resolver tus dudas de manera personalizada.</p>
        <div className="mt-10"><WaButton big href={wa(GENERAL_MSG)}>HABLAR CON RAMÓN POR WHATSAPP</WaButton></div>
        <p className="mt-5 text-sm text-white/60">Atención personalizada y sin compromiso.</p>
      </Reveal>
    </section>
  );
}
