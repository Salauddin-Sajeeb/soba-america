"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  Filter,
  Heart,
  Search,
  ShoppingCart,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

// Example mock data — replace later with API or database
const products = [
  {
    id: 1,
    name: "SOBA Polo Shirt",
    price: 35,
    category: "Apparel",
    image: "",
  },
  {
    id: 2,
    name: "Sasse Legacy Hoodie",
    price: 55,
    category: "Apparel",
    image: "",
  },
  {
    id: 3,
    name: "SOBA America Cap",
    price: 20,
    category: "Accessories",
    image: "",
  },
  {
    id: 4,
    name: "Anniversary Mug",
    price: 15,
    category: "Souvenirs",
    image: "",
  },
  {
    id: 5,
    name: "Sasse Tote Bag",
    price: 25,
    category: "Accessories",
    image: "",
  },
  {
    id: 6,
    name: "Brotherhood Wristband",
    price: 10,
    category: "Souvenirs",
    image: "",
  },
];

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<number[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  const categories = ["All", "Apparel", "Accessories", "Souvenirs"];

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const filteredProducts = products.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggleCart = (id: number) => {
    setCart((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <main className="min-h-screen bg-[#faf9f7] dark:bg-neutral-950 pt-28 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* ---------- Header ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10"
        >
          <div>
            <h1 className="text-4xl font-serif font-bold text-[#002b6b]">
              SOBA America Shop
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400 mt-2">
              Wear the pride. Celebrate the legacy. Support the cause.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search
                className="absolute left-3 top-2.5 text-neutral-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#b81e24]"
              />
            </div>

            <button className="p-2 border border-neutral-300 dark:border-neutral-700 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition">
              <Filter size={18} />
            </button>

            <Link
              href="/cart"
              className="relative p-2 border border-neutral-300 dark:border-neutral-700 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
            >
              <ShoppingCart size={18} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#b81e24] text-white text-xs font-semibold rounded-full px-1.5">
                  {cart.length}
                </span>
              )}
            </Link>
          </div>
        </motion.div>

        {/* ---------- Categories ---------- */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                category === cat
                  ? "bg-[#b81e24] text-white"
                  : "bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ---------- Product Grid ---------- */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4 }}
                className="bg-white dark:bg-neutral-900 rounded-xl overflow-hidden shadow hover:shadow-lg transition-all border border-neutral-200 dark:border-neutral-800"
              >
                <div className="relative w-full h-56">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col justify-between min-h-[180px]">
                  <div>
                    <h3 className="text-lg font-semibold text-[#002b6b] dark:text-neutral-100">
                      {product.name}
                    </h3>
                    <p className="text-[#b81e24] font-bold mt-1">
                      ${product.price}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <button
                      onClick={() => toggleCart(product.id)}
                      className={`px-4 py-2 rounded-md text-sm font-semibold flex items-center gap-2 ${
                        cart.includes(product.id)
                          ? "bg-[#002b6b] text-white hover:bg-[#001f4f]"
                          : "bg-[#b81e24] text-white hover:bg-[#9d1820]"
                      } transition-all`}
                    >
                      <ShoppingCart size={16} />
                      {cart.includes(product.id) ? "Added" : "Add to Cart"}
                    </button>

                    <button className="p-2 border border-neutral-300 dark:border-neutral-700 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition">
                      <Heart size={16} className="text-[#b81e24]" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ---------- CTA Banner ---------- */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 bg-[#002b6b] text-white rounded-lg p-10 text-center shadow-lg"
        >
          <h2 className="text-3xl font-serif font-bold mb-4">
            Support the SOBA Legacy
          </h2>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Every purchase helps fund scholarships, mentorship, and community
            service initiatives that sustain the Sasse spirit.
          </p>
          <Link
            href="/giving-back"
            className="inline-flex items-center justify-center gap-2 bg-[#b81e24] hover:bg-[#9d1820] px-8 py-3 rounded-md text-white font-semibold transition"
          >
            Donate Now <ChevronRight size={18} />
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
