import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { REQUIRES_RESPONSIBLE_GAMBLING_NOTICE } from '@/lib/compliance';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import BookmakerGrid from '@/components/BookmakerGrid';
import TelegramFloat from '@/components/TelegramFloat';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <HomeContent locale={locale as (typeof routing.locales)[number]} />;
}

function HomeContent({
  locale,
}: {
  locale: (typeof routing.locales)[number];
}) {
  const t = useTranslations();
  const year = new Date().getFullYear();
  const showResponsibleGamblingNotice =
    REQUIRES_RESPONSIBLE_GAMBLING_NOTICE[locale];

  return (
    <>
      <header>
        <div className="logo">VIPER BET TIPS</div>
        <div className="live-badge">{t('header.liveBadge')}</div>
        <LanguageSwitcher />
      </header>

      <section className="hero">
        <h1>
          {t('hero.titleA')} <span>{t('hero.titleB')}</span>
        </h1>
        <p>{t('hero.subtitle')}</p>
      </section>

      <BookmakerGrid />

      <footer>
        {showResponsibleGamblingNotice && (
          <>
            <div
              className={`footer-warning-block${
                locale === 'pt' ? ' footer-warning-block--prominent' : ''
              }`}
            >
              {t.raw('footer.warningPhrases').map((phrase: string, i: number) => (
                <p className="footer-warning" key={i}>
                  {phrase}
                </p>
              ))}
            </div>
            <p>{t('footer.disclaimer')}</p>
            <br />
          </>
        )}
        <p>{t('footer.copyright', { year })}</p>
      </footer>

      <TelegramFloat />
    </>
  );
}
