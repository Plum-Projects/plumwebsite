import { getTranslations } from 'next-intl/server';

export default async function FaqPage() {
  const t = await getTranslations('Faq');

  const faqs = [
    { q: t('q1'), a: t('a1') },
    { q: t('q2'), a: t('a2') },
    { q: t('q3'), a: t('a3') },
    { q: t('q4'), a: t('a4') },
  ];

  return (
    <div className="animate-fade-in-up mt-12 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <span className="feature-tag">❓ {t('title').split(' ')[0]}</span>
        </div>
        <h1 className="font-pixel text-4xl md:text-5xl text-white mb-4 hero-title-shimmer tracking-wide">
          {t('title')}
        </h1>
        <p className="text-gray-400" style={{ fontFamily: "'Exo 2', sans-serif" }}>
          {t('subtitle')}
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="glass-panel glass-panel-hover p-6 rounded-xl group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: 'rgba(109,40,217,0.15)' }} />
            <h3 className="text-xl font-semibold text-white mb-2 relative z-10"
              style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}>
              <span className="text-[#a78bfa] mr-2">—</span>{faq.q}
            </h3>
            <p className="text-gray-400 leading-relaxed relative z-10"
              style={{ fontFamily: "'Exo 2', sans-serif" }}>
              {faq.a}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center text-sm text-gray-600 space-y-1"
        style={{ fontFamily: "'Exo 2', sans-serif" }}>
        <p>{t('footer_company')}</p>
        <p className="text-[#a78bfa]/40">{t('footer_legal')}</p>
      </div>
    </div>
  );
}
