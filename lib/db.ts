/**
 * Simple JSON file-based database helper.
 * Reads/writes data/db.json synchronously so it works in Next.js API routes.
 * Not suitable for concurrent production use — fine for this assignment.
 */

import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "db.json");

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  childName?: string;
  childGrade?: string;
  avatarInitials: string;
  createdAt: string;
}

export interface Course {
  id: string;
  title: string;
  subject: string;
  grade: string;           // e.g. "Grade 3", "Grade 6-8"
  gradeNum: number;        // numeric for filtering (lowest grade if range)
  price: number;           // USD per month
  teacherName: string;
  teacherRating: number;   // 1.0 – 5.0
  teacherReviews: number;
  description: string;
  tags: string[];
  thumbnail: string;       // emoji placeholder
  duration: string;        // e.g. "8 weeks"
  sessionsPerWeek: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  enrolled: number;
}

interface DB {
  users: User[];
  courses: Course[];
}

function readDB(): DB {
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw) as DB;
}

function writeDB(db: DB): void {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}

// ── Users ────────────────────────────────────────────────────────────────────

export function findUserByEmail(email: string): User | undefined {
  const db = readDB();
  return db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function findUserById(id: string): User | undefined {
  const db = readDB();
  return db.users.find((u) => u.id === id);
}

export function createUser(user: User): User {
  const db = readDB();
  db.users.push(user);
  writeDB(db);
  return user;
}

// ── Courses ──────────────────────────────────────────────────────────────────

export interface CourseFilters {
  query?: string;
  grade?: string;
  subject?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  sortBy?: "price_asc" | "price_desc" | "rating_desc" | "rating_asc" | "popular";
  page?: number;
  limit?: number;
}

export interface CourseResult {
  courses: Course[];
  total: number;
  page: number;
  totalPages: number;
}

export function queryCourses(filters: CourseFilters): CourseResult {
  const db = readDB();
  let courses = [...db.courses];

  // Text search — title, subject, description, teacher
  if (filters.query && filters.query.trim()) {
    const q = filters.query.toLowerCase();
    courses = courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.teacherName.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  // Grade filter
  if (filters.grade && filters.grade !== "all") {
    courses = courses.filter((c) => c.grade === filters.grade);
  }

  // Subject filter
  if (filters.subject && filters.subject !== "all") {
    courses = courses.filter(
      (c) => c.subject.toLowerCase() === filters.subject!.toLowerCase()
    );
  }

  // Price range
  if (filters.minPrice !== undefined) {
    courses = courses.filter((c) => c.price >= filters.minPrice!);
  }
  if (filters.maxPrice !== undefined) {
    courses = courses.filter((c) => c.price <= filters.maxPrice!);
  }

  // Min rating
  if (filters.minRating !== undefined) {
    courses = courses.filter((c) => c.teacherRating >= filters.minRating!);
  }

  // Sorting
  switch (filters.sortBy) {
    case "price_asc":
      courses.sort((a, b) => a.price - b.price);
      break;
    case "price_desc":
      courses.sort((a, b) => b.price - a.price);
      break;
    case "rating_desc":
      courses.sort((a, b) => b.teacherRating - a.teacherRating);
      break;
    case "rating_asc":
      courses.sort((a, b) => a.teacherRating - b.teacherRating);
      break;
    case "popular":
      courses.sort((a, b) => b.enrolled - a.enrolled);
      break;
    default:
      // Default: highest rated first
      courses.sort((a, b) => b.teacherRating - a.teacherRating);
  }

  const total = courses.length;
  const page = filters.page ?? 1;
  const limit = filters.limit ?? 9;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const paginated = courses.slice(start, start + limit);

  return { courses: paginated, total, page, totalPages };
}

export function getAllSubjects(): string[] {
  const db = readDB();
  return [...new Set(db.courses.map((c) => c.subject))].sort();
}

export function getAllGrades(): string[] {
  const db = readDB();
  return [...new Set(db.courses.map((c) => c.grade))].sort((a, b) => {
    const na = parseInt(a.replace(/\D/g, ""));
    const nb = parseInt(b.replace(/\D/g, ""));
    return na - nb;
  });
}
