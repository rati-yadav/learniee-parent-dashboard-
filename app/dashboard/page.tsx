"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import CourseSearch from "@/components/CourseSearch";
import Link from "next/link";

const QUICK_SUBJECTS = [
  { label: "Mathematics", emoji: "📐", color: "bg-orange-50 text-orange-600 border-orange-100" },
  { label: "Science", emoji: "🔬", color: "bg-green-50 text-green-600 border-green-100" },
  { label: "English", emoji: "📚", color: "bg-sky-50 text-sky-600 border-sky-100" },
  { label: "Computer Science", emoji: "💻", color: "bg-indigo-50 text-indigo-600 border-indigo-100" },
  { label: "Languages", emoji: "🌍", color: "bg-teal-50 text-teal-600 border-teal-100" },
  { label: "Arts", emoji: "🎨", color: "bg-pink-50 text-pink-600 border-pink-100" },
];

const STATS = [
  { label: "Courses available", value: "25+", icon: "📖" },
  { label: "Expert teachers", value: "11", icon: "👩‍🏫" },
  { label: "Subjects covered", value: "7", icon: "🎯" },
  { label: "Grade levels", value: "K-10", icon: "🏆" },
];

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const courseSearchRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [user, loading, router]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const scrollToCourses = () => {
    courseSearchRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-violet-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 text-sm">Loading dashboard…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Navbar ── */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="text-2xl">🎓</span>
            <span className="text-lg font-bold text-violet-700 tracking-tight">Learniee</span>
          </Link>

          {/* Nav links — desktop */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-500">
            <button onClick={scrollToCourses} className="hover:text-slate-900 transition font-medium">
              Browse Courses
            </button>
            <span className="text-slate-200">|</span>
            <span className="text-slate-400">My Bookings</span>
          </nav>

          {/* User menu */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-slate-50 transition"
            >
              <div className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                {user.avatarInitials}
              </div>
              <span className="hidden sm:block text-sm font-medium text-slate-700">{user.name.split(" ")[0]}</span>
              <svg
                className={`w-4 h-4 text-slate-400 transition ${menuOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-lg border border-slate-100 py-2 z-50">
                <div className="px-4 py-3 border-b border-slate-50">
                  <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-400 truncate">{user.email}</p>
                </div>
                {user.childName && (
                  <div className="px-4 py-2.5 border-b border-slate-50">
                    <p className="text-xs text-slate-400">Child</p>
                    <p className="text-sm font-medium text-slate-700">
                      {user.childName} {user.childGrade ? `· ${user.childGrade}` : ""}
                    </p>
                  </div>
                )}
                <div className="px-2 py-1">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-xl transition font-medium"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ── Hero / Welcome banner ── */}
      <section className="bg-gradient-to-br from-violet-600 via-violet-700 to-indigo-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-16 -right-16 w-72 h-72 bg-white/5 rounded-full" />
          <div className="absolute -bottom-24 -left-12 w-96 h-96 bg-white/5 rounded-full" />
          <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-white/3 rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex-1">
              <p className="text-violet-200 text-sm font-medium mb-1">{greeting()},</p>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">
                {user.name.split(" ")[0]} 👋
              </h1>
              {user.childName ? (
                <p className="text-violet-100 text-base max-w-md">
                  Ready to find the perfect course for <span className="font-semibold text-white">{user.childName}</span>
                  {user.childGrade ? ` in ${user.childGrade}` : ""}?
                </p>
              ) : (
                <p className="text-violet-100 text-base max-w-md">
                  Discover expert-taught courses across Math, Science, Coding, Languages, and more.
                </p>
              )}

              <div className="flex items-center gap-3 mt-6">
                <button
                  onClick={scrollToCourses}
                  className="bg-white text-violet-700 font-semibold text-sm px-6 py-2.5 rounded-xl hover:bg-violet-50 transition"
                >
                  Browse courses
                </button>
                <span className="text-violet-300 text-sm">25+ courses available</span>
              </div>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-2 gap-3 flex-shrink-0">
              {STATS.map((stat) => (
                <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center min-w-[110px]">
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="text-xl font-bold">{stat.value}</div>
                  <div className="text-xs text-violet-200 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Parent profile card ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            {/* Avatar */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
              {user.avatarInitials}
            </div>

            <div className="flex-1 grid sm:grid-cols-3 gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Parent</p>
                <p className="text-slate-900 font-semibold">{user.name}</p>
                <p className="text-sm text-slate-400 truncate">{user.email}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Child</p>
                {user.childName ? (
                  <>
                    <p className="text-slate-900 font-semibold">{user.childName}</p>
                    <p className="text-sm text-slate-400">{user.childGrade || "Grade not set"}</p>
                  </>
                ) : (
                  <p className="text-slate-400 text-sm italic">Not set</p>
                )}
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Member since</p>
                <p className="text-slate-900 font-semibold">
                  {new Date(user.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <p className="text-sm text-slate-400">Free account</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Quick subject filters ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Browse by subject</h2>
        <div className="flex flex-wrap gap-2">
          {QUICK_SUBJECTS.map((s) => (
            <button
              key={s.label}
              onClick={() => {
                courseSearchRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition hover:shadow-sm ${s.color}`}
            >
              <span>{s.emoji}</span>
              {s.label}
            </button>
          ))}
        </div>
      </section>

      {/* ── Course Search ── */}
      <section ref={courseSearchRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pb-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Find a course</h2>
            <p className="text-slate-500 text-sm mt-1">
              Filter by grade, subject, price, and teacher rating — or just search by keyword.
            </p>
          </div>
        </div>

        <CourseSearch />
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-100 bg-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <span>🎓</span>
            <span className="font-medium text-slate-500">Learniee</span>
            <span>— Ed-tech for curious kids</span>
          </div>
          <span>© {new Date().getFullYear()} Learniee. Built as an assignment.</span>
        </div>
      </footer>
    </div>
  );
}
