import { LanguageSwitcher } from "@/components/Common/LanguageSwitcher";

type LocaleChromeProps = {
  locale: string;
  children: React.ReactNode;
};

export function LocaleChrome({ locale, children }: LocaleChromeProps) {
  return (
    <>
      <header className="flex justify-end p-4">
        <LanguageSwitcher locale={locale} />
      </header>
      {children}
    </>
  );
}
