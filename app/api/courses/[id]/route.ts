import { NextRequest, NextResponse } from "next/server";
import { eq, count } from "drizzle-orm";
import { db } from "@/lib/db";
import { courses, videos } from "@/lib/db/schema";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Fetch course
    const [course] = await db
      .select()
      .from(courses)
      .where(eq(courses.id, id))
      .limit(1);

    if (!course || !course.isPublished) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Fetch videos ordered by sort_order
    const courseVideos = await db
      .select()
      .from(videos)
      .where(eq(videos.courseId, id))
      .orderBy(videos.sortOrder);

    // Get video count
    const [{ total }] = await db
      .select({ total: count() })
      .from(videos)
      .where(eq(videos.courseId, id));

    return NextResponse.json({
      ...course,
      videos: courseVideos,
      videoCount: Number(total),
    });
  } catch (error) {
    console.error("[GET /api/courses/[id]]", error);
    return NextResponse.json({ error: "Failed to fetch course" }, { status: 500 });
  }
}
