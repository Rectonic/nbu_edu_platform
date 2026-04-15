import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import flashcardsData from "@/lib/course-content/generated/episode-1/flashcards.json";
import mindMapData from "@/lib/course-content/generated/episode-1/mind-map.json";
import quizData from "@/lib/course-content/generated/episode-1/quiz.json";
import testData from "@/lib/course-content/generated/episode-1/test.json";
import {
  defaultLocale,
  getLocalizedText,
  resolveLocale,
} from "@/lib/course-content/locales";
import type {
  CourseEpisode,
  CourseSeries,
  FlashcardsArtifact,
  LocalizedText,
  MindMapArtifact,
  MindMapNode,
  QuizArtifact,
  SupportedLocale,
} from "@/lib/course-content/types";

const seriesTitle: LocalizedText = {
  ru: "Цифровая культура банка",
  uz: "Bankning raqamli madaniyati",
  en: "Digital Culture of the Bank",
};

const seriesDescription: LocalizedText = {
  ru: "Серия о том, как данные, точность операций и культура качества влияют на сервис, риски и устойчивость банка.",
  uz: "Ma'lumotlar, operatsiyalar aniqligi va sifat madaniyati bank servisi, xavflari va barqarorligiga qanday ta'sir qilishini tushuntiruvchi turkum.",
  en: "A series on how data, operational accuracy, and data-quality culture shape bank service, risk, and resilience.",
};

const episodeTitle: LocalizedText = {
  ru: "Выпуск 1 — Данные как основа банковской работы",
  uz: "1-son — Ma'lumotlar bank faoliyatining asosi",
  en: "Episode 1 — Data as the Foundation of Banking Operations",
};

const episodeDescription: LocalizedText = {
  ru: "Первый выпуск объясняет, какие параметры операции становятся банковскими данными, как ошибки распространяются по системам и почему качество ввода влияет на сервис и контроль рисков.",
  uz: "Birinchi son operatsiya parametrlari qanday qilib bank ma'lumotlariga aylanishini, xatolar tizimlar bo'ylab qanday tarqalishini va kiritish sifati servis hamda xavf nazoratiga nega ta'sir qilishini tushuntiradi.",
  en: "The first episode explains which transaction attributes become bank data, how errors cascade through systems, and why input quality affects service and risk control.",
};

const localeNotice: Record<Exclude<SupportedLocale, "ru">, string> = {
  uz: "Ushbu dars kontenti hozircha rus tilida mavjud.",
  en: "This lesson content is currently available in Russian.",
};

const TRANSCRIPT_PATH = join(
  dirname(fileURLToPath(import.meta.url)),
  "generated",
  "episode-1",
  "transcript.txt",
);

function cleanTranscript(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && line !== "Helvetica Neue")
    .join("\n");
}

function normalizeQuiz(value: unknown): QuizArtifact {
  const quiz = value as QuizArtifact;
  return {
    title: quiz.title,
    questions: quiz.questions,
  };
}

function normalizeFlashcards(value: unknown): FlashcardsArtifact {
  const flashcards = value as FlashcardsArtifact;
  return {
    title: flashcards.title,
    cards: flashcards.cards,
  };
}

function normalizeMindMap(value: unknown): MindMapNode {
  const node = value as { name: string; children?: unknown[] };
  return {
    label: node.name,
    children: node.children?.map((child) => normalizeMindMap(child)),
  };
}

const transcript = cleanTranscript(readFileSync(TRANSCRIPT_PATH, "utf8"));
const quiz = normalizeQuiz(quizData);
const flashcards = normalizeFlashcards(flashcardsData);
const mentalMap: MindMapArtifact = {
  root: normalizeMindMap(mindMapData),
};
const testArtifact = normalizeQuiz(testData);

function getEpisode(locale: SupportedLocale): CourseEpisode {
  const resolvedLocaleNotice =
    locale === defaultLocale
      ? null
      : localeNotice[locale as Exclude<SupportedLocale, "ru">];

  return {
    slug: "episode-1-data-foundation",
    contentLocale: defaultLocale,
    title: getLocalizedText(episodeTitle, locale),
    description: getLocalizedText(episodeDescription, locale),
    localeNotice: resolvedLocaleNotice,
    transcript,
    videoUrl: "/videos/digital-culture-bank/episode-1-ru.mp4",
    quiz,
    flashcards,
    mentalMap,
    test: testArtifact,
  };
}

export function getCourseSeries(locale: SupportedLocale): CourseSeries {
  return {
    slug: "digital-culture-bank",
    title: getLocalizedText(seriesTitle, locale),
    description: getLocalizedText(seriesDescription, locale),
    episodes: [getEpisode(locale)],
  };
}

export function getCourseBySlug(locale: string, courseSlug: string) {
  if (courseSlug !== "digital-culture-bank") {
    return null;
  }

  return getCourseSeries(resolveLocale(locale));
}

export function getEpisodeBySlug(
  locale: string,
  courseSlug: string,
  videoSlug: string,
) {
  const course = getCourseBySlug(locale, courseSlug);
  if (!course) {
    return null;
  }

  return course.episodes.find((episode) => episode.slug === videoSlug) ?? null;
}

export function getStaticLocaleParams() {
  return [
    { locale: "ru" },
    { locale: "uz" },
    { locale: "en" },
  ] as const;
}

export function getStaticCourseRouteParams() {
  return getStaticLocaleParams().map(({ locale }) => ({
    locale,
    courseSlug: "digital-culture-bank",
    videoSlug: "episode-1-data-foundation",
  }));
}
