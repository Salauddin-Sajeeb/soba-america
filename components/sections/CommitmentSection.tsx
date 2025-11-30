'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';

const BRAND = {
  primary: '#0d1a63', // SOBA Royal Blue
  accent: '#b81e24',  // SOBA Red
};

export default function CommitmentSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 transition-colors duration-300">
      <div className="grid lg:grid-cols-[1fr_1fr] gap-10 items-center">
        {/* ---------- LEFT: IMAGES ---------- */}
        <div className="grid grid-cols-2 gap-6">
          <div className="relative">
            <Image
              src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/asian-college-student-on-campus.png"
              alt="Students"
              width={600}
              height={400}
              className="w-full h-[240px] sm:h-[300px] md:h-[380px] object-cover rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-sm dark:shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:scale-[1.03] transform transition duration-700 ease-out"
            />
          </div>
          <div className="relative">
            <Image
              src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/us-capitol-building.png"
              alt="Campus"
              width={600}
              height={400}
              className="w-full h-[240px] sm:h-[300px] md:h-[380px] object-cover rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-sm dark:shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:scale-[1.03] transform transition duration-700 ease-out"
            />
          </div>
        </div>

        {/* ---------- RIGHT: CONTENT ---------- */}
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/90 dark:bg-[#0b0b0b]/90 backdrop-blur-sm p-6 md:p-8 shadow-sm transition-colors duration-500">
          <p
            className="uppercase tracking-[0.25em] text-xs font-medium"
            style={{ color: BRAND.accent }}
          >
            SOBA AMERICA
          </p>

          <h3 className="font-serif text-2xl md:text-3xl mt-3 font-semibold text-neutral-900 dark:text-white leading-snug">
            Committed to Sasse College, Our Communities, and the Future
          </h3>

          <p className="mt-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
            Near the Buea Mountain, and high above the sea, stands Saint Joseph’s College Sasse (SJC Sasse),
            the powerhouse of education and excellence established in 1939. It remains one of Africa’s best.
          </p>

          <div className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-3">
            {[
              'Support Sasse’s development',
              'Uphold the school’s legacy',
              'Promote Soban unity',
              'Assist SOBANS in the U.S. & Canada',
              'Connect with global SOBANS',
              'Impact local communities',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2">
                <Check className="h-4 w-4 flex-shrink-0" style={{ color: BRAND.primary }} />
                <span className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/giving-back"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold text-white shadow-md hover:shadow-lg transition-all duration-300"
            style={{
              background: `linear-gradient(90deg, ${BRAND.primary}, ${BRAND.accent})`,
            }}
          >
            READ MORE →
          </Link>
        </div>
      </div>
    </section>
  );
}
