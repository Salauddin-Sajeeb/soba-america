'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative isolate h-[70vh] flex flex-col justify-center items-center text-center bg-black text-white">
      {/* ---------- Background Video Layer ---------- */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <iframe
          className="absolute top-0 left-0 w-full h-full"
          src="https://www.youtube.com/embed/t51hOCs-Vog?autoplay=1&mute=1&loop=1&playlist=t51hOCs-Vog&controls=0&modestbranding=1&rel=0&playsinline=1"
          title="SOBA America Video Background"
          allow="autoplay; fullscreen"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* ---------- Foreground Content ---------- */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-20 sm:pt-28 pb-36 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight"
        >
          Welcome <span className="text-[#b81e24]">Sobans & Friends</span>
        </motion.h1>

        {/* Proud Line — Large and Emphasized */}
        {/* <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mt-4 text-2xl sm:text-3xl font-bold text-[#2563eb] uppercase tracking-widest"
        >
          Few • Proud • Different
        </motion.p> */}
      </div>

      <div>
        {/* ---------- CTA Buttons ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-14 flex flex-wrap justify-center gap-5" // increased from mt-10 to mt-14 and gap-4 to gap-5
        >
          <Link
            href="/giving-back"
            className="inline-flex items-center justify-center rounded-md bg-[#2563eb] px-8 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#1e4fd6] transition-all"
          >
            Donate
          </Link>
          <Link
            href="/programs"
            className="inline-flex items-center justify-center rounded-md border border-white/30 px-8 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-all"
          >
            Explore Programs
          </Link>
        </motion.div>
      </div>

      {/* ---------- FLOATING RESOURCE BAR ---------- */}
      <div
        className="
          absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2
          bg-white text-[#333] shadow-xl rounded-md px-8 py-3
          w-[92%] md:w-auto text-xs sm:text-sm flex flex-wrap justify-center gap-4
          font-medium border border-neutral-200 z-50
        "
      >
        <span className="italic text-neutral-500">Resources for:</span>
        {['Students', 'Faculty', 'Staff', 'Parents', 'Alumni & Friends'].map(
          (item) => (
            <Link
              key={item}
              href="/"
              className="hover:text-[#b81e24] transition-colors"
            >
              {item}
            </Link>
          )
        )}
      </div>
    </section>
  );
}
