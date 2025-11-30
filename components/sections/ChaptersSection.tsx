'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const BRAND = {
  primary: '#0d1a63', // SOBA royal blue
  secondary: '#b81e24', // SOBA red
};

const CHAPTERS = [
  'Arizona', 'California', 'Colorado', 'DC', 'Florida', 'Georgia',
  'Illinois', 'Maryland', 'Massachusetts', 'New Jersey', 'New York',
  'North Carolina', 'Ohio', 'Pennsylvania', 'Texas', 'Virginia',
];

export default function ChaptersSection() {
  return (
    <section className="relative overflow-hidden py-20 transition-colors duration-500">
      {/* ---------- Background Gradient ---------- */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(135deg, ${BRAND.primary} 0%, ${BRAND.secondary} 100%)`,
        }}
      />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.06]" />

      <div className="mx-auto max-w-7xl px-4 text-white">
        {/* ---------- MOBILE VERSION ---------- */}
        <div className="block lg:hidden">
          <p className="uppercase tracking-[0.25em] text-[11px] text-white/80">
            Spread over 25 states
          </p>
          <h2 className="font-serif text-2xl mt-2 font-semibold leading-snug">
            We have lots of Chapters
          </h2>

          {/* MAP CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mt-6 mb-8 w-full h-56 rounded-xl overflow-hidden shadow-xl border border-white/10"
          >
            <Image
              src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/arizon-maps-1536x830.png"
              alt="SOBA Chapters Map"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#b81e24]/50 via-[#0d1a63]/40 to-transparent" />
          </motion.div>

          {/* CHAPTER CHIPS */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-2"
          >
            {CHAPTERS.map((s) => (
              <span
                key={s}
                className="px-3 py-1 text-sm bg-white/10 border border-white/20 rounded-full backdrop-blur-md hover:bg-white/20 transition-all"
              >
                {s}
              </span>
            ))}
          </motion.div>
        </div>

        {/* ---------- DESKTOP VERSION ---------- */}
        <div className="hidden lg:block">
          <p className="uppercase tracking-[0.25em] text-[12px] text-white/85">
            Spread over 25 states
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mt-3 font-semibold">
            We have lots of Chapters
          </h2>

          <div className="grid lg:grid-cols-[1fr_520px] gap-10 mt-10 items-center">
            {/* LEFT: List */}
            <motion.ul
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-2 text-white/90 text-base"
            >
              {CHAPTERS.map((s) => (
                <li key={s} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
                  {s}
                </li>
              ))}
            </motion.ul>

            {/* RIGHT: Map Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-72 sm:h-96"
            >
              <Image
                src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/arizon-maps-1536x830.png"
                alt="SOBA America Chapters Map"
                fill
                className="object-contain opacity-95 drop-shadow-[0_8px_25px_rgba(0,0,0,0.25)]"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
