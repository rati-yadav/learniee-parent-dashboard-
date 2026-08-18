"use client";

import { Course } from "@/lib/db";

interface CourseCardProps {
  course: Course;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${
            star <= Math.floor(rating)
              ? "text-amber-400"
              : star - 0.5 <= rating
              ? "text-amber-300"
              : "text-slate-200"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

const LEVEL_COLORS: Record<string, string> = {
  Beginner: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Intermediate: "bg-blue-50 text-blue-700 border-blue-100",
  Advanced: "bg-violet-50 text-violet-700 border-violet-100",
};

const SUBJECT_COLORS: Record<string, string> = {
  Mathematics: "bg-orange-50 text-orange-600",
  English: "bg-sky-50 text-sky-600",
  Science: "bg-green-50 text-green-600",
  "Computer Science": "bg-indigo-50 text-indigo-600",
  History: "bg-amber-50 text-amber-600",
  Arts: "bg-pink-50 text-pink-600",
  Languages: "bg-teal-50 text-teal-600",
};

export default function CourseCard({ course }: CourseCardProps) {
  const subjectColor = SUBJECT_COLORS[course.subject] ?? "bg-slate-50 text-slate-600";
  const levelStyle = LEVEL_COLORS[course.level] ?? "bg-slate-50 text-slate-600 border-slate-100";

  return (
    <div className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-violet-100 transition-all duration-200 overflow-hidden flex flex-col">
      {/* Card header */}
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 flex items-start justify-between">
        <div className="text-4xl">{course.thumbnail}</div>
        <div className="flex flex-col items-end gap-1.5">
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${levelStyle}`}>
            {course.level}
          </span>
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${subjectColor}`}>
            {course.subject}
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-5 flex flex-col flex-1 gap-3">
        <div>
          <h3 className="font-semibold text-slate-900 text-base leading-snug group-hover:text-violet-700 transition">
            {course.title}
          </h3>
          <p className="text-slate-500 text-xs mt-1">{course.grade}</p>
        </div>

        <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 flex-1">
          {course.description}
        </p>

        {/* Teacher */}
        <div className="flex items-center gap-2 pt-1">
          <div className="w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center text-violet-700 text-xs font-bold flex-shrink-0">
            {course.teacherName
              .split(" ")
              .filter((w) => /^[A-Z]/.test(w))
              .map((w) => w[0])
              .join("")
              .slice(0, 2)}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-700 truncate">{course.teacherName}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <StarRating rating={course.teacherRating} />
              <span className="text-xs text-amber-600 font-semibold">{course.teacherRating.toFixed(1)}</span>
              <span className="text-xs text-slate-400">({course.teacherReviews})</span>
            </div>
          </div>
        </div>

        {/* Meta row */}
        <div className="flex items-center gap-3 text-xs text-slate-400 border-t border-slate-50 pt-3">
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {course.sessionsPerWeek}×/week
          </span>
          <span className="flex items-center gap-1 ml-auto">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {course.enrolled.toLocaleString()} enrolled
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-1">
          <div>
            <span className="text-2xl font-bold text-slate-900">${course.price}</span>
            <span className="text-slate-400 text-xs">/mo</span>
          </div>
          <button className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-5 py-2 rounded-xl transition">
            Enroll
          </button>
        </div>
      </div>
    </div>
  );
}
