"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

const GRADE_OPTIONS = [
  "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5",
  "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10",
];

export default function SignupPage() {
  const { signup, user, loading } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    childName: "",
    childGrade: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPass, setShowPass] = useState(false);

  useEffect(() => {
    if (!loading && user) router.replace("/dashboard");
  }, [user, loading, router]);

  const handleChange = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setSubmitting(true);
    const result = await signup(form);
    if (result.error) {
      setError(result.error);
      setSubmitting(false);
    } else {
      router.replace("/dashboard");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-4 border-violet-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-violet-600 via-violet-700 to-indigo-800 flex-col justify-between p-12 text-white relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full" />
        <div className="absolute -bottom-32 -left-16 w-80 h-80 bg-white/5 rounded-full" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <span className="text-3xl">🎓</span>
            <span className="text-2xl font-bold tracking-tight">Learniee</span>
          </div>
          <h1 className="text-4xl font-bold leading-tight mb-4">
            Set your child up<br />for success.
          </h1>
          <p className="text-violet-200 text-lg leading-relaxed max-w-sm">
            Join thousands of parents who found the perfect courses for their kids on Learniee.
          </p>
        </div>

        {/* Steps */}
        <div className="relative z-10 space-y-4">
          {[
            { step: "01", text: "Create your parent account" },
            { step: "02", text: "Tell us about your child" },
            { step: "03", text: "Discover & book great courses" },
          ].map((item) => (
            <div key={item.step} className="flex items-center gap-4">
              <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold flex-shrink-0">
                {item.step}
              </span>
              <span className="text-violet-100 text-sm">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <span className="text-2xl">🎓</span>
            <span className="text-xl font-bold text-violet-700">Learniee</span>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-1">Create account</h2>
            <p className="text-slate-500 text-sm mb-8">It&apos;s free — takes under a minute</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Parent info */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
                  Your Info
                </label>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={form.name}
                    onChange={handleChange("name")}
                    required
                    placeholder="Your full name"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition text-sm"
                  />
                  <input
                    type="email"
                    value={form.email}
                    onChange={handleChange("email")}
                    required
                    placeholder="Email address"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition text-sm"
                  />
                  <div className="relative">
                    <input
                      type={showPass ? "text" : "password"}
                      value={form.password}
                      onChange={handleChange("password")}
                      required
                      placeholder="Password (min. 6 chars)"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition text-sm pr-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition text-xs"
                    >
                      {showPass ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Child info — optional */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
                  Your Child <span className="normal-case font-normal text-slate-400">(optional)</span>
                </label>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={form.childName}
                    onChange={handleChange("childName")}
                    placeholder="Child's first name"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition text-sm"
                  />
                  <select
                    value={form.childGrade}
                    onChange={handleChange("childGrade")}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition text-sm"
                  >
                    <option value="">Child&apos;s grade level</option>
                    {GRADE_OPTIONS.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3 text-sm">
                  <span>⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-violet-600 hover:bg-violet-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-xl transition flex items-center justify-center gap-2 text-sm mt-2"
              >
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Creating account…
                  </>
                ) : (
                  "Create account"
                )}
              </button>
            </form>

            <p className="text-center text-sm text-slate-500 mt-6">
              Already have an account?{" "}
              <Link href="/login" className="text-violet-600 font-medium hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
