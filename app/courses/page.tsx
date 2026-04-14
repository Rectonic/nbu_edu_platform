import { db } from "@/lib/db";
import { courses, videos } from "@/lib/db/schema";
import { eq, ilike, and, or, sql } from "drizzle-orm";
import { CourseGrid } from "@/components/courses/CourseGrid";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Course Catalog — EduPulse",
  description: "Explore our collection of expertly crafted coursebooks.",
};

interface CatalogPageProps {
  searchParams: Promise<{ search?: string; category?: string }>;
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams;
  const search = params.search ?? "";
  const category = params.category ?? "";

  // Build query conditions
  const conditions: Parameters<typeof and>[0][] = [
    eq(courses.isPublished, true),
  ];

  if (search) {
    conditions.push(
      or(
        ilike(courses.title, `%${search}%`),
        ilike(courses.description, `%${search}%`),
      )!,
    );
  }

  if (category) {
    conditions.push(eq(courses.category, category));
  }

  // Fetch courses with video count
  const courseList = await db
    .select({
      id: courses.id,
      title: courses.title,
      description: courses.description,
      thumbnailUrl: courses.thumbnailUrl,
      category: courses.category,
      educatorName: courses.educatorName,
      videoCount:
        sql<number>`(SELECT COUNT(*)::int FROM ${videos} WHERE ${videos.courseId} = ${courses.id})`,
    })
    .from(courses)
    .where(and(...conditions))
    .orderBy(courses.sortOrder);

  // Get unique categories for the filter bar
  const categoryRows = await db
    .selectDistinct({ category: courses.category })
    .from(courses)
    .where(eq(courses.isPublished, true))
    .orderBy(courses.category);

  const categories = categoryRows
    .map((r) => r.category)
    .filter((c): c is string => c !== null);

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* Page Header */}
        <header className="mb-10">
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
            Course Catalog
          </h1>
          <p className="mt-2 text-base text-muted-foreground">
            Explore our collection of expertly crafted coursebooks
          </p>
        </header>

        {/* Search + Filter Bar */}
        <div className="mb-8 flex flex-col gap-4">
          <form action="/courses" method="GET" className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <input
              type="text"
              name="search"
              defaultValue={search}
              placeholder="Search courses..."
              className="w-full rounded-[var(--edu-radius-md,12px)] border border-border bg-secondary px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors sm:max-w-md"
            />
            {/* Hidden category input so search preserves active category */}
            {category && (
              <input type="hidden" name="category" value={category} />
            )}
            <button
              type="submit"
              className="shrink-0 rounded-[var(--edu-radius-md,12px)] bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/40 sm:w-auto"
            >
              Search
            </button>
          </form>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2">
            <a
              href={search ? `/courses?search=${encodeURIComponent(search)}` : "/courses"}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                !category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              All
            </a>
            {categories.map((cat) => (
              <a
                key={cat}
                href={`/courses?category=${encodeURIComponent(cat)}${search ? `&search=${encodeURIComponent(search)}` : ""}`}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  category === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </a>
            ))}
          </div>
        </div>

        {/* Course count */}
        <p className="mb-6 text-sm text-muted-foreground">
          {courseList.length === 1
            ? "Showing 1 course"
            : `Showing ${courseList.length} courses`}
          {search && (
            <span>
              {" "}for &ldquo;{search}&rdquo;
            </span>
          )}
          {category && (
            <span> in &ldquo;{category}&rdquo;</span>
          )}
        </p>

        {/* Course Grid */}
        {courseList.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <svg
              className="mb-4 h-16 w-16 text-muted-foreground/30"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
              />
            </svg>
            <p className="font-heading text-lg font-semibold text-foreground">
              No courses found matching your search
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try a different keyword or browse all categories.
            </p>
            <Link
              href="/courses"
              className="mt-4 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View all courses
            </Link>
          </div>
        ) : (
          <CourseGrid courses={courseList} />
        )}
      </div>
    </main>
  );
}
