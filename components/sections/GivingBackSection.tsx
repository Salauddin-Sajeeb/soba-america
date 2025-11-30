'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const BRAND = {
  primary: '#0d1a63', // SOBA blue
  secondary: '#b81e24', // SOBA red
};

export default function GivingBackSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 transition-colors duration-500">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] items-stretch">
        {/* ---------- LEFT: PHOTO ---------- */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-xl overflow-hidden min-h-[340px] sm:min-h-[420px] md:min-h-[520px] shadow-lg"
        >
          <Image
            src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/IMG_0304-350x350_c.jpg"
            alt="SJC Sasse campus"
            fill
            className="object-cover"
            priority={false}
          />
          {/* dark gradient overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent dark:from-black/70" />
        </motion.div>

        {/* ---------- RIGHT: DONATION CARD ---------- */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl p-8 md:p-10 flex flex-col justify-center text-white relative overflow-hidden shadow-xl"
          style={{
            background: `linear-gradient(135deg, ${BRAND.secondary}, #7d1518)`,
          }}
        >
          {/* Decorative gradient shine */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />

          <div className="relative z-10">
            <p className="uppercase tracking-[0.25em] text-[11px] text-white/80">
              One of the Major Goals
            </p>

            <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold leading-snug mt-2">
              SOBA America is giving back <br className="hidden sm:block" />
              to our alma mater.
            </h3>

            <p className="mt-5 text-white/90 leading-relaxed text-sm sm:text-base">
              Donations help fund infrastructure, scholarships, and programs that advance education
              and community development. Your support is tax-deductible and changes lives.
            </p>

            {/* ---------- PROGRESS BAR ---------- */}
            <div className="mt-8">
              <div className="h-2 bg-white/25 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '37%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="h-2 bg-white rounded-full"
                />
              </div>
              <p className="text-xs mt-2 opacity-80">Donation Progress — 37%</p>
            </div>

            {/* ---------- BUTTON ---------- */}
            <Link
              href="/giving-back"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-white text-[#A32626] px-6 py-3 text-sm font-semibold shadow-md hover:bg-neutral-100 dark:hover:bg-neutral-200 transition-all duration-300 w-max"
            >
              Donate Now →
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
