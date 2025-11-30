'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

type NavItem = { href: string; label: string };
type SocialItem = { href: string; label: string; path: string; external?: boolean };

const QUICK_LINKS: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/about-soba-america', label: 'About SOBA America' },
  { href: '/chapters', label: 'Chapters' },
  { href: '/our-alma-mater', label: 'Our Alma Mater' },
  { href: '/giving-back', label: 'Giving Back' },
  { href: '/membership', label: 'Membership' },
  { href: '/contact', label: 'Contact' },
];

const DETAIL_LINKS: NavItem[] = [
  { href: '/benefits', label: 'Connect & Member Benefits' },
  { href: '/events', label: 'Events & Convention' },
  { href: '/news', label: 'News & Updates' },
  { href: '/media', label: 'Media Gallery' },
  { href: '/financials', label: 'Financials & By–Laws' },
  { href: '/legal', label: 'Legal & Site Info' },
];

const SOCIAL_LINKS: SocialItem[] = [
  {
    href: 'https://www.facebook.com/',
    label: 'Facebook',
    external: true,
    path: 'M22.675 0h-21.35C.595 0 0 .593 0 1.326v21.348C0 23.406.595 24 1.325 24h11.49v-9.294H9.691V11.01h3.124V8.414c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.794.143v3.24h-1.918c-1.504 0-1.796.715-1.796 1.764v2.314h3.59l-.468 3.696h-3.122V24h6.116C23.406 24 24 23.406 24 22.674V1.326C24 .593 23.406 0 22.675 0z',
  },
  {
    href: 'https://x.com/',
    label: 'Twitter/X',
    external: true,
    path: 'M18.244 2H21.5l-7.5 8.574L23.5 22h-6.844l-5.36-6.324L5 22H1.744l8.184-9.357L1 2h6.844l4.882 5.76L18.244 2zm-1.2 18h2.1L7.1 4h-2.1l12.044 16z',
  },
  {
    href: 'https://www.linkedin.com/',
    label: 'LinkedIn',
    external: true,
    path: 'M4.984 3.5C4.984 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.484 1.12 2.484 2.5zM.5 8h4V24h-4V8zM8 8h3.84v2.186h.055C12.73 8.84 14.47 8 16.77 8 21.5 8 24 10.92 24 16.023V24h-4v-7.092c0-3.016-1.08-4.732-3.777-4.732-2.06 0-3.285 1.387-3.824 2.725-.196.48-.245 1.15-.245 1.822V24H8V8z',
  },
  {
    href: 'https://www.youtube.com/',
    label: 'YouTube',
    external: true,
    path: 'M23.498 6.186a3.003 3.003 0 0 0-2.116-2.124C19.6 3.5 12 3.5 12 3.5s-7.6 0-9.382.562A3.003 3.003 0 0 0 .502 6.186 31.86 31.86 0 0 0 0 12c0 1.935.164 3.872.502 5.814.272 1.013 1.07 1.81 2.116 2.124C4.4 20.5 12 20.5 12 20.5s7.6 0 9.382-.562a3.003 3.003 0 0 0 2.116-2.124C23.836 15.872 24 13.935 24 12c0-1.935-.164-3.872-.502-5.814zM9.75 15.568V8.432L15.818 12 9.75 15.568z',
  },
  {
    href: 'https://www.instagram.com/',
    label: 'Instagram',
    external: true,
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 ...',
  },
];

