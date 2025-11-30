'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const BRAND_RED = '#B81E24';
const BRAND_BLUE = '#002B6B';
const MUTED = 'rgba(255,255,255,0.65)';

type Item = {
  href: string;
  label: string;
  icon: (active: boolean) => JSX.Element;
};

const NAV_ITEMS: Item[] = [
  {
    href: '/',
    label: 'Home',
    icon: (a) => (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke={a ? '#fff' : MUTED}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 10L12 3l9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10z" />
      </svg>
    ),
  },
  {
    href: '/chapters',
    label: 'Chapters',
    icon: (a) => (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke={a ? '#fff' : MUTED}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 7h20M2 12h20M2 17h20" />
      </svg>
    ),
  },
  {
    href: '/events',
    label: 'Tickets',
    icon: (a) => (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke={a ? '#fff' : MUTED}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 9l10 4 10-4v10H2z" />
        <path d="M12 13V3l10 4v2" />
      </svg>
    ),
  },
  {
    href: '/shop',
    label: 'Shop',
    icon: (a) => (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke={a ? '#fff' : MUTED}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    href: '/login',
    label: 'Login',
    icon: (a) => (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke={a ? '#fff' : MUTED}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
        <polyline points="10 17 15 12 10 7" />
        <line x1="15" y1="12" x2="3" y2="12" />
      </svg>
    ),
  },
];

export default function BottomNav() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/');

  return (
    <motion.nav
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="
        fixed inset-x-0 bottom-4 z-[999] mx-auto flex justify-around items-center
        w-[94%] max-w-md rounded-3xl py-3 px-3 md:hidden
        shadow-[0_8px_25px_rgba(0,0,0,0.25)]
        bg-gradient-to-r from-[#002B6B] via-[#21468B] to-[#B81E24]
      "
    >
      {NAV_ITEMS.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href as any}
            className="flex flex-col items-center justify-center relative"
          >
            <motion.div
              whileTap={{ scale: 0.9 }}
              animate={{
                y: active ? -5 : 0,
                scale: active ? 1.1 : 1,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="relative flex flex-col items-center"
            >
              {item.icon(active)}
              <motion.span
                className="text-[10px] mt-1 font-medium"
                style={{
                  color: active ? '#fff' : 'rgba(255,255,255,0.75)',
                }}
                animate={{
                  opacity: active ? 1 : 0.9,
                  y: active ? 0 : 2,
                }}
                transition={{ duration: 0.25 }}
              >
                {item.label}
              </motion.span>
            </motion.div>

            {active && (
              <motion.div
                layoutId="dot"
                className="absolute -bottom-1 w-2 h-2 rounded-full bg-white shadow-sm"
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 25,
                }}
              />
            )}
          </Link>
        );
      })}
    </motion.nav>
  );
}
