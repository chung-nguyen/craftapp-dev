export const locales = ["en", "zh-CN", "zh-TW", "ja"] as const;
export const defaultLocale = "en";

export type AppLocale = (typeof locales)[number];
