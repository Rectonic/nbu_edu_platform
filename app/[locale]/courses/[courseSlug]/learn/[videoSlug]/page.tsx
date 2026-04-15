import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseNotice } from "@/components/courses/CourseNotice";
import { SectionPanel } from "@/components/courses/SectionPanel";
import {
  getCourseBySlug,
  getEpisodeBySlug,
  getStaticCourseRouteParams,
  getUiCopy,
  isSupportedLocale,
} from "@/lib/course-content";
import type { MindMapNode, SupportedLocale } from "@/lib/course-content";

function assertValidLocale(value: string): asserts value is SupportedLocale {
  if (!isSupportedLocale(value)) {
    notFound();
  }
}

function renderMindMapNode(node: MindMapNode) {
  return (
    <li key={node.label} className="rounded-[var(--shape-radius-md)] border border-border/70 bg-background/70 p-3">
      <p className="font-medium text-foreground">{node.label}</p>
      {node.children?.length ? (
        <ul className="mt-3 space-y-3 pl-4">
          {node.children.map((child) => renderMindMapNode(child))}
        </ul>
      ) : null}
    </li>
  );
}

export function generateStaticParams() {
  return getStaticCourseRouteParams();
}

export default async function LearningPage({
  params,
}: PageProps<"/[locale]/courses/[courseSlug]/learn/[videoSlug]">) {
  const { locale, courseSlug, videoSlug } = await params;
  assertValidLocale(locale);

  const course = getCourseBySlug(locale, courseSlug);
  const episode = getEpisodeBySlug(locale, courseSlug, videoSlug);

  if (!course || !episode) {
    notFound();
  }

  const copy = getUiCopy(locale);

  return (
    <main className="px-5 pb-16 pt-16 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-3">
          <Link
            href={`/${locale}/courses/${course.slug}`}
            className="text-sm text-[color:var(--text-secondary)] transition-colors hover:text-foreground"
          >
            ← {course.title}
          </Link>
          <h1 className="font-heading text-4xl text-foreground sm:text-5xl">
            {episode.title}
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-[color:var(--text-secondary)]">
            {episode.description}
          </p>
        </div>

        {episode.localeNotice ? (
          <CourseNotice>
            <p>{episode.localeNotice}</p>
            <p className="mt-2">{copy.availableInRussian}</p>
          </CourseNotice>
        ) : null}

        <section className="overflow-hidden rounded-[calc(var(--shape-radius-xl)+6px)] border border-border bg-card/90 shadow-[var(--shadow-lg)]">
          <video
            className="aspect-video w-full bg-black"
            controls
            preload="metadata"
            src={episode.videoUrl}
          />
        </section>

        <SectionPanel title={copy.transcriptLabel}>
          <div className="whitespace-pre-line text-sm leading-8">
            {episode.transcript}
          </div>
        </SectionPanel>

        <SectionPanel title={copy.quizLabel}>
          <ol className="space-y-4">
            {episode.quiz.questions.map((question) => (
              <li
                key={question.question}
                className="rounded-[var(--shape-radius-lg)] border border-border/70 bg-background/70 p-5"
              >
                <h3 className="text-base font-semibold text-foreground">
                  {question.question}
                </h3>
                <ul className="mt-3 space-y-2">
                  {question.answerOptions.map((option) => (
                    <li
                      key={option.text}
                      className={`rounded-[var(--shape-radius-md)] px-3 py-2 ${
                        option.isCorrect
                          ? "bg-[color:var(--success-light)] text-foreground"
                          : "bg-card text-[color:var(--text-secondary)]"
                      }`}
                    >
                      {option.text}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </SectionPanel>

        <SectionPanel title={copy.flashcardsLabel}>
          <div className="grid gap-4 md:grid-cols-2">
            {episode.flashcards.cards.map((card) => (
              <article
                key={card.front}
                className="rounded-[var(--shape-radius-lg)] border border-border/70 bg-background/70 p-5"
              >
                <h3 className="font-semibold text-foreground">{card.front}</h3>
                <p className="mt-3 text-sm leading-7 text-[color:var(--text-secondary)]">
                  {card.back}
                </p>
              </article>
            ))}
          </div>
        </SectionPanel>

        <SectionPanel title={copy.mentalMapLabel}>
          <ul className="space-y-4">{renderMindMapNode(episode.mentalMap.root)}</ul>
        </SectionPanel>

        <SectionPanel title={copy.testLabel}>
          <ol className="space-y-4">
            {episode.test.questions.map((question) => (
              <li
                key={question.question}
                className="rounded-[var(--shape-radius-lg)] border border-border/70 bg-background/70 p-5"
              >
                <h3 className="text-base font-semibold text-foreground">
                  {question.question}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[color:var(--text-secondary)]">
                  {question.hint}
                </p>
              </li>
            ))}
          </ol>
        </SectionPanel>
      </div>
    </main>
  );
}
