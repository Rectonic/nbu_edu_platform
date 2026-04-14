import Link from "next/link";
import { db } from "@/lib/db";
import { courses, videos, users } from "@/lib/db/schema";
import { eq, count, sql } from "drizzle-orm";
import { CourseGrid } from "@/components/courses/CourseGrid";
import type { CourseCardProps } from "@/components/courses/CourseCard";

export default async function HomePage() {
  // Fetch 3 featured published courses ordered by sort_order
  const featuredRows = await db
    .select({
      id: courses.id,
      title: courses.title,
      description: courses.description,
      thumbnailUrl: courses.thumbnailUrl,
      category: courses.category,
      educatorName: courses.educatorName,
      videoCount: sql<number>`(
        SELECT COUNT(*)::int FROM ${videos} WHERE ${videos.courseId} = ${courses.id}
      )`,
    })
    .from(courses)
    .where(eq(courses.isPublished, true))
    .orderBy(courses.sortOrder, courses.createdAt)
    .limit(3);

  const featuredCourses: CourseCardProps[] = featuredRows;

  // Fetch stats
  const [courseCountResult] = await db
    .select({ total: count() })
    .from(courses)
    .where(eq(courses.isPublished, true));

  const [videoCountResult] = await db
    .select({ total: count() })
    .from(videos);

  const [studentCountResult] = await db
    .select({ total: count() })
    .from(users)
    .where(eq(users.role, "student"));

  const stats = [
    { label: "Courses", value: Number(courseCountResult?.total ?? 0) },
    { label: "Video Lessons", value: Number(videoCountResult?.total ?? 0) },
    { label: "Students", value: Number(studentCountResult?.total ?? 0) },
  ];

  return (
    <main className="min-h-screen bg-background">
      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden border-b border-border">
        {/* Subtle warm gradient backdrop */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, var(--accent) 0%, transparent 70%)",
            opacity: 0.12,
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            {/* Eyebrow label */}
            <span className="mb-6 inline-block rounded-full border border-border bg-accent px-4 py-1.5 text-xs font-medium tracking-widest text-accent-foreground uppercase">
              Editorial Knowledge
            </span>

            <h1 className="font-heading text-5xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl">
              Expand Your{" "}
              <span className="text-primary">Knowledge</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              A beautifully designed video coursebook platform with interactive
              quizzes, flashcards, mental maps, and more.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:bg-primary/90 hover:shadow-md cursor-pointer"
              >
                Browse Courses
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-8 py-3.5 text-sm font-semibold text-foreground transition-all duration-200 hover:border-primary hover:text-primary cursor-pointer"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats ─── */}
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid grid-cols-3 gap-6 divide-x divide-border">
            {stats.map((stat) => (
              <div key={stat.label} className="px-4 text-center">
                <p className="font-mono text-3xl font-bold text-primary md:text-4xl">
                  {stat.value > 0 ? stat.value.toLocaleString() : "—"}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Courses ─── */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
              Featured Courses
            </h2>
            <p className="mt-2 text-muted-foreground">
              Carefully curated coursebooks to deepen your understanding.
            </p>
          </div>

          <Link
            href="/courses"
            className="group flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80 cursor-pointer"
          >
            View All Courses
            <svg
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>

        <CourseGrid courses={featuredCourses} />
      </section>

      {/* ─── CTA Banner ─── */}
      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
              Ready to start learning?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Join students already expanding their knowledge with EduPulse.
            </p>
            <Link
              href="/courses"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:bg-primary/90 hover:shadow-md cursor-pointer"
            >
              Explore All Courses
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
