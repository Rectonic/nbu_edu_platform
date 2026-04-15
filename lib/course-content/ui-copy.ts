import { getLocalizedText } from "@/lib/course-content/locales";
import type { LocalizedText, SupportedLocale } from "@/lib/course-content/types";

const homeEyebrow: LocalizedText = {
  ru: "Русскоязычный старт курса",
  uz: "Kursning rus tilidagi boshlanishi",
  en: "Russian-first course launch",
};

const homeTitle: LocalizedText = {
  ru: "Первая реальная серия EduPulse уже готова к изучению.",
  uz: "EduPulse'ning birinchi haqiqiy turkumi o‘rganishga tayyor.",
  en: "The first real EduPulse series is ready to study.",
};

const homeDescription: LocalizedText = {
  ru: "Курс построен на реальных материалах Национального банка Узбекистана и показывает, как качество данных влияет на сервис, риски и устойчивость банка.",
  uz: "Kurs O‘zbekiston Milliy bankining haqiqiy materiallari asosida tuzilgan bo‘lib, ma'lumotlar sifati servis, xavf va bank barqarorligiga qanday ta'sir qilishini ko‘rsatadi.",
  en: "Built from real National Bank of Uzbekistan source materials, this course explains how data quality shapes service, risk, and bank resilience.",
};

const openSeries: LocalizedText = {
  ru: "Открыть серию",
  uz: "Turkumni ochish",
  en: "Open series",
};

const browseCourses: LocalizedText = {
  ru: "Все курсы",
  uz: "Barcha kurslar",
  en: "All courses",
};

const watchEpisode: LocalizedText = {
  ru: "Смотреть выпуск",
  uz: "Qismni ko‘rish",
  en: "Watch episode",
};

const lessonMaterials: LocalizedText = {
  ru: "Материалы урока",
  uz: "Dars materiallari",
  en: "Lesson materials",
};

const transcriptLabel: LocalizedText = {
  ru: "Сценарий и ключевые тезисы",
  uz: "Ssenariy va asosiy tezislar",
  en: "Transcript and key points",
};

const quizLabel: LocalizedText = {
  ru: "Квиз",
  uz: "Kviza",
  en: "Quiz",
};

const flashcardsLabel: LocalizedText = {
  ru: "Флешкарточки",
  uz: "Fleshkartalar",
  en: "Flashcards",
};

const mentalMapLabel: LocalizedText = {
  ru: "Ментальная карта",
  uz: "Mental xarita",
  en: "Mental map",
};

const testLabel: LocalizedText = {
  ru: "Итоговый тест",
  uz: "Yakuniy test",
  en: "Final test",
};

const availableInRussian: LocalizedText = {
  ru: "",
  uz: "Asosiy dars materiali hozircha rus tilida qoladi, ammo quyida to‘liq ko‘rish mumkin.",
  en: "The core lesson materials remain in Russian for now, but they stay fully accessible below.",
};

const episodeListLabel: LocalizedText = {
  ru: "Выпуски серии",
  uz: "Turkum qismlari",
  en: "Series episodes",
};

const localeNames: Record<SupportedLocale, LocalizedText> = {
  ru: { ru: "Русский", uz: "Ruscha", en: "Russian" },
  uz: { ru: "Узбекский", uz: "O‘zbekcha", en: "Uzbek" },
  en: { ru: "Английский", uz: "Inglizcha", en: "English" },
};

export function getUiCopy(locale: SupportedLocale) {
  return {
    homeEyebrow: getLocalizedText(homeEyebrow, locale),
    homeTitle: getLocalizedText(homeTitle, locale),
    homeDescription: getLocalizedText(homeDescription, locale),
    openSeries: getLocalizedText(openSeries, locale),
    browseCourses: getLocalizedText(browseCourses, locale),
    watchEpisode: getLocalizedText(watchEpisode, locale),
    lessonMaterials: getLocalizedText(lessonMaterials, locale),
    transcriptLabel: getLocalizedText(transcriptLabel, locale),
    quizLabel: getLocalizedText(quizLabel, locale),
    flashcardsLabel: getLocalizedText(flashcardsLabel, locale),
    mentalMapLabel: getLocalizedText(mentalMapLabel, locale),
    testLabel: getLocalizedText(testLabel, locale),
    availableInRussian: getLocalizedText(availableInRussian, locale),
    episodeListLabel: getLocalizedText(episodeListLabel, locale),
  };
}

export function getLocaleSwitchLabel(
  locale: SupportedLocale,
  targetLocale: SupportedLocale,
) {
  return getLocalizedText(localeNames[targetLocale], locale);
}
