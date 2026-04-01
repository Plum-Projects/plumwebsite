'use client';

import { useEffect, useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import type { BbbResource } from '../../../lib/bbb';
import {
  CATEGORIES,
  CATEGORY_OTHER,
  detectCategory,
  getUsedCategories,
  groupByCategory,
  type Category,
} from '../../../lib/categoryUtils';

interface BbbResponse {
  data: BbbResource[];
  error?: string;
}

function PriceTag({ price, freeLabel }: { price: number; freeLabel: string }) {
  if (price === 0)
    return (
      <span className="font-bold text-lg" style={{ color: '#34d399', fontFamily: "'Rajdhani', sans-serif" }}>
        {freeLabel}
      </span>
    );
  return (
    <span className="font-bold text-lg text-white" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
      ${price.toFixed(2)}
    </span>
  );
}

function SkeletonCard() {
  return (
    <div className="glass-panel p-6 rounded-2xl flex flex-col items-start relative overflow-hidden animate-pulse">
      <div className="w-14 h-14 rounded-xl bg-white/10 mb-5" />
      <div className="h-3 w-20 bg-white/10 rounded mb-3" />
      <div className="h-5 w-40 bg-white/10 rounded mb-3" />
      <div className="h-3 w-full bg-white/10 rounded mb-2" />
      <div className="h-3 w-3/4 bg-white/10 rounded mb-6" />
      <div className="mt-auto w-full flex items-center justify-between pt-4 border-t border-white/10">
        <div className="h-5 w-16 bg-white/10 rounded" />
        <div className="h-9 w-28 bg-white/10 rounded-lg" />
      </div>
    </div>
  );
}

function ProductCard({
  product,
  idx,
  viewDetailsLabel,
  freeLabel,
  pluginLabel,
  downloadsLabel,
  catColor,
}: {
  product: BbbResource;
  idx: number;
  viewDetailsLabel: string;
  freeLabel: string;
  pluginLabel: string;
  downloadsLabel: string;
  catColor: string;
}) {
  return (
    <a
      href={`https://builtbybit.com/resources/${product.resource_id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-panel glass-panel-hover product-card p-6 rounded-2xl flex flex-col items-start relative overflow-hidden group"
      style={{ animationDelay: `${idx * 0.07}s` }}
    >
      {/* Hover glow */}
      <div
        className="absolute top-0 right-0 w-36 h-36 rounded-full blur-[60px] group-hover:opacity-100 opacity-0 transition-opacity duration-500 z-0"
        style={{ background: catColor }}
      />

      {/* Icon */}
      <div
        className="relative z-10 w-14 h-14 rounded-2xl border border-[#6d28d9]/30 mb-5 flex items-center justify-center shadow-lg overflow-hidden group-hover:border-[#8b5cf6]/50 transition-colors"
        style={{ background: 'rgba(109,40,217,0.1)' }}
      >
        {product.cover_image_url ? (
          <img src={product.cover_image_url} alt={product.title} className="w-full h-full object-cover" />
        ) : (
          <span className="text-2xl">🔌</span>
        )}
      </div>

      <span className="relative z-10 font-pixel text-xs text-[#a78bfa] uppercase tracking-widest mb-2">
        {pluginLabel}
      </span>
      <h3
        className="relative z-10 text-xl font-bold text-white mb-2"
        style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}
      >
        {product.title}
      </h3>
      <p
        className="relative z-10 text-sm text-gray-400 mb-5 line-clamp-2"
        style={{ fontFamily: "'Exo 2', sans-serif" }}
      >
        {product.tag_line}
      </p>

      {/* Stats */}
      <div className="relative z-10 flex items-center gap-4 text-xs text-gray-500 mb-4">
        <span>⬇️ {product.download_count.toLocaleString()} {downloadsLabel}</span>
        {product.review_average > 0 && <span>⭐ {product.review_average.toFixed(1)}</span>}
      </div>

      <div className="relative z-10 mt-auto w-full flex items-center justify-between pt-4 border-t border-[#6d28d9]/15">
        <PriceTag price={product.price} freeLabel={freeLabel} />
        <span className="view-details-btn">{viewDetailsLabel}</span>
      </div>
    </a>
  );
}

export default function StorePage() {
  const t = useTranslations('Store');

  const [resources, setResources] = useState<BbbResource[]>([]);
  const [activeCatId, setActiveCatId] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/bbb');
        const json: BbbResponse = await res.json();
        if (!res.ok || json.error) {
          setError(json.error || t('loading_error'));
          setLoading(false);
          return;
        }
        setResources(json.data ?? []);
      } catch {
        setError(t('loading_error'));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  /** Resolve i18n label for a category */
  const catLabel = (cat: Category) => {
    try { return t(cat.labelKey as any); } catch { return cat.id; }
  };

  /** Categories that actually have at least one product */
  const usedCategories = useMemo(() => getUsedCategories(resources), [resources]);

  /** Grouped map */
  const grouped = useMemo(() => groupByCategory(resources), [resources]);

  /** Filter: when 'all' show everything, else filter to active cat */
  const filteredGroups = useMemo((): [Category, BbbResource[]][] => {
    if (activeCatId === 'all') {
      return Array.from(grouped.entries());
    }
    return Array.from(grouped.entries()).filter(([cat]) => cat.id === activeCatId);
  }, [grouped, activeCatId]);

  return (
    <div className="animate-fade-in-up mt-8">

      {/* ── Page header ── */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <span className="feature-tag">{t('marketplace_badge')}</span>
        </div>
        <h1
          className="font-pixel text-4xl text-white mb-2 tracking-wide hero-title-shimmer"
        >
          {t('title')}
        </h1>
        <p className="text-gray-400" style={{ fontFamily: "'Exo 2', sans-serif" }}>
          {t('subtitle')}
        </p>
      </div>

      {/* ── Category filter bar ── */}
      {!loading && !error && usedCategories.length > 0 && (
        <div className="category-filter flex flex-wrap gap-3 mb-10">
          {/* All */}
          <button
            onClick={() => setActiveCatId('all')}
            className={`font-pixel px-4 py-2 rounded-xl text-sm transition-all border ${
              activeCatId === 'all'
                ? 'bg-[#6d28d9]/25 text-[#a78bfa] border-[#8b5cf6]/50 shadow-[0_0_14px_rgba(109,40,217,0.35)]'
                : 'bg-white/5 text-gray-300 hover:bg-white/10 border-white/10 hover:border-[#6d28d9]/40'
            }`}
          >
            🔌 {t('category_all')}
          </button>

          {usedCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCatId(cat.id)}
              className={`font-pixel px-4 py-2 rounded-xl text-sm transition-all border ${
                activeCatId === cat.id
                  ? 'text-[#a78bfa] border-[#8b5cf6]/50 shadow-[0_0_14px_rgba(109,40,217,0.35)]'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 border-white/10 hover:border-[#6d28d9]/40'
              }`}
              style={
                activeCatId === cat.id
                  ? { background: cat.color }
                  : {}
              }
            >
              {cat.emoji} {catLabel(cat)}
            </button>
          ))}
        </div>
      )}

      {/* ── Error state ── */}
      {error && (
        <div
          className="p-6 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-8"
          style={{ fontFamily: "'Exo 2', sans-serif" }}
        >
          ⚠️ {error}
        </div>
      )}

      {/* ── Skeleton ── */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {/* ── Grouped product sections ── */}
      {!loading && !error && filteredGroups.map(([cat, products]) => (
        <div key={cat.id} className="mb-12">

          {/* Category section header — shown only when "all" is active */}
          {activeCatId === 'all' && (
            <div className="flex items-center gap-3 mb-5">
              <div
                className="flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-medium"
                style={{
                  background: cat.color,
                  borderColor: cat.color.replace('0.18', '0.4').replace('0.22', '0.45'),
                  color: '#e2e8f0',
                  fontFamily: "'Rajdhani', sans-serif",
                  fontWeight: 600,
                }}
              >
                <span>{cat.emoji}</span>
                <span>{catLabel(cat)}</span>
              </div>
              <div className="flex-1 h-px" style={{ background: cat.color.replace('0.18', '0.15').replace('0.22', '0.15') }} />
              <span className="text-xs text-gray-600" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                {products.length} {t('plugin_label').toLowerCase()}
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, idx) => (
              <ProductCard
                key={product.resource_id}
                product={product}
                idx={idx}
                viewDetailsLabel={t('view_details')}
                freeLabel={t('free')}
                pluginLabel={`${cat.emoji} ${catLabel(cat)}`}
                downloadsLabel={t('downloads')}
                catColor={cat.color}
              />
            ))}
          </div>
        </div>
      ))}

      {/* ── Empty state ── */}
      {!loading && !error && filteredGroups.length === 0 && (
        <div
          className="p-12 text-center text-gray-500"
          style={{ fontFamily: "'Exo 2', sans-serif" }}
        >
          {t('empty')}
        </div>
      )}
    </div>
  );
}
