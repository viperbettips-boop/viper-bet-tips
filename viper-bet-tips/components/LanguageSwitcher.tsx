'use client';

import { useLocale } from 'next-intl';
import { useParams } from 'next/navigation';
import { routing, usePathname, useRouter } from '@/i18n/routing';

// Adicione/remova entradas aqui quando adicionar um novo idioma em i18n/routing.ts
const LANGUAGE_LABELS: Record<(typeof routing.locales)[number], string> = {
  pt: '🇧🇷 Português',
  en: '🇺🇸 English',
  es: '🇪🇸 Español',
  fr: '🇫🇷 Français',
  de: '🇩🇪 Deutsch',
  ja: '🇯🇵 日本語',
  zh: '🇨🇳 中文',
};

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const nextLocale = event.target.value;
    router.replace(
      // @ts-expect-error -- pathname vem tipado dinamicamente pelo next-intl
      { pathname, params },
      { locale: nextLocale }
    );
  }

  return (
    <select
      className="lang-select"
      value={locale}
      onChange={handleChange}
      aria-label="Selecionar idioma / Select language"
    >
      {routing.locales.map((loc) => (
        <option key={loc} value={loc}>
          {LANGUAGE_LABELS[loc]}
        </option>
      ))}
    </select>
  );
}
