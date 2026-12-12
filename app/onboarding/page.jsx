"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Home, Store, Sparkles } from "lucide-react";

const slides = [
  { Icon: Compass, title: "Eksplorasi desa terpelosok", text: "Temukan desa wisata tersembunyi yang belum ramai dikunjungi.", img: "https://picsum.photos/seed/ob1/600/700" },
  { Icon: Home, title: "Menginap & ditemani guide lokal", text: "Tidur di homestay warga dan jelajah bersama pemandu yang paham desanya.", img: "https://picsum.photos/seed/ob2/600/700" },
  { Icon: Store, title: "Temukan UMKM & kuliner warga", text: "Lihat produk lokal dan hubungi penjual langsung.", img: "https://picsum.photos/seed/ob3/600/700" },
  { Icon: Sparkles, title: "Panduan wisata desa", text: "Cari homestay, guide lokal, dan UMKM dari katalog contoh.", img: "https://picsum.photos/seed/ob4/600/700" },
];

const variants = {
  enter: (direction) => ({ x: direction > 0 ? 320 : -320, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({ x: direction > 0 ? -320 : 320, opacity: 0 }),
};

export default function Onboarding() {
  const [[index, direction], setPage] = useState([0, 0]);
  const go = (step) =>
    setPage(([current]) =>
      current + step < 0 || current + step >= slides.length
        ? [current, 0]
        : [current + step, step]
    );
  const slide = slides[index];
  const Icon = slide.Icon;

  return (
    <main className="soft-mesh mx-auto flex min-h-dvh max-w-md flex-col px-5 pb-8 pt-5">
      <div className="flex h-7 items-center justify-between">
        <span className="font-serif text-sm font-semibold text-navy">Desa Jelajah</span>
        {index !== slides.length - 1 && (
          <Link href="/" className="border-b border-navy/40 pb-1 text-[11px] font-bold uppercase tracking-widest text-ink/60">Lewati</Link>
        )}
      </div>
      <div className="relative mt-3 flex-1 overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <motion.section
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80 || info.velocity.x < -500) go(1);
              else if (info.offset.x > 80 || info.velocity.x > 500) go(-1);
            }}
            className="absolute inset-0 flex flex-col"
          >
            <div className="glass-card relative min-h-0 flex-1 overflow-hidden rounded-lg p-1">
              <motion.img layoutId="onboarding-slide-image" src={slide.img} alt="" draggable={false} className="h-full w-full rounded-md object-cover" transition={{ layout: { type: "spring", stiffness: 280, damping: 30 } }} />
              <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/70 bg-ivory/95 text-navy shadow-soft">
                <Icon size={21} />
              </span>
            </div>
            <div className="relative min-h-[168px] bg-oat px-2 pt-5">
              <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.22em] text-gold">Catatan perjalanan 0{index + 1}</p>
              <h1 className="font-serif text-[29px] leading-[1.02] tracking-[-0.035em] text-navy">{slide.title}</h1>
              <p className="mt-3 max-w-[310px] text-sm leading-relaxed text-ink/70">{slide.text}</p>
            </div>
          </motion.section>
        </AnimatePresence>
      </div>
      <div className="mt-6 flex justify-center gap-2" aria-hidden>
        {slides.map((_, itemIndex) => (
          <span key={itemIndex} className={`relative h-1.5 rounded-full ${itemIndex === index ? "w-6" : "w-1.5 bg-powder"}`}>
            {itemIndex === index && <motion.span layoutId="onboarding-progress-active" className="absolute inset-0 rounded-full bg-navy" transition={{ type: "spring", stiffness: 360, damping: 30 }} />}
          </span>
        ))}
      </div>
      {index === slides.length - 1 ? (
        <Link href="/" className="mt-5 rounded-md bg-navy py-4 text-center font-bold text-oat shadow-soft active:scale-[0.99]">Mulai Jelajah</Link>
      ) : (
        <button onClick={() => go(1)} className="mt-5 border border-navy py-4 font-bold text-navy active:bg-powder">Lanjut</button>
      )}
    </main>
  );
}
