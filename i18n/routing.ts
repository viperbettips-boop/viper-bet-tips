import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

// Lista central de idiomas suportados.
// Para adicionar um novo idioma: (1) adicione o código aqui,
// (2) crie o arquivo messages/<codigo>.json,
// (3) adicione o nome/bandeira em components/LanguageSwitcher.tsx
export const routing = defineRouting({
  locales: ['pt', 'en', 'es', 'fr', 'de', 'ja', 'zh'],
  defaultLocale: 'pt',
  localePrefix: 'always', // gera /pt, /en, /es... (bom para SEO multilíngue)
});

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
