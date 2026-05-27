import { LanguageSwitcher } from "@/components/Common/LanguageSwitcher";

type LocaleChromeProps = {
  locale: string;
  children: React.ReactNode;
};

export function LocaleChrome({ locale, children }: LocaleChromeProps) {
  return (
    <>
      <header className="hayper-locale-bar text-right">
        <LanguageSwitcher locale={locale} />
      </header>
      {children}
    </>
  );
}
