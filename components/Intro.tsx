import { introVideo, wa, GENERAL_MSG } from '@/lib/data';
import { Eyebrow, Reveal, WaButton } from './ui';
export default function Intro() {
  return (
    <section id="conoce" className="bg-white py-24">
      <div className="mx-auto max-w-5xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Conoce Atomy</Eyebrow>
          <h2 className="font-display text-3xl font-semibold text-night sm:text-5xl">{introVideo.title}</h2>
          <p className="mt-4 text-slate-600">Dale play y descubre qué es Atomy, cómo adquirir los productos y cómo puedo acompañarte.</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          <div className="overflow-hidden rounded-[2rem] bg-black shadow-[0_40px_80px_-30px_rgba(0,59,115,.55)] ring-1 ring-slate-200">
            <video src={introVideo.src} poster={introVideo.poster} controls playsInline preload="none" aria-label={introVideo.title} className="aspect-video w-full bg-black" />
          </div>
          <div className="mt-8 text-center"><WaButton href={wa(GENERAL_MSG)}>TENGO UNA PREGUNTA</WaButton></div>
        </Reveal>
      </div>
    </section>
  );
}
