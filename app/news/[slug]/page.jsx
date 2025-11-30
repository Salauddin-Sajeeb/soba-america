"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function NewsArticle({ params }) {
  const { slug } = params;

  const article = {
    title:
      slug === "soba-leadership-awards"
        ? "SOBA America Recognized for Outstanding Leadership"
        : "Soban Professor Earns Prestigious Fellowship",
    date: "October 28, 2025",
    readTime: "4 min read",
    author: "SOBA Editorial Team",
    image:
      "https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/IMG_0304-350x350_c.jpg",
    content: `
<p>The <strong>SOBA America Awards</strong> annually recognize exemplary contributions 
to the community through mentorship, education, and leadership. Honorees are nominated by peers, 
with testimonials highlighting their impact and commitment.</p>

<p>Awards were presented at the <strong>Alumni Leadership Conference</strong> on Oct. 22 in Atlanta, GA.</p>

<h3>Outstanding Alumni Community Award</h3>
<p>The SOBA Club of Georgia was recognized for fostering connections among students, alumni, and professionals.</p>

<p>Dedicated to service and education, the club strengthens lifelong bonds and supports the next generation of Sobans.</p>

<h3>About the Awards</h3>
<p>Each year, the awards spotlight the extraordinary individuals and chapters who exemplify the motto:
<span style="color:#b81e24;font-weight:bold;"> Few • Proud • Different.</span></p>
    `,
  };

  return (
    <article className="bg-[#faf9f7] dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100">
      {/* ---------- HERO IMAGE SECTION ---------- */}
      <div className="relative w-full h-[450px] sm:h-[520px] overflow-hidden">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col justify-center text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight max-w-4xl mx-auto"
          >
            {article.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-5 text-sm text-neutral-200"
          >
            <span>{article.date}</span> • <span>{article.readTime}</span> •{" "}
            <span className="italic">{article.author}</span>
          </motion.div>
        </div>
      </div>

      {/* ---------- CONTENT AREA ---------- */}
      <div className="relative">
        {/* Sticky side indicator (optional) */}
        <div className="hidden lg:block absolute left-10 top-40">
          <div className="flex flex-col gap-4 text-[#b81e24]/80 text-sm">
            <a href="#!" className="hover:text-[#9d1820] transition">
              Facebook
            </a>
            <a href="#!" className="hover:text-[#9d1820] transition">
              Twitter
            </a>
            <a href="#!" className="hover:text-[#9d1820] transition">
              LinkedIn
            </a>
          </div>
        </div>

        {/* Main prose */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto py-16 px-6 md:px-0 prose prose-lg prose-neutral dark:prose-invert"
        >
          <div dangerouslySetInnerHTML={{ __html: article.content }} />

          <div className="mt-12 border-t border-neutral-200 dark:border-neutral-800 pt-6 text-sm text-neutral-600 dark:text-neutral-400">
            <p>
              © {new Date().getFullYear()} SOBA America. All rights reserved.
            </p>
          </div>
        </motion.div>
      </div>
    </article>
  );
}
