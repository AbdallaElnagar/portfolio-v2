import { useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';

interface BeforeAfterSliderProps {
  image: string;
  title: string;
}

/**
 * Draggable structure/product comparison using the real Benaa artwork.
 * The left state is a monochrome blueprint treatment of the same image;
 * the right state is the finished colour product. No fake screenshot.
 */
export const BeforeAfterSlider = ({ image, title }: BeforeAfterSliderProps) => {
  const [position, setPosition] = useState(54);

  return (
    <div className="relative overflow-hidden rounded-[1.6rem] border border-white/12 bg-[#071423] shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
      <div className="relative aspect-[16/10] select-none overflow-hidden sm:aspect-[16/8]">
        <img
          src={image}
          alt={`${title} finished product`}
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain p-6 sm:p-10"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          aria-hidden="true"
        >
          <img
            src={image}
            alt=""
            draggable={false}
            className="absolute inset-0 h-full w-full object-contain p-6 grayscale contrast-125 brightness-[0.72] sm:p-10"
          />
          <div className="software-grid absolute inset-0 bg-cyan-500/15 mix-blend-screen" />
          <div className="absolute inset-0 bg-[#06263f]/35" />
        </div>

        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 font-mono text-[9px] font-black uppercase tracking-[0.18em] text-cyan-100 backdrop-blur">
          Structure
        </span>
        <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 font-mono text-[9px] font-black uppercase tracking-[0.18em] text-white backdrop-blur">
          Product
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white shadow-[0_0_18px_rgba(255,255,255,0.75)]"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-[#050b14]/90 text-white shadow-xl">
            <ChevronsLeftRight className="h-5 w-5" />
          </span>
        </div>

        <input
          type="range"
          min={4}
          max={96}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={`Compare ${title} structure and finished product`}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4">
        <p className="text-sm font-black text-white">{title}</p>
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
          Drag to compare
        </p>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
