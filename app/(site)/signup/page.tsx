"use client";

import { motion } from "framer-motion";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // ✅ NEW: Tier state
  const [tier, setTier] = useState<"standard" | "premium">("standard");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          role: "MEMBER", // default role
          tier, // ✅ send tier to backend
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data?.message || "Something went wrong");
        return;
      }

      setSuccess("Account created successfully! Redirecting...");
      setTimeout(() => router.push("/login"), 1000);
    } catch (err) {
      console.error(err);
      setError("Unexpected server error.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-[#faf9f7] dark:bg-neutral-950 overflow-hidden my-20">
      {/* ===== Background visuals ===== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[45%] h-[65%] bg-gradient-to-b from-[#b81e24]/25 to-transparent dark:from-[#b81e24]/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-[25%] -left-[10%] w-[45%] h-[65%] bg-gradient-to-t from-[#002b6b]/25 to-transparent dark:from-[#002b6b]/30 rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-30 dark:opacity-20">
          <div className="h-full w-full bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]" />
        </div>
      </div>

      {/* ===== Signup Card ===== */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 shadow-2xl rounded-2xl max-w-md w-full p-10"
      >
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <Image
            src="https://soba.hhprocleanservicesltd.com/wp-content/uploads/2025/07/SOBA_America_Logo-removebg-preview.png"
            width={70}
            height={70}
            alt="SOBA Logo"
            className="object-contain"
          />
          <h1 className="text-2xl font-serif font-bold text-[#002b6b] dark:text-white mt-3">
            Create Your Account
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Join SOBA America in just a few steps.
          </p>
        </div>

        {/* Alerts */}
        {error && (
          <div className="mb-4 rounded-md bg-red-50 border border-red-300 dark:bg-red-900/20 dark:border-red-900 text-red-700 dark:text-red-200 px-3 py-2 text-sm">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 rounded-md bg-emerald-50 border border-emerald-300 dark:bg-emerald-900/20 dark:border-emerald-700 text-emerald-700 dark:text-emerald-200 px-3 py-2 text-sm">
            {success}
          </div>
        )}

        {/* ===== Signup Form ===== */}
        <form className="space-y-6" onSubmit={handleSignup}>
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b81e24]"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b81e24]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* ✅ NEW: Tier Selector */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Membership Tier
            </label>

            <div className="flex gap-3">
              <label
                className={`flex items-center gap-2 px-3 py-2 rounded-md border cursor-pointer transition
                ${
                  tier === "standard"
                    ? "border-[#b81e24] bg-red-50 dark:bg-red-900/20"
                    : "border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900"
                }`}
              >
                <input
                  type="radio"
                  name="tier"
                  value="standard"
                  checked={tier === "standard"}
                  onChange={() => setTier("standard")}
                  className="accent-[#b81e24]"
                />
                <span className="text-sm font-semibold">President's Club</span>
              </label>

              <label
                className={`flex items-center gap-2 px-3 py-2 rounded-md border cursor-pointer transition
                ${
                  tier === "premium"
                    ? "border-[#b81e24] bg-red-50 dark:bg-red-900/20"
                    : "border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900"
                }`}
              >
                <input
                  type="radio"
                  name="tier"
                  value="premium"
                  checked={tier === "premium"}
                  onChange={() => setTier("premium")}
                  className="accent-[#b81e24]"
                />
                <span className="text-sm font-semibold">Standard</span>
              </label>
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 pr-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b81e24]"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-3 flex items-center text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 pr-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b81e24]"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                minLength={6}
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute inset-y-0 right-3 flex items-center text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200"
              >
                {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {/* Terms */}
          <div className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
            <input type="checkbox" className="accent-[#b81e24]" required />
            <span>
              I agree to the{" "}
              <span className="text-[#b81e24] hover:underline">
                Terms & Conditions
              </span>
            </span>
          </div>

          {/* Submit */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-[#b81e24] hover:bg-[#9d1820] disabled:bg-[#7f131a] text-white font-semibold py-2.5 rounded-md shadow-md transition-all"
          >
            <UserPlus size={16} />
            {loading ? "Creating account..." : "Create Account"}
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
        <div className="my-8 text-center text-sm text-neutral-600 dark:text-neutral-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-[#b81e24] font-medium hover:underline"
          >
            Sign in
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
