import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth-helpers";

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="font-heading text-3xl font-bold text-foreground">
        Dashboard
      </h1>
      <p className="mt-2 text-muted-foreground">
        Welcome back, {session.user.name}. Your learning dashboard is coming soon.
      </p>
    </main>
  );
}
