import { ThemeToggle } from "@/components/layout/ThemeToggle";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-background">
      <div className="flex items-center gap-4">
        <h1 className="font-heading text-4xl font-bold text-foreground">
          EduPulse
        </h1>
        <ThemeToggle />
      </div>
      <p className="text-muted-foreground">
        Video coursebook platform — coming soon
      </p>
    </main>
  );
}
