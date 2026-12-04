'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { BOOKMAKERS, TABS, COUNTRIES, FILTER_CATEGORIES, type Category, type Country } from '@/lib/bookmakers';
import { AFFILIATE_LINKS } from '@/lib/affiliate-links';
import { CATEGORY_ICONS } from '@/lib/category-icons';

export default function BookmakerGrid() {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState<string>('all');
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>(
    'all'
  );

  const [activeCountry, setActiveCountry] = useState<Country | 'all'>('all');

  const activeTabConfig = TABS.find((tab) => tab.id === activeTab);
  const tabCountries = activeTabConfig?.countries ?? [];
  const countryOptions = tabCountries.length ? tabCountries : COUNTRIES;

  const visible = BOOKMAKERS.filter((b) => {
    const tabMatch = tabCountries.length === 0 ||
      b.countries.some((c) => tabCountries.includes(c));
    const categoryMatch =
      activeCategory === 'all' || b.categories.includes(activeCategory);
    const countryMatch =
      activeCountry === 'all' || b.countries.includes(activeCountry);
    return tabMatch && categoryMatch && countryMatch;
  });

  return (
    <>
      <nav className="tab-bar" aria-label={t('filterLabels.category')}>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
            onClick={() => {
              setActiveTab(tab.id);
              setActiveCountry('all');
            }}
          >
            {t(`tabs.${tab.id}`)}
          </button>
        ))}
      </nav>

      <div className="category-select-wrap">
        <label htmlFor="category-select" className="category-select-label">
          {t('filterLabels.category')}
        </label>
        <select
          id="category-select"
          className="category-select"
          value={activeCategory}
          onChange={(e) => setActiveCategory(e.target.value as Category | 'all')}
        >
          {FILTER_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {t(`categoryFilters.${category}`)}
            </option>
          ))}
        </select>
      </div>

      {countryOptions.length > 1 && (
      <div className="category-select-wrap">
        <label htmlFor="country-select" className="category-select-label">
          {t('filterLabels.country')}
        </label>
        <select
          id="country-select"
          className="category-select"
          value={activeCountry}
          onChange={(e) => setActiveCountry(e.target.value as Country | 'all')}
        >
          <option value="all">{t('countries.allCountries')}</option>
          {countryOptions.map((c) => (
            <option key={c} value={c}>
              {t(`countries.${c}`)}
            </option>
          ))}
        </select>
      </div>
      )}

      {visible.length === 0 ? (
        <p className="empty-state">
          {BOOKMAKERS.length === 0 ? t('common.comingSoon') : t('common.noResults')}
        </p>
      ) : (
        <main className="grid-container">
          {visible.map((bookmaker) => {
            const ctx: Country | undefined =
              activeCountry !== 'all'
                ? activeCountry
                : bookmaker.countries.length === 1
                  ? bookmaker.countries[0]
                  : tabCountries.length === 1
                    ? tabCountries[0]
                    : undefined;
            const link =
              (ctx && AFFILIATE_LINKS[`${bookmaker.id}:${ctx}`]) ||
              AFFILIATE_LINKS[bookmaker.id];
            return (
            <div className="bookmaker-card" key={bookmaker.id}>
              <div className="card-header">
                <div className="brand-name">
                  {t(`bookmakers.${bookmaker.id}.name`)}
                </div>
                <div className="region-tag">
                  {bookmaker.countries.map((c) => t(`countries.${c}`).split(' ')[0]).join(' ')}
                </div>
              </div>
              <div className="card-body">
                <div className="game-icons">
                  {bookmaker.categories.map((cat) => (
                    <i
                      key={cat}
                      className={`fa-solid ${CATEGORY_ICONS[cat]}`}
                      title={t(`categories.${cat}`)}
                      aria-label={t(`categories.${cat}`)}
                    />
                  ))}
                </div>
                <div className="bonus-box">
                  <p className="bonus-title">
                    {t(`bookmakers.${bookmaker.id}.bonusTitle`)}
                  </p>
                  <p className="bonus-amount">
                    {t(`bookmakers.${bookmaker.id}.bonusAmount`)}
                  </p>
                </div>
                <ul className="features-list">
                  {t
                    .raw(`bookmakers.${bookmaker.id}.features`)
                    .map((feature: string, i: number) => (
                      <li key={i}>{feature}</li>
                    ))}
                </ul>
                {link ? (
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="cta-btn"
                  >
                    {t('common.cta')}
                  </a>
                ) : (
                  <span className="cta-btn cta-btn--disabled" aria-disabled="true">
                    {t('common.linkSoon')}
                  </span>
                )}
              </div>
            </div>
            );
          })}
        </main>
      )}
    </>
  );
}
