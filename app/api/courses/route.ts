import { NextRequest, NextResponse } from "next/server";
import { queryCourses, getAllSubjects, getAllGrades } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export async function GET(req: NextRequest) {
  // Protected — must be logged in
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  const { searchParams } = req.nextUrl;

  const query = searchParams.get("q") ?? undefined;
  const grade = searchParams.get("grade") ?? undefined;
  const subject = searchParams.get("subject") ?? undefined;
  const minPrice = searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined;
  const maxPrice = searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined;
  const minRating = searchParams.get("minRating") ? Number(searchParams.get("minRating")) : undefined;
  const sortBy = (searchParams.get("sortBy") as "price_asc" | "price_desc" | "rating_desc" | "rating_asc" | "popular") ?? undefined;
  const page = searchParams.get("page") ? Number(searchParams.get("page")) : 1;
  const limit = searchParams.get("limit") ? Number(searchParams.get("limit")) : 9;

  const result = queryCourses({ query, grade, subject, minPrice, maxPrice, minRating, sortBy, page, limit });

  return NextResponse.json({
    ...result,
    subjects: getAllSubjects(),
    grades: getAllGrades(),
  });
}
