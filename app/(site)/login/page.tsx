"use client";

import { motion } from "framer-motion";
import { Eye, EyeOff, LogIn } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    try {
      setLoading(true);

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data?.message || "Invalid email or password");
        return;
      }

      // SUCCESS → go to admin
      if (typeof window !== "undefined") {
        window.location.replace("/membership");
      }
      router.refresh();
    } catch (err) {
      console.error(err);
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-[#faf9f7] dark:bg-neutral-950 overflow-hidden my-20">
      {/* ====== Background Visuals ====== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[45%] h-[65%] bg-gradient-to-b from-[#b81e24]/25 to-transparent dark:from-[#b81e24]/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-[25%] -left-[10%] w-[45%] h-[65%] bg-gradient-to-t from-[#002b6b]/25 to-transparent dark:from-[#002b6b]/30 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 opacity-30 dark:opacity-20">
          <div className="h-full w-full bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]" />
        </div>
      </div>

      {/* ====== Login Card ====== */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 shadow-2xl rounded-2xl max-w-md w-full p-10"
      >
        {/* Logo & Title */}
        <div className="flex flex-col items-center mb-8">
          <Image
            src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/SOBA_America_Logo-removebg-preview.png"
            alt="SOBA Logo"
            width={70}
            height={70}
            className="object-contain"
          />
          <h1 className="text-2xl font-serif font-bold text-[#002b6b] dark:text-white mt-3">
            Welcome Back
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Sign in to your SOBA America account
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 rounded-md bg-red-50 text-red-600 border border-red-300 px-3 py-2 text-sm">
            {error}
          </div>
        )}

        {/* ===== Login Form ===== */}
        <form className="space-y-6" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b81e24] transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 pr-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b81e24] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200 transition"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
              <input type="checkbox" className="accent-[#b81e24]" />
              Remember me
            </label>
            <Link
              href="/forgot-password"
              className="text-[#b81e24] hover:underline font-medium"
            >
              Forgot password?
            </Link>
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-[#b81e24] hover:bg-[#9d1820] disabled:bg-[#751018] text-white font-semibold py-2.5 rounded-md shadow-md transition-all"
          >
            <LogIn size={16} />
            {loading ? "Signing In..." : "Sign In"}
          </motion.button>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-neutral-200 dark:border-neutral-800" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white/80 dark:bg-neutral-900/80 px-2 text-neutral-500 dark:text-neutral-400">
              or
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-neutral-600 dark:text-neutral-400">
          Don’t have an account?{" "}
          <Link
            href="/signup"
            className="text-[#b81e24] font-medium hover:underline"
          >
            Register now
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