function SocialIcon({ item }: { item: SocialItem }) {
  const common =
    'rounded-full p-2 ring-1 ring-black/10 dark:ring-white/10 hover:ring-black/20 dark:hover:ring-white/20 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all';
  const Icon = (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={item.path} />
    </svg>
  );
  if (item.external) {
    return (
      <a
        href={item.href}
        aria-label={item.label}
        target="_blank"
        rel="noopener noreferrer"
        className={common}
      >
        {Icon}
      </a>
    );
  }
  return (
    <Link href={item.href as any} aria-label={item.label} className={common}>
      {Icon}
    </Link>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const year = useMemo(() => new Date().getFullYear(), []);
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : (pathname?.startsWith(href) ?? false);

  return (
    <footer
      className="
        relative overflow-hidden
        bg-[#0e1250]/95 text-slate-200
        dark:bg-[#070b14]
        border-t border-white/10 dark:border-white/5
      "
    >
      {/* Decorative gradient ring */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(184,30,36,0.12),transparent_60%)]" />

      {/* ======= DESKTOP / TABLET ======= */}
      <div className="mx-auto hidden max-w-7xl grid-cols-12 gap-8 px-6 py-16 md:grid">
        {/* Brand / Mission */}
        <div className="col-span-12 lg:col-span-4">
          <div className="relative h-16 w-28">
            <Image
              src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/SOBA_America_Logo-removebg-preview.png"
              alt="SOBA America"
              fill
              className="object-contain"
              sizes="112px"
              priority
            />
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
            Empowering tomorrow’s leaders through unity and purpose. We support
            impactful projects for St. Joseph’s College Sasse and the wider community,
            fostering mentorship, brotherhood, and lifelong networks.
          </p>

          {/* Social */}
          <div className="mt-6 flex gap-3">
            {SOCIAL_LINKS.map((item) => (
              <SocialIcon key={item.label} item={item} />
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="col-span-6 lg:col-span-4">
          <h4 className="text-sm font-semibold text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2">
            {QUICK_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href as any}
                  className={`
                    inline-flex items-center gap-2 rounded-md px-1 py-1 text-sm
                    text-slate-300 hover:text-white hover:underline underline-offset-4
                    ${isActive(href) ? 'text-white' : ''}
                  `}
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#b81e24]/70" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Explore More */}
        <div className="col-span-6 lg:col-span-4">
          <h4 className="text-sm font-semibold text-white">Explore More</h4>
          <ul className="mt-4 space-y-2">
            {DETAIL_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href as any}
                  className={`
                    inline-flex items-center gap-2 rounded-md px-1 py-1 text-sm
                    text-slate-300 hover:text-white hover:underline underline-offset-4
                    ${isActive(href) ? 'text-white' : ''}
                  `}
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#0ea5e9]/70" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-auto max-w-7xl px-6">
        <div className="h-px w-full bg-white/10 dark:bg-white/5" />
      </div>

      {/* Bottom bar (desktop) */}
      <div className="mx-auto hidden max-w-7xl items-center justify-between gap-4 px-6 py-4 text-sm text-slate-400 md:flex">
        <p>© {year} sobamerica.org — All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-2">
          {['Privacy', 'Terms', 'Cookies'].map((t) => (
            <Link
              key={t}
              href={`/${t.toLowerCase()}` as any}
              className="rounded-full border border-white/10 px-3 py-1 hover:bg-white/10 hover:text-white transition"
            >
              {t}
            </Link>
          ))}
        </div>
      </div>

      {/* ======= MOBILE ======= */}
      <div className="md:hidden px-5 py-10 text-center">
        <div className="relative mx-auto h-16 w-24">
          <Image
            src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/SOBA_America_Logo-removebg-preview.png"
            alt="SOBA America"
            fill
            className="object-contain"
            sizes="96px"
            priority
          />
        </div>

        <p className="mt-4 text-[15px] leading-relaxed text-slate-200">
          Empowering tomorrow’s leaders through unity and purpose.
        </p>

        {/* Mobile chips – scrollable row */}
        <div className="mt-6 -mx-5 overflow-x-auto pb-2">
          <div className="flex min-w-max items-center gap-2 px-5">
            {QUICK_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href as any}
                className={`
                  whitespace-nowrap rounded-full border px-3 py-1.5 text-sm
                  border-white/15 bg-white/5 text-slate-200
                  hover:bg-white/10 hover:text-white transition
                  ${isActive(href) ? 'bg-white/15 text-white' : ''}
                `}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Social icons */}
        <div className="mt-7 flex justify-center gap-4">
          {SOCIAL_LINKS.map((item) => (
            <SocialIcon key={item.label} item={item} />
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-400">
          © {year} sobamerica.org — All rights reserved.
        </p>
      </div>
    </footer>
  );
}
