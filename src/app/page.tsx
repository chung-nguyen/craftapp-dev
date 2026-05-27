import { HomePageView } from "@/components/HomePageView/HomePageView";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LanguageSwitcher } from "@/components/Common/LanguageSwitcher";
import { routing } from "@/i18n/routing";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const locale = routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "LocaleLayout" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function RootPage() {
  const locale = routing.defaultLocale;
  setRequestLocale(locale);

  const messages = (await import("../../messages/en.json")).default;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <header className="hayper-locale-bar text-right">
        <LanguageSwitcher locale={locale} />
      </header>
      <HomePageView />
    </NextIntlClientProvider>
  );
}
