"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface EnrollButtonProps {
  courseId: string;
  isEnrolled: boolean;
  firstVideoId?: string;
}

export function EnrollButton({ courseId, isEnrolled: initialEnrolled, firstVideoId }: EnrollButtonProps) {
  const { data: session, status } = useSession();
  const [enrolled, setEnrolled] = useState(initialEnrolled);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Not yet determined — show nothing while session loads
  if (status === "loading") {
    return (
      <div className="h-12 w-full animate-pulse rounded-xl bg-secondary" aria-hidden="true" />
    );
  }

  // Not logged in
  if (!session) {
    return (
      <Link
        href="/login"
        className={cn(
          "flex w-full items-center justify-center rounded-xl px-6 py-3",
          "bg-primary text-primary-foreground font-medium text-base",
          "transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/40",
        )}
      >
        Sign In to Enroll
      </Link>
    );
  }

  // Already enrolled
  if (enrolled) {
    if (firstVideoId) {
      return (
        <Link
          href={`/courses/${courseId}/learn/${firstVideoId}`}
          className={cn(
            "flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3",
            "bg-primary text-primary-foreground font-medium text-base",
            "transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/40",
          )}
        >
          Continue Learning
        </Link>
      );
    }

    return (
      <button
        disabled
        className={cn(
          "flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3",
          "bg-secondary text-muted-foreground font-medium text-base cursor-not-allowed",
        )}
        aria-label="Already enrolled"
      >
        <svg
          className="h-4 w-4 text-primary shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        Enrolled
      </button>
    );
  }

  // Enroll action
  async function handleEnroll() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/courses/${courseId}/enroll`, {
        method: "POST",
      });
      if (!res.ok) {
        const body = (await res.json()) as { error?: string };
        throw new Error(body.error ?? "Enrollment failed");
      }
      setEnrolled(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={handleEnroll}
        disabled={loading}
        className={cn(
          "flex w-full items-center justify-center rounded-xl px-6 py-3",
          "bg-primary text-primary-foreground font-medium text-base",
          "transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/40",
          loading && "cursor-not-allowed opacity-70",
        )}
      >
        {loading ? "Enrolling…" : "Enroll Now"}
      </button>
      {error && (
        <p className="text-center text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
