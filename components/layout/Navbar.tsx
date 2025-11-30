"use client";

import { AnimatePresence, motion } from "framer-motion";
import { HandCoins, Menu, MoonStar, SunMedium, X } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, systemTheme } = useTheme();

  useEffect(() => setMounted(true), []);
  const currentTheme = theme === "system" ? systemTheme : theme;

  const links = [
    { href: "/about", label: "About Us" },
    { href: "/alumni-services", label: "Alumni Services" },
    { href: "/giving-back", label: "Giving Back" },
    { href: "/events", label: "Events" },
    { href: "/chapter", label: "Chapters" },
    { href: "/connect", label: "Connect" },
    { href: "/contact", label: "Contact Us" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 font-sans">
      {/* ---------- TOP RED BAR ---------- */}
      <div className="bg-[#b81e24] text-white text-sm">
        <div className="max-w-7xl mx-auto flex justify-end items-center px-6 h-9">
          <div className="flex gap-6">
            <Link
              href="/login"
              className="hover:bg-[#93161b] px-3 py-1 rounded-sm transition"
            >
              Member Login
            </Link>
            <Link
              href="/register"
              className="bg-[#8d0e12] px-3 py-1 rounded-sm hover:bg-[#700a0e] transition"
            >
              Register
            </Link>
          </div>
        </div>
      </div>

      {/* ---------- MAIN WHITE NAV ---------- */}
      <nav className="bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-16">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/SOBA_America_Logo-removebg-preview.png"
              alt="SOBA Logo"
              width={55}
              height={55}
              className="object-contain"
            />
            <div className="leading-tight">
              <p className="text-[12px] sm:text-[13px] font-semibold tracking-wider text-[#003366] dark:text-white">
                SOBA AMERICA
              </p>
              <p className="text-[17px] sm:text-[18px] font-bold text-[#002b6b] dark:text-neutral-100">
                SASSE Alumni Association
              </p>
            </div>
          </Link>

          {/* NAV LINKS */}
          <div className="hidden md:flex items-center gap-6">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-[15px] font-medium text-neutral-800 dark:text-neutral-200 hover:text-[#b81e24] transition"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* RIGHT ACTIONS */}
          <div className="hidden md:flex items-center gap-3">
            {/* Menu/Search Toggle Button */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="border border-neutral-400 dark:border-neutral-700 rounded-md p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
            >
              {/* Harvard-style menu/search hybrid icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h10m6 0h.01M4 18h16"
                />
              </svg>
            </button>

            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() =>
                  setTheme(currentTheme === "light" ? "dark" : "light")
                }
                aria-label="Toggle theme"
                className="rounded-full border border-neutral-300 dark:border-neutral-700 p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
              >
                {currentTheme === "light" ? (
                  <MoonStar size={16} />
                ) : (
                  <SunMedium size={16} />
                )}
              </button>
            )}

            {/* Give Now */}
            <Link
              href="/donate"
              className="flex items-center gap-1 rounded-sm bg-[#b81e24] hover:bg-[#9d1820] text-white font-semibold px-4 py-2 text-sm shadow-sm transition-all"
            >
              <HandCoins size={14} />
              Give Now
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* MOBILE NAV LINKS */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "-100%", opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
            >
              {/* SIDE PANEL */}
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ duration: 0.3 }}
                className="absolute top-0 left-0 w-[85%] sm:w-[320px] h-full bg-white dark:bg-neutral-950 shadow-xl flex flex-col justify-between"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="overflow-y-auto pb-24">
                  {/* HEADER */}
                  <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-200 dark:border-neutral-800">
                    <Link href="/" className="flex items-center gap-3">
                      <Image
                        src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/SOBA_America_Logo-removebg-preview.png"
                        alt="SOBA Logo"
                        width={40}
                        height={40}
                        className="object-contain"
                      />
                      <p className="text-lg font-semibold text-[#003366] dark:text-white">
                        SOBA America
                      </p>
                    </Link>
                    <button
                      onClick={() => setMobileOpen(false)}
                      className="p-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
                    >
                      <X size={22} />
                    </button>
                  </div>

                  {/* USER SECTION */}
                  <div className="px-5 py-4 border-b border-neutral-200 dark:border-neutral-800">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="w-6 h-6 text-neutral-700 dark:text-neutral-300"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0zM4.5 20.25a8.25 8.25 0 0 1 15 0"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-neutral-900 dark:text-neutral-100">
                          Guest User
                        </p>
                        <Link
                          href="/login"
                          className="text-[#b81e24] text-sm font-medium hover:underline"
                        >
                          Log In / Register
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* NAV LINKS */}
                  <div className="px-5 py-5 space-y-3">
                    {links.map(({ href, label }) => (
                      <Link
                        key={href}
                        href={href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-[16px] font-medium text-neutral-800 dark:text-neutral-100 hover:text-[#b81e24] transition"
                      >
                        {label}
                      </Link>
                    ))}

                    {/* Donate Button */}
                    <Link
                      href="/donate"
                      className="block w-full mt-4 bg-[#b81e24] text-white text-center py-2 rounded-sm font-semibold hover:bg-[#9d1820] transition"
                    >
                      Give Now
                    </Link>
                  </div>
                </div>

                {/* FOOTER */}
                <div className="border-t border-neutral-200 dark:border-neutral-800 px-5 py-3 flex items-center justify-between">
                  <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    Switch to Dark Mode
                  </p>
                  {mounted && (
                    <button
                      onClick={() =>
                        setTheme(currentTheme === "light" ? "dark" : "light")
                      }
                      aria-label="Toggle theme"
                      className="rounded-full border border-neutral-300 dark:border-neutral-700 p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
                    >
                      {currentTheme === "light" ? (
                        <MoonStar size={16} />
                      ) : (
                        <SunMedium size={16} />
                      )}
                    </button>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ---------- SEARCH / MEGA MENU DROPDOWN ---------- */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="
                fixed left-0 top-[36px] md:top-[36px]
                w-full h-[60vh]
                bg-white dark:bg-neutral-950
                border-b border-neutral-200 dark:border-neutral-800
                shadow-[0_8px_20px_rgba(0,0,0,0.08)]
                z-[60]
                overflow-hidden
            "
          >
            <div className="max-w-6xl mx-auto px-6 py-8">
              {/* ---------- TOP BAR ---------- */}
              <div className="flex justify-between items-center mb-6">
                {/* Left: Logo + Text */}
                <Link href="/" className="flex items-center gap-3">
                  <Image
                    src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/SOBA_America_Logo-removebg-preview.png"
                    alt="SOBA Logo"
                    width={50}
                    height={50}
                    className="object-contain"
                  />
                  <div className="leading-tight">
                    <p className="text-[12px] sm:text-[13px] font-semibold tracking-wider text-[#003366] dark:text-white">
                      SOBA AMERICA
                    </p>
                    <p className="text-[17px] sm:text-[18px] font-bold text-[#002b6b] dark:text-neutral-100">
                      SASSE Alumni Association
                    </p>
                  </div>
                </Link>

                {/* Right: Close Button */}
                <button
                  onClick={() => setSearchOpen(false)}
                  className="border border-neutral-400 dark:border-neutral-700 p-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
                >
                  <X size={20} />
                </button>
              </div>

              {/* ---------- HEADER SECTION ---------- */}
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white">
                  Looking for a Classmate?
                </h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                  Login to explore the Alumni Directory, Events, and Programs.
                  New to SOBA?{" "}
                  <Link
                    href="/register"
                    className="text-[#b81e24] font-medium hover:underline"
                  >
                    Register today
                  </Link>{" "}
                  and claim your key!
                </p>

                {/* Search Field */}
                <div className="mt-4">
                  <input
                    type="text"
                    placeholder="Quick Search..."
                    className="w-full max-w-md border border-neutral-300 dark:border-neutral-700 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#b81e24] bg-white dark:bg-neutral-900"
                  />
                </div>
              </div>

              {/* ---------- MEGA MENU COLUMNS ---------- */}
              <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">
                <div>
                  <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                    Community
                  </h3>
                  <ul className="space-y-1 text-neutral-700 dark:text-neutral-400">
                    <li>My Profile</li>
                    <li>Message Board</li>
                    <li>Volunteer</li>
                    <li>Class Notes</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                    Giving
                  </h3>
                  <ul className="space-y-1 text-neutral-700 dark:text-neutral-400">
                    <li>Give Online</li>
                    <li>Gift Planning</li>
                    <li>Bequests</li>
                    <li>FAQ</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                    Programs & Events
                  </h3>
                  <ul className="space-y-1 text-neutral-700 dark:text-neutral-400">
                    <li>All Events</li>
                    <li>Featured Programs</li>
                    <li>Online Learning</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                    College
                  </h3>
                  <ul className="space-y-1 text-neutral-700 dark:text-neutral-400">
                    <li>Reunions</li>
                    <li>Volunteer Fundraising</li>
                    <li>Alumni Volunteers</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
