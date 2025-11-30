export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  {
    href: "/programs",
    label: "Programs",
    children: [
      { href: "/programs/mentorship", label: "Mentorship" },
      { href: "/programs/scholarships", label: "Scholarships" },
    ],
  },
  { href: "/events", label: "Events" },
  { href: "/news", label: "News" },
  { href: "/alumni", label: "Alumni" },
  { href: "/donate", label: "Donate" },
  { href: "/contact", label: "Contact" },
];
