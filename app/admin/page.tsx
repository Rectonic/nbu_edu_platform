import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth-helpers";

export default async function AdminPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.user.role !== "admin") redirect("/dashboard");

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="font-heading text-3xl font-bold text-foreground">
        Admin Panel
      </h1>
      <p className="mt-2 text-muted-foreground">
        Course management coming soon.
      </p>
    </main>
  );
}
