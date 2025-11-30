"use client";

import { cn } from "@/lib/utils";
import {
  FileText,
  LayoutDashboard,
  Menu,
  Package,
  ShieldCheck,
  ShoppingCart,
  Tags,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type LinkItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

type Section = {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  links: LinkItem[];
};

const SECTIONS: Section[] = [
  {
    label: "MAIN",
    links: [
      {
        label: "Dashboard",
        href: "/admin",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "USER MANAGEMENT",
    icon: Users,
    links: [
      {
        label: "Users",
        href: "/admin/users",
        icon: Users,
      },
      {
        label: "Roles & Permissions",
        href: "/admin/roles",
        icon: ShieldCheck,
      },
    ],
  },
  {
    label: "PRODUCTS",
    icon: Package,
    links: [
      {
        label: "All Products",
        href: "/admin/products",
        icon: Package,
      },
      {
        label: "Categories",
        href: "/admin/categories",
        icon: Tags,
      },
    ],
  },
  {
    label: "SALES",
    icon: ShoppingCart,
    links: [
      {
        label: "Orders",
        href: "/admin/orders",
        icon: ShoppingCart,
      },
      {
        label: "Invoices",
        href: "/admin/invoices",
        icon: FileText,
      },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex w-[260px] min-h-screen flex-col border-r bg-white">
      {/* Top brand / menu button */}
      <div className="flex h-16 items-center gap-2 px-5">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary/10">
          <Menu className="h-5 w-5 text-primary" />
        </div>
        <span className="font-semibold">Inventory</span>
      </div>

      <nav className="p-3 space-y-4">
        {SECTIONS.map((section) => (
          <div key={section.label} className="space-y-1">
            <div className="px-3 text-xs font-semibold uppercase tracking-wider text-neutral-500 flex items-center gap-2">
              {section.icon && <section.icon className="h-4 w-4" />}
              <span>{section.label}</span>
            </div>
            <div className="space-y-1">
              {section.links.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors",
                      active
                        ? "bg-blue-50 text-blue-600 font-medium"
                        : "text-neutral-800 hover:bg-neutral-100"
                    )}
                  >
                    <link.icon className="h-4 w-4" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
