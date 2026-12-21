import { products, wa, productMsg } from '@/lib/data';
import { Check } from 'lucide-react';
import { Eyebrow, Reveal, WaButton } from './ui';
export default function Products() {
  return (
    <section id="productos" className="bg-pearl py-24">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Productos destacados</Eyebrow>
          <h2 className="font-display text-3xl font-semibold text-night sm:text-5xl">Productos Atomy para tu rutina</h2>
          <p className="mt-4 text-slate-600">Consulta precio y disponibilidad directamente con Ramón.</p>
        </Reveal>
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p, k) => (
            <Reveal key={p.id} delay={(k % 3) * 0.08} className={p.featured ? 'lg:col-span-3' : ''}>
              <article className={`flex h-full overflow-hidden rounded-[1.75rem] bg-white shadow-[0_20px_50px_-20px_rgba(0,59,115,.25)] ring-1 ring-slate-100 transition hover:-translate-y-1 ${p.featured ? 'flex-col md:flex-row' : 'flex-col'}`}>
                <div className={`grid place-items-center bg-gradient-to-br from-[#e8f5fd] to-white ${p.featured ? 'md:w-1/2' : ''}`}>
                  {p.type === 'image'
                    ? <img src={p.src} alt={p.name} loading="lazy" className="max-h-[440px] w-full object-contain" />
                    : <video src={p.src} poster={p.poster} controls playsInline preload="none" aria-label={p.name} className="h-[420px] w-full bg-black object-contain" />}
                </div>
                <div className={`flex flex-1 flex-col p-7 ${p.featured ? 'justify-center md:p-12' : ''}`}>
                  {p.featured && <span className="mb-3 w-fit rounded-full bg-gold/15 px-3 py-1 font-display text-xs font-semibold uppercase tracking-widest text-[#8a6d0a]">★ Producto estrella</span>}
                  <h3 className="font-display text-xl font-semibold text-night sm:text-2xl">{p.name}</h3>
                  <p className="mt-3 text-slate-600">{p.desc}</p>
                  <ul className="my-5 space-y-2.5">
                    {p.features.map(f => <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700"><Check className="mt-0.5 h-4 w-4 shrink-0 text-atomy" strokeWidth={3} />{f}</li>)}
                  </ul>
                  <WaButton href={wa(productMsg(p.short))} className="mt-auto w-fit">CONSULTAR PRECIO</WaButton>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
