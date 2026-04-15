import { notFound } from "next/navigation";
import {
  getLocaleSwitchLabel,
  getStaticLocaleParams,
  isSupportedLocale,
} from "@/lib/course-content";
import type { SupportedLocale } from "@/lib/course-content";
import Link from "next/link";

function assertValidLocale(value: string): asserts value is SupportedLocale {
  if (!isSupportedLocale(value)) {
    notFound();
  }
}

export function generateStaticParams() {
  return [...getStaticLocaleParams()];
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  assertValidLocale(locale);

  return (
    <div lang={locale} className="flex min-h-screen flex-col">
      <header className="border-b border-border/70 bg-background/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
          <Link href={`/${locale}`} className="font-heading text-2xl text-foreground">
            EduPulse
          </Link>
          <nav className="flex items-center gap-2">
            {(["ru", "uz", "en"] as const).map((targetLocale) => (
              <Link
                key={targetLocale}
                href={`/${targetLocale}`}
                className={`rounded-full px-3 py-2 text-sm transition-colors ${
                  targetLocale === locale
                    ? "bg-primary text-primary-foreground"
                    : "text-[color:var(--text-secondary)] hover:bg-card hover:text-foreground"
                }`}
              >
                {getLocaleSwitchLabel(locale, targetLocale)}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <div className="flex-1">{children}</div>
    </div>
  );
}
