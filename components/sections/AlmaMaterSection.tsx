'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const BRAND = {
  primary: '#0d1a63', // SOBA blue
  secondary: '#b81e24', // SOBA red
  primaryGrad: 'linear-gradient(135deg, #0d1a63, #1c2ca3)',
};

function Fact({ title, desc }: { title: string; desc: string }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="flex items-start gap-3"
    >
      <div
        className="flex-shrink-0 rounded-full p-1.5"
        style={{ backgroundColor: BRAND.secondary }}
      >
        <Check className="h-3.5 w-3.5 text-white" />
      </div>
      <div>
        <h4 className="font-semibold text-neutral-900 dark:text-white text-base md:text-lg">
          {title}
        </h4>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">
          {desc}
        </p>
      </div>
    </motion.li>
  );
}

export default function AlmaMaterSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 transition-colors duration-500">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] items-start">
        {/* ---------- LEFT: Heading + Facts ---------- */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p
            className="uppercase tracking-[0.25em] text-xs font-semibold"
            style={{ color: BRAND.secondary }}
          >
            Our Alma Mater
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mt-3 font-bold text-neutral-900 dark:text-white leading-tight">
            Cameroon’s Premier Institution of Boys’ Education Since 1939
          </h2>

          <ul className="mt-8 space-y-6">
            <Fact
              title="Founded on February 1st, 1939"
              desc="Established by the Mill Hill Missionaries in Buea, Southwest Cameroon."
            />
            <Fact
              title="First English-speaking college in Cameroon"
              desc="Located at the foot of Mount Cameroon, a symbol of endurance and vision."
            />
            <Fact
              title="Catholic, all-boys boarding school"
              desc="Providing generations of young men with moral, academic, and leadership excellence."
            />
          </ul>
        </motion.div>

        {/* ---------- RIGHT: 2×2 Mosaic ---------- */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 grid-rows-2 gap-4"
        >
          {/* Top-left: Anthem card */}
          <div
            className="rounded-xl p-6 sm:p-8 text-white flex flex-col justify-center shadow-lg shadow-blue-900/20"
            style={{ background: BRAND.primaryGrad }}
          >
            <h4 className="font-serif text-xl sm:text-2xl font-semibold">
              Sasse Anthem
            </h4>
            <p className="mt-3 italic text-white/90 text-sm leading-relaxed">
              O Sasse by the Mountain! <br /> O Sasse by the Sea!
            </p>
          </div>

          {/* Top-right: Campus Image */}
          <div className="relative rounded-xl overflow-hidden">
            <Image
              src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/us-capitol-building.png"
              alt="Sasse College Campus"
              fill
              className="object-cover hover:scale-[1.05] transition-transform duration-700 ease-out"
            />
          </div>

          {/* Bottom-left: Students Image */}
          <div className="relative rounded-xl overflow-hidden">
            <Image
              src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/asian-college-student-on-campus.png"
              alt="Sasse Students"
              fill
              className="object-cover hover:scale-[1.05] transition-transform duration-700 ease-out"
            />
          </div>

          {/* Bottom-right: Song card */}
          <div
            className="rounded-xl p-6 sm:p-8 text-white shadow-lg shadow-red-900/20"
            style={{ backgroundColor: BRAND.secondary }}
          >
            <h4 className="font-serif text-xl sm:text-2xl font-semibold">
              Sasse College Song
            </h4>
            <p className="mt-3 text-white/95 text-sm sm:text-base leading-relaxed">
              With St. Joseph ever near to guide us, <br />
              We are safe whatever may betide us, <br />
              From the storms and tempests he will guide us, <br />
              In the hollow of his hand.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
