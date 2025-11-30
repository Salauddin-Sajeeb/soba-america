"use client";

import BoardOfDirectors from "@/app/(site)/about/BoardOfDirectors";
import { motion } from "framer-motion";
import {
  BookOpen,
  Handshake,
  HeartHandshake,
  Target,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function AboutPage() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <main className="min-h-screen bg-[#faf9f7] dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 pt-28">
      {isMobile ? <MobileAbout /> : <DesktopAbout />}
    </main>
  );
}

/* --------------------------------------------------
 🖥️ DESKTOP VERSION
-------------------------------------------------- */
function DesktopAbout() {
  return (
    <div className="max-w-7xl mx-auto px-6 pb-24 space-y-24">
      {/* HERO */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-4xl mx-auto"
      >
        <h1 className="text-5xl font-serif font-bold text-[#002b6b] mb-4">
          About SOBA America
        </h1>
        <p className="text-xl text-neutral-700 dark:text-neutral-300">
          Know Us Better
        </p>
        <p className="mt-6 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
          SOBA America, short for the{" "}
          <strong>Sierra Leone Old Boys Association America</strong>, is a
          vibrant and committed organization uniting alumni of{" "}
          <strong>Saint Joseph’s College Sasse</strong>, Cameroon. We are a
          network of former students who share a deep sense of gratitude,
          loyalty, and commitment to giving back to the institution that shaped
          our formative years.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
          We are dedicated to sustaining the Sasse legacy by promoting
          educational excellence, mentorship, professional development, and
          community service among our members and current students alike.
        </p>
      </motion.section>

      {/* HISTORY */}
      <motion.section
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid md:grid-cols-2 gap-12 items-center"
      >
        <div>
          <h2 className="text-3xl font-serif font-bold text-[#002b6b] mb-4">
            Brief History
          </h2>
          <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
            The Sasse Alumni Association traces its origins to{" "}
            <strong>Saint Joseph’s College Sasse</strong>, one of the oldest and
            most respected secondary schools in Cameroon, established in 1939 by
            the Mill Hill Missionaries. Over the decades, the school has
            produced outstanding leaders, professionals, and innovators who
            continue to make meaningful contributions in Cameroon, Africa, and
            across the world.
          </p>
          <p className="mt-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
            SOBA America was founded as part of this global network to unite
            Sasse Old Boys residing in North America. The association provides a
            platform for fellowship, service, and support — helping members
            connect, collaborate, and contribute to the continued growth of
            their alma mater.
          </p>
        </div>
        <div className="relative h-[350px] rounded-lg overflow-hidden shadow-lg">
          <Image
            src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/Sasse_College_History.jpg"
            alt="Sasse College History"
            fill
            className="object-cover"
          />
        </div>
      </motion.section>

      {/* VISION */}
      <motion.section
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid md:grid-cols-2 gap-12 items-center"
      >
        <div className="relative h-[350px] rounded-lg overflow-hidden shadow-lg order-2 md:order-1">
          <Image
            src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/vision-mission.jpg"
            alt="Our Vision"
            fill
            className="object-cover"
          />
        </div>
        <div className="order-1 md:order-2">
          <h2 className="text-3xl font-serif font-bold text-[#002b6b] mb-4">
            Our Vision
          </h2>
          <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
            Our vision is to initiate and execute impactful projects that
            directly benefit the students and community of Saint Joseph’s
            College Sasse. We believe that true progress comes from unity —
            bringing together Sasse alumni across North America to inspire,
            guide, and empower the next generation.
          </p>
          <p className="mt-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
            Our platform is built on brotherhood and mentorship. Through it, we
            create professional connections, share opportunities, and nurture
            the Soban spirit of excellence, discipline, and service.
          </p>
        </div>
      </motion.section>

      {/* MISSION */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-3xl font-serif font-bold text-[#002b6b] mb-6 text-center">
          Our Mission
        </h2>
        <ul className="space-y-3 text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <li>
            <strong>Support Our Alma Mater:</strong> Explore innovative ways to
            aid our beloved college and contribute to its advancement.
          </li>
          <li>
            <strong>Preserve the Sasse Spirit:</strong> Maintain a strong sense
            of attachment and pride in the Sasse identity.
          </li>
          <li>
            <strong>Promote Unity Among Members:</strong> Strengthen the bond of
            brotherhood among all SOBANS.
          </li>
          <li>
            <strong>Encourage Global Engagement:</strong> Build communication
            channels with SOBANS worldwide.
          </li>
          <li>
            <strong>Empower Through Service:</strong> Contribute actively to the
            educational and social development of Sasse and its community.
          </li>
        </ul>
      </motion.section>

      {/* CORE VALUES */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-serif font-bold text-[#002b6b] mb-6 text-center">
          Our Core Principles
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: BookOpen,
              title: "Excellence",
              text: "Upholding the highest standards in education, leadership, and service.",
            },
            {
              icon: Handshake,
              title: "Integrity",
              text: "Maintaining honesty and transparency in all our dealings.",
            },
            {
              icon: Users,
              title: "Brotherhood",
              text: "Supporting each other through mentorship and unity.",
            },
            {
              icon: Target,
              title: "Discipline",
              text: "Demonstrating respect, responsibility, and accountability.",
            },
            {
              icon: HeartHandshake,
              title: "Service",
              text: "Giving back selflessly to our community and alma mater.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="bg-white dark:bg-neutral-900 p-6 rounded-lg shadow hover:shadow-md transition"
            >
              <Icon className="text-[#b81e24] w-8 h-8 mb-3" />
              <h3 className="text-lg font-semibold mb-2">{title}</h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                {text}
              </p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* WHO WE ARE */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto text-center"
      >
        <h2 className="text-3xl font-serif font-bold text-[#002b6b] mb-6">
          Who We Are
        </h2>
        <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
          SOBA America is a 501(c) non-profit organization uniting alumni of
          Saint Joseph’s College Sasse living in the U.S. and Canada. Our
          members — from diverse professions — share one commitment: service and
          excellence.
        </p>
        <ul className="mt-6 text-left max-w-2xl mx-auto list-disc list-inside text-neutral-700 dark:text-neutral-300 leading-relaxed space-y-2">
          <li>Educational sponsorships & scholarships for current students</li>
          <li>Fundraising for infrastructure development at Sasse</li>
          <li>
            Mentorship programs for young Sobans entering professional life
          </li>
          <li>Community service initiatives across North America</li>
        </ul>
      </motion.section>

      {/* BOARD OF DIRECTORS */}
      <BoardOfDirectors />

      {/* CTA */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center bg-[#002b6b] text-white py-16 rounded-lg shadow-lg"
      >
        <h2 className="text-3xl font-serif font-bold mb-4">Join Us</h2>
        <p className="max-w-2xl mx-auto text-lg mb-8 text-white/90">
          Are you a Soban living in North America? Join SOBA America and be part
          of a movement that’s shaping the next generation of leaders.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-[#b81e24] hover:bg-[#9d1820] px-8 py-3 font-semibold rounded-md text-white transition"
        >
          Contact Us
        </Link>
      </motion.section>
    </div>
  );
}

/* --------------------------------------------------
MOBILE VERSION (distinct layout)
-------------------------------------------------- */
function MobileAbout() {
  return (
    <div className="px-5 pb-16 space-y-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-3xl font-serif font-bold text-[#002b6b]">
          About SOBA America
        </h1>
        <p className="text-[#b81e24] mt-2 font-medium uppercase text-sm tracking-wide">
          Know Us Better
        </p>
      </motion.div>

      {[
        {
          title: "Who We Are",
          text: "SOBA America unites alumni of Saint Joseph’s College Sasse — a brotherhood of gratitude and purpose. We promote mentorship, education, and service to sustain the Sasse legacy.",
        },
        {
          title: "Our History",
          text: "Established in 1939, Sasse is one of Cameroon’s oldest and most respected institutions. SOBA America connects alumni across North America to continue that tradition.",
        },
        {
          title: "Our Vision",
          text: "To initiate projects that uplift students and communities while promoting unity among Sobans across the world.",
        },
        {
          title: "Our Mission",
          text: "Support our alma mater, preserve the Sasse spirit, strengthen brotherhood, engage globally, and empower through service.",
        },
        {
          title: "Core Values",
          text: "Excellence, Integrity, Brotherhood, Discipline, and Service — these define who we are and how we lead.",
        },
      ].map(({ title, text }) => (
        <div
          key={title}
          className="bg-white dark:bg-neutral-900 p-5 rounded-lg shadow"
        >
          <h3 className="text-lg font-semibold text-[#002b6b] mb-2">{title}</h3>
          <p className="text-[15px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
            {text}
          </p>
        </div>
      ))}

      <div className="text-center bg-[#b81e24] text-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-serif font-bold mb-2">
          Join SOBA America
        </h2>
        <p className="text-sm leading-relaxed text-white/90 mb-4">
          Be part of the brotherhood. Connect, grow, and make a lasting impact.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-white text-[#b81e24] px-6 py-2 rounded-md font-semibold shadow-sm hover:bg-neutral-100 transition"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
