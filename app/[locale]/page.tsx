import { getTranslations } from 'next-intl/server';
import { Link } from '../../i18n/routing';
import { fetchBbbResources, BbbResource } from '../../lib/bbb';

function priceLabel(price: number, freeLabel: string) {
  return price === 0 ? freeLabel : `$${price.toFixed(2)}`;
}

export default async function HomePage() {
  const t = await getTranslations('Index');

  // Fetch top 3 by purchase_count (best sellers)
  const all = await fetchBbbResources('purchase_count');
  const top3: (BbbResource | null)[] = [all[0] ?? null, all[1] ?? null, all[2] ?? null];

  const [first, second, third] = top3;

  const features = [
    t('feature_performance'),
    t('feature_setup'),
    t('feature_native'),
    t('feature_updates'),
    t('feature_support'),
  ];

  return (
    <div className="flex flex-col min-h-[80vh] pt-10 animate-fade-in-up">

      {/* ════════════════════════════════════════════
          HERO SECTION
          ════════════════════════════════════════════ */}
      <section className="relative flex flex-col items-center text-center max-w-5xl mx-auto space-y-5 sm:space-y-7 mb-14 sm:mb-20 px-4">



        {/* Live badge */}
        <div className="badge-live">
          <span className="badge-dot" />
          {t('hero_badge')}
        </div>

        {/* Main headline */}
        <h1 className="font-pixel text-4xl sm:text-5xl md:text-7xl text-white leading-tight tracking-wide hero-title-shimmer">
          {t('title')}
        </h1>

        {/* Sub-headline */}
        <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl font-light tracking-wide leading-relaxed"
          style={{ fontFamily: "'Exo 2', sans-serif" }}>
          {t('subtitle')}&nbsp;
          <span className="text-[#a78bfa]">{t('hero_accent')}</span>{' '}
          {t('hero_accent_rest')}
        </p>

        {/* CTA Buttons */}
        <div className="cta-group flex flex-col sm:flex-row items-center gap-4 sm:gap-5 mt-2 w-full sm:w-auto">
          <Link
            href="/store"
            className="group btn-primary rounded-xl overflow-hidden flex items-center justify-center gap-2 px-8 py-3.5 w-full sm:w-auto"
          >
            {t('explore_store')}
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
          <Link href="/faq" className="flex items-center justify-center gap-2 text-sm font-medium text-zinc-400 hover:text-[#a78bfa] transition-colors w-full sm:w-auto"
            style={{ fontFamily: "'Exo 2', sans-serif" }}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {t('documentation')}
          </Link>
        </div>

        {/* Trust stat counters */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-3 sm:gap-4 pt-4 w-full">
          <div className="stat-card">
            <span className="stat-value">500+</span>
            <span className="stat-label">{t('stat_servers')}</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">
              {all.length > 0
                ? all.reduce((s, r) => s + r.download_count, 0).toLocaleString()
                : '10K+'}
            </span>
            <span className="stat-label">{t('stat_downloads')}</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{all.length > 0 ? `${all.length}` : '10+'}</span>
            <span className="stat-label">{t('stat_plugins')}</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">⭐ 5.0</span>
            <span className="stat-label">{t('stat_rating')}</span>
          </div>
        </div>

        {/* Feature tags */}
        <div className="flex flex-wrap justify-center gap-2 pt-1">
          {features.map((tag) => (
            <span key={tag} className="feature-tag">{tag}</span>
          ))}
        </div>

        {/* Deco image — below all text, centered, decorative */}
        <div className="pointer-events-none select-none w-48 h-48"
          style={{ animation: 'float 7s ease-in-out infinite', maskImage: 'radial-gradient(ellipse 80% 80% at 50% 40%, black 40%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 40%, black 40%, transparent 100%)' }}>
          <img src="/hero-deco.png" alt="" className="w-full h-full object-contain" style={{ opacity: 0.38 }} />
        </div>
      </section>

      {/* ════════════════════════════════════════════
          BEST SELLERS BENTO GRID
          ════════════════════════════════════════════ */}
      <section className="w-full max-w-6xl mx-auto px-4 mt-4">
        <div className="flex items-center gap-3 mb-6">
          <span className="font-pixel text-xl text-white tracking-wide">{t('best_sellers')}</span>
          <span className="feature-tag">{t('most_popular')}</span>
        </div>

        {all.length === 0 ? (
          // Skeleton loading state
          <div className="bento-grid grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-auto md:h-[520px]">
            <div className="glass-panel md:col-span-2 md:row-span-2 rounded-3xl animate-pulse bg-white/5" />
            <div className="glass-panel rounded-3xl animate-pulse bg-white/5" />
            <div className="glass-panel rounded-3xl animate-pulse bg-white/5" />
          </div>
        ) : (
          <div className="bento-grid grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-auto md:h-[520px]">

            {/* ── #1 Best Seller — Large featured card ── */}
            {first && (
              <a
                href={`https://builtbybit.com/resources/${first.resource_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover neon-border md:col-span-2 md:row-span-2 rounded-3xl p-8 relative overflow-hidden group flex flex-col justify-between items-start"
              >
                <div className="absolute top-0 right-0 w-72 h-72 rounded-full blur-[80px] transition-all duration-700"
                  style={{ background: 'radial-gradient(circle, rgba(109,40,217,0.22) 0%, transparent 70%)', animation: 'glow-pulse 5s ease-in-out infinite' }} />
                <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full blur-[60px]"
                  style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)' }} />

                <div className="relative z-10 flex items-center gap-2 mb-6">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold rank-badge-1">
                    {t('rank_1')}
                  </span>
                  {first.price === 0 && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold rank-badge-2">
                      {t('free')}
                    </span>
                  )}
                </div>

                <div className="relative z-10 flex-1">
                  <div className="w-16 h-16 rounded-2xl border border-[#6d28d9]/30 flex items-center justify-center mb-5 overflow-hidden shadow-lg"
                    style={{ background: 'rgba(109,40,217,0.12)' }}>
                    {first.cover_image_url ? (
                      <img src={first.cover_image_url} alt={first.title} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-3xl">🔌</span>
                    )}
                  </div>

                  <span className="font-pixel text-xs text-[#a78bfa] uppercase tracking-widest">{t('plugin_label')}</span>
                  <h2 className="text-3xl font-bold tracking-tight text-white mt-1 mb-3"
                    style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}>{first.title}</h2>
                  <p className="text-zinc-400 text-base max-w-md leading-relaxed line-clamp-3"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}>{first.tag_line}</p>

                  <div className="flex items-center gap-5 mt-4 text-sm text-zinc-500">
                    <span>⬇️ {first.download_count.toLocaleString()} {t('downloads_label')}</span>
                    {first.review_average > 0 && <span>⭐ {first.review_average.toFixed(1)}</span>}
                  </div>
                </div>

                <div className="relative z-10 mt-8 w-full flex items-center justify-between border-t border-[#6d28d9]/15 pt-5">
                  <span className="text-2xl font-bold text-white" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                    {priceLabel(first.price, t('free'))}
                  </span>
                  <span className="view-details-btn">{t('view_details')}</span>
                </div>
              </a>
            )}

            {/* ── #2 Best Seller ── */}
            {second && (
              <a
                href={`https://builtbybit.com/resources/${second.resource_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover product-card rounded-3xl p-6 relative overflow-hidden flex flex-col justify-end"
              >
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[50px]"
                  style={{ background: 'rgba(16,185,129,0.12)' }} />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 text-xs font-medium rounded-full rank-badge-2">{t('rank_2')}</span>
                </div>
                <div className="w-10 h-10 rounded-xl overflow-hidden mb-3 border border-white/10">
                  {second.cover_image_url
                    ? <img src={second.cover_image_url} alt={second.title} className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-xl" style={{ background: 'rgba(16,185,129,0.12)' }}>🔌</div>}
                </div>
                <span className="font-pixel text-xs text-[#a78bfa] uppercase tracking-widest mb-1">{t('plugin_label')}</span>
                <h3 className="text-xl font-bold tracking-tight text-white mb-2"
                  style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}>{second.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4 line-clamp-2"
                  style={{ fontFamily: "'Exo 2', sans-serif" }}>{second.tag_line}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                    {priceLabel(second.price, t('free'))}
                  </span>
                  <span className="text-xs text-zinc-500">⬇️ {second.download_count.toLocaleString()}</span>
                </div>
              </a>
            )}

            {/* ── #3 Best Seller ── */}
            {third && (
              <a
                href={`https://builtbybit.com/resources/${third.resource_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover product-card rounded-3xl p-6 relative overflow-hidden flex flex-col justify-end"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-0" />
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-3 py-1 text-xs font-medium rounded-full rank-badge-3">{t('rank_3')}</span>
                </div>
                <div className="relative z-10 w-10 h-10 rounded-xl overflow-hidden mb-3 border border-white/10">
                  {third.cover_image_url
                    ? <img src={third.cover_image_url} alt={third.title} className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-xl" style={{ background: 'rgba(6,182,212,0.08)' }}>🔌</div>}
                </div>
                <div className="relative z-10">
                  <span className="font-pixel text-xs text-[#06b6d4] uppercase tracking-widest mb-1 block">{t('plugin_label')}</span>
                  <h3 className="text-xl font-bold tracking-tight text-white mb-2"
                    style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}>{third.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4 line-clamp-2"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}>{third.tag_line}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                      {priceLabel(third.price, t('free'))}
                    </span>
                    <span className="text-xs text-zinc-500">⬇️ {third.download_count.toLocaleString()}</span>
                  </div>
                </div>
              </a>
            )}

          </div>
        )}

        {/* Bottom CTA */}
        <div className="flex justify-center mt-8">
          <Link href="/store"
            className="group flex items-center gap-2 px-6 py-2.5 rounded-xl border border-[#6d28d9]/30 text-[#a78bfa] text-sm font-medium hover:border-[#8b5cf6]/60 hover:bg-[#6d28d9]/10 transition-all"
            style={{ fontFamily: "'Exo 2', sans-serif" }}>
            {t('view_all')}
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
