'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Link from 'next/link';

type FormState = {
  name: string;
  email: string;
  message: string;
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: replace this with your backend POST API (Django/DRF)
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section
      className="min-h-screen bg-[#faf9f7] dark:bg-neutral-950 pt-28 pb-20 px-6 contact-page"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_minmax(520px,1fr)] gap-12 items-start">
        {/* ---------- LEFT: Contact Info ---------- */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <h1 className="text-4xl font-serif font-bold text-[#002b6b] dark:text-white">
            Get in Touch
          </h1>

          <p className="mt-3 text-neutral-700 dark:text-neutral-300 text-lg leading-relaxed">
            Whether you’re a member, partner, or friend of SOBA America, we’d love to
            hear from you. Reach out with any questions, suggestions, or collaboration ideas.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="text-[#b81e24] mt-1" />
              <div>
                <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                  Mailing Address
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  SOBA America Headquarters<br />
                  123 Unity Blvd, Atlanta, GA 30303 USA
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-[#b81e24] mt-1" />
              <div>
                <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                  Email
                </h3>
                <Link
                  href="mailto:info@sobaamerica.org"
                  className="text-[#b81e24] hover:underline"
                >
                  info@sobaamerica.org
                </Link>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-[#b81e24] mt-1" />
              <div>
                <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                  Phone
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  +1 (800) 204-SOBA (7622)
                </p>
              </div>
            </div>
          </div>

          {/* ---------- Social Icons ---------- */}
          <div className="pt-6 flex gap-4">
            <Link
              href="#"
              aria-label="Facebook"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-[#b81e24] text-white hover:bg-[#9d1820] transition"
            >
              f
            </Link>
            <Link
              href="#"
              aria-label="LinkedIn"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-[#b81e24] text-white hover:bg-[#9d1820] transition"
            >
              in
            </Link>
            <Link
              href="#"
              aria-label="Twitter / X"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-[#b81e24] text-white hover:bg-[#9d1820] transition"
            >
              X
            </Link>
          </div>
        </motion.div>

        {/* ---------- RIGHT: Contact Form ---------- */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white dark:bg-neutral-900 rounded-xl shadow-lg p-8"
        >
          <h2 className="text-2xl font-serif font-semibold text-[#002b6b] dark:text-white mb-6">
            Send Us a Message
          </h2>

          {submitted ? (
            <div className="p-6 text-center text-[#b81e24] font-semibold">
              ✅ Thank you! We’ve received your message.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border border-neutral-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-[#b81e24]"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border border-neutral-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-[#b81e24]"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border border-neutral-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-[#b81e24]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#b81e24] hover:bg-[#9d1820] text-white font-semibold px-6 py-3 rounded-md shadow-md transition"
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </div>

      {/* ---------- MAP SECTION ---------- */}
      <div className="max-w-7xl mx-auto mt-16">
        <div className="relative w-full h-[360px] rounded-xl overflow-hidden shadow-lg">
          <iframe
            title="SOBA America HQ Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3313.692659249977!2d-84.389!3d33.749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAtlanta%20GA!5e0!3m2!1sen!2sus!4v1700000000000"
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen={true}
          />
        </div>
      </div>

      {/* ---------- Clean-up CSS ---------- */}
      <style jsx global>{`
        .contact-page li,
        .contact-page ul,
        .contact-page ol {
          list-style: none !important;
          padding-left: 0 !important;
          margin-left: 0 !important;
        }
        .contact-page li::marker {
          content: '' !important;
        }
      `}</style>
    </section>
  );
}
