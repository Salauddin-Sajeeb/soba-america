'use client';

import { motion } from "framer-motion";

function TestimonialCard({ name, location, quote, initials }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="
        group rounded-xl border border-neutral-200 bg-white 
        p-6 shadow-sm hover:shadow-md hover:-translate-y-1
        transition-all duration-300
      "
    >
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div
          className="h-12 w-12 flex items-center justify-center rounded-full bg-[#b81e24]/10 text-[#b81e24] font-semibold text-lg"
        >
          {initials}
        </div>
        {/* Info */}
        <div>
          <p className="font-semibold text-neutral-800">{name}</p>
          <p className="text-xs text-neutral-500">{location}</p>
        </div>
      </div>

      {/* Quote */}
      <p className="mt-4 text-neutral-700 italic leading-relaxed">
        “{quote}”
      </p>

      {/* Stars */}
      <div className="mt-3 text-[#eab308] text-lg tracking-tight">★★★★★</div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Dr. Emmanuel N.",
      location: "Charlotte, NC",
      quote:
        "SOBA America connects generations through mentorship and shared purpose — a true brotherhood.",
      initials: "EN",
    },
    {
      name: "Mrs. Angela F.",
      location: "Houston, TX",
      quote:
        "Through SOBA, I’ve found lifelong friends and meaningful opportunities to give back.",
      initials: "AF",
    },
    {
      name: "Mr. Henry T.",
      location: "Atlanta, GA",
      quote:
        "The network has been invaluable both professionally and personally — the sense of unity is unmatched.",
      initials: "HT",
    },
  ];

  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 bg-gradient-to-b from-white via-[#fafafa] to-white">
      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#111]">
          What Our Members Say
        </h2>
        <p className="mt-3 text-neutral-600 max-w-2xl mx-auto">
          Stories from our vibrant alumni community who continue to make a
          difference worldwide.
        </p>
        <div className="mt-4 mx-auto h-[3px] w-20 bg-[#b81e24] rounded-full" />
      </div>

      {/* Testimonials Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <TestimonialCard key={i} {...t} />
        ))}
      </div>
    </section>
  );
}
