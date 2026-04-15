import { cn } from "@/lib/utils";

interface Score {
  contentId: string;
  type: "quiz" | "test";
  scorePercent: number;
  passed?: boolean;
  videoTitle: string;
  courseTitle: string;
  completedAt: Date | string | null;
}

interface ScoreHistoryProps {
  scores: Score[];
}

function relativeTime(date: Date | string | null): string {
  if (!date) return "Unknown date";

  const then = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - then.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);
  const diffWeek = Math.floor(diffDay / 7);
  const diffMonth = Math.floor(diffDay / 30);

  if (diffSec < 60) return "just now";
  if (diffMin < 60) return `${diffMin} minute${diffMin === 1 ? "" : "s"} ago`;
  if (diffHr < 24) return `${diffHr} hour${diffHr === 1 ? "" : "s"} ago`;
  if (diffDay < 7) return `${diffDay} day${diffDay === 1 ? "" : "s"} ago`;
  if (diffWeek < 5) return `${diffWeek} week${diffWeek === 1 ? "" : "s"} ago`;
  return `${diffMonth} month${diffMonth === 1 ? "" : "s"} ago`;
}

function scoreColor(pct: number): string {
  if (pct >= 70) return "text-[var(--success)]";
  if (pct >= 50) return "text-yellow-500";
  return "text-[var(--error)]";
}

export function ScoreHistory({ scores }: ScoreHistoryProps) {
  if (scores.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card shadow-sm p-8 text-center">
        <p className="text-muted-foreground">No quiz or test attempts yet.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm divide-y divide-border">
      {scores.map((score) => (
        <div key={score.contentId} className="flex items-start gap-4 px-5 py-4">
          {/* Type badge */}
          <span
            className={cn(
              "shrink-0 mt-0.5 px-2 py-0.5 rounded-md text-xs font-medium border",
              score.type === "quiz"
                ? "bg-secondary text-foreground border-border"
                : "bg-primary/10 text-primary border-primary/20"
            )}
          >
            {score.type === "quiz" ? "Quiz" : "Test"}
          </span>

          {/* Titles */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{score.videoTitle}</p>
            <p className="text-xs text-muted-foreground truncate">{score.courseTitle}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{relativeTime(score.completedAt)}</p>
          </div>

          {/* Score + pass/fail */}
          <div className="shrink-0 flex flex-col items-end gap-1">
            <span className={cn("font-mono font-bold text-lg leading-none", scoreColor(score.scorePercent))}>
              {score.scorePercent}%
            </span>
            {score.type === "test" && score.passed !== undefined && (
              <span
                className={cn(
                  "text-xs px-1.5 py-0.5 rounded font-medium",
                  score.passed
                    ? "bg-[var(--success)]/15 text-[var(--success)]"
                    : "bg-[var(--error)]/15 text-[var(--error)]"
                )}
              >
                {score.passed ? "Pass" : "Fail"}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
