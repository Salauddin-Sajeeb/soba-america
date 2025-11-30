"use client";

import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    id: 1,
    title: "SOBA America Recognized for Leadership",
    excerpt:
      "From national conventions to local chapters, Sobans have been honored for outstanding service and community building at the annual SOBA Leadership Awards.",
    image:
      "https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/IMG_0304-350x350_c.jpg",
    button: "Meet the Honorees",
    slug: "soba-leadership-awards",
  },
  {
    id: 2,
    title: "Soban Professor Earns Prestigious Fellowship",
    excerpt:
      "Dr. John Neba has been named a 2025 SOBA Genius Grant recipient for groundbreaking research in youth education, mentorship, and leadership empowerment.",
    image:
      "https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/IMG_0304-350x350_c.jpg",
    button: "Read About Dr. Neba",
    slug: "professor-neba-fellowship",
  },
];

export default function NewsHighlights() {
  return (
    <section className="bg-[#f9f8f6] dark:bg-neutral-950 py-20">
      <div className="max-w-7xl mx-auto px-6 space-y-20">
        {articles.map((a, i) => (
          <div
            key={a.id}
            className={`grid md:grid-cols-2 items-center gap-10 md:gap-16 ${
              i % 2 !== 0 ? "md:[&>div:first-child]:order-2" : ""
            }`}
          >
            {/* Text Section */}
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#111] dark:text-white leading-snug">
                {a.title}
              </h2>
              <p className="mt-5 text-neutral-700 dark:text-neutral-300 text-[17px] leading-relaxed">
                {a.excerpt}
              </p>
              <Link
                href={`/news/${a.slug}`}
                className="inline-block mt-7 bg-[#b81e24] hover:bg-[#9d1820] text-white px-6 py-2 rounded-md font-semibold text-sm transition"
              >
                {a.button}
              </Link>
            </div>

            {/* Image Section */}
            <div className="relative w-full h-[320px] md:h-[380px] rounded-lg overflow-hidden shadow-md">
              <Image
                src={a.image}
                alt={a.title}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
