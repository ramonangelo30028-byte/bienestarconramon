'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { media, wa, GENERAL_MSG } from '@/lib/data';
import { Eyebrow, Reveal, WaButton } from './ui';

function useVisibleCount() {
  const [n, setN] = useState(1);
  useEffect(() => { const f = () => setN(innerWidth < 640 ? 1 : innerWidth < 1024 ? 2 : 3); f(); addEventListener('resize', f); return () => removeEventListener('resize', f); }, []);
  return n;
}
const btn = 'grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75 active:scale-90';

export default function Carousel() {
  const n = useVisibleCount(); const total = media.length;
  const [idx, setIdx] = useState(0), [playing, setPlaying] = useState(true), [muted, setMuted] = useState(true), [inView, setInView] = useState(false), [zoom, setZoom] = useState<string | null>(null);
  const root = useRef<HTMLElement>(null), vids = useRef<(HTMLVideoElement | null)[]>([]), boxes = useRef<(HTMLDivElement | null)[]>([]), touchX = useRef<number | null>(null);
  const next = useCallback(() => setIdx(i => (i + 1) % total), [total]);
  const prev = () => setIdx(i => (i - 1 + total) % total);
  const active = media[idx]; const run = playing && inView && !zoom;

  useEffect(() => { const o = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 }); root.current && o.observe(root.current); return () => o.disconnect(); }, []);
  // Solo el video activo se reproduce; todos los demás se pausan (nunca dos a la vez).
  useEffect(() => {
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === idx && run) { v.muted = muted; v.play().catch(() => { v.muted = true; setMuted(true); v.play().catch(() => {}); }); }
      else { v.pause(); if (i !== idx) v.currentTime = 0; }
    });
  }, [idx, run, muted, n]);
  // Fotos: 5 segundos.
  useEffect(() => { if (active.type === 'image' && run) { const t = setTimeout(next, 5000); return () => clearTimeout(t); } }, [idx, run, active.type, next]);

  const fullscreen = (i: number) => {
    const m = media[i];
    if (m.type === 'image') return setZoom(m.src);
    const v = vids.current[i] as any; const box = boxes.current[i];
    if (v?.webkitEnterFullscreen && !box?.requestFullscreen) v.webkitEnterFullscreen(); else (box || v)?.requestFullscreen?.();
  };
  const slots = Array.from({ length: n }, (_, k) => (idx - (n === 3 ? 1 : 0) + k + total) % total);

  return (
    <section id="galeria" ref={root} className="overflow-hidden bg-night py-24 text-white" aria-roledescription="carrusel" aria-label="Galería de imágenes y videos">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow light>Galería</Eyebrow>
          <h2 className="font-display text-3xl font-semibold sm:text-5xl">Descubre la experiencia Atomy</h2>
          <p className="mt-4 text-white/70">Conoce nuestros productos de cerca y descubre cómo puedes incorporarlos a tu día a día.</p>
        </Reveal>
        <div className="relative mt-12" onTouchStart={e => (touchX.current = e.touches[0].clientX)} onTouchEnd={e => { if (touchX.current === null) return; const d = e.changedTouches[0].clientX - touchX.current; if (Math.abs(d) > 50) d < 0 ? next() : prev(); touchX.current = null; }}>
          <div className="flex h-[var(--h)] [--h:500px] sm:[--h:580px]">
            {slots.map(mi => {
              const m = media[mi]; const isActive = mi === idx;
              return (
                <div key={m.id} style={{ width: `${100 / n}%` }} className={`pop flex items-center justify-center px-2 transition-all duration-500 sm:px-3 ${isActive ? 'scale-100 opacity-100' : 'scale-[.88] opacity-60'}`}>
                  <div ref={el => { boxes.current[mi] = el; }} onClick={() => !isActive && setIdx(mi)} style={{ width: '100%', aspectRatio: `${m.w}/${m.h}`, maxWidth: `calc(var(--h) * ${m.w / m.h})` }}
                    className={`relative overflow-hidden rounded-3xl bg-black ring-1 ring-white/15 ${isActive ? 'shadow-[0_30px_70px_-15px_rgba(0,159,227,.45)]' : 'cursor-pointer'}`}>
                    {m.type === 'image'
                      ? <img src={m.src} alt={m.alt} width={m.w} height={m.h} draggable={false} className="h-full w-full object-contain" />
                      : <video ref={el => { vids.current[mi] = el; }} src={m.src} poster={m.poster} playsInline muted preload={isActive ? 'auto' : 'none'} onEnded={() => isActive && next()} aria-label={m.alt} className="h-full w-full object-contain" />}
                    {isActive && (
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent p-3 pt-10">
                        <button className={btn} onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pausar' : 'Reproducir'}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
                        <div className="flex gap-2">
                          {m.type === 'video' && <button className={btn} onClick={() => setMuted(!muted)} aria-label={muted ? 'Activar sonido' : 'Silenciar'}>{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>}
                          <button className={btn} onClick={() => fullscreen(mi)} aria-label={m.type === 'image' ? 'Ampliar imagen' : 'Pantalla completa'}><Maximize2 size={18} /></button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <button onClick={prev} aria-label="Anterior" className={`${btn} absolute left-0 top-1/2 -translate-y-1/2 !h-12 !w-12 sm:-left-2`}><ChevronLeft /></button>
          <button onClick={next} aria-label="Siguiente" className={`${btn} absolute right-0 top-1/2 -translate-y-1/2 !h-12 !w-12 sm:-right-2`}><ChevronRight /></button>
        </div>
        <div className="mt-8 flex justify-center gap-2" role="tablist">
          {media.map((m, i) => <button key={m.id} role="tab" aria-selected={i === idx} aria-label={`Ir al elemento ${i + 1}`} onClick={() => setIdx(i)} className={`h-2 rounded-full transition-all ${i === idx ? 'w-8 bg-gold' : 'w-2 bg-white/30'}`} />)}
        </div>
        <div className="mt-12 text-center"><WaButton big href={wa(GENERAL_MSG)}>QUIERO INFORMACIÓN POR WHATSAPP</WaButton></div>
      </div>
      {zoom && (
        <div role="dialog" aria-modal="true" onClick={() => setZoom(null)} className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4">
          <button className={`${btn} absolute right-4 top-4`} aria-label="Cerrar"><X /></button>
          <img src={zoom} alt="Imagen ampliada" className="max-h-[90vh] max-w-full rounded-2xl object-contain" />
        </div>
      )}
    </section>
  );
}
