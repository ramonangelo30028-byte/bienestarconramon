'use client';
import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { WaIcon } from './ui';
import { wa, GENERAL_MSG } from '@/lib/data';
const KEY = 'bcr-bubble';
export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  const close = () => setShow(false);
  useEffect(() => {
    let seen = false; try { seen = !!sessionStorage.getItem(KEY); } catch {}
    if (seen) return;
    const t = setTimeout(() => { setShow(true); try { sessionStorage.setItem(KEY, '1'); } catch {} }, 8000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      {show && (
        <div className="pop relative max-w-[240px] rounded-2xl rounded-br-sm bg-white p-4 pr-9 text-sm text-night shadow-2xl ring-1 ring-slate-100">
          <button onClick={close} aria-label="Cerrar mensaje" className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full text-slate-400 hover:bg-slate-100"><X size={14} /></button>
          <a href={wa(GENERAL_MSG)} target="_blank" rel="noopener noreferrer">¡Hola! 👋 Soy Ramón.<br />¿En qué puedo ayudarte?</a>
        </div>
      )}
      <a href={wa(GENERAL_MSG)} target="_blank" rel="noopener noreferrer" aria-label="Escribir a Ramón por WhatsApp" className="ring grid h-16 w-16 place-items-center rounded-full bg-wa text-white shadow-[0_12px_30px_-6px_rgba(0,0,0,.4)] transition hover:scale-110 active:scale-95"><WaIcon className="h-8 w-8" /></a>
    </div>
  );
}
