'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '../i18n/routing';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function Navbar() {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const locale = useLocale();
  const { data: session } = useSession();

  const isActive = (path: string) =>
    pathname.includes(path) || (path === '/' && pathname.endsWith('/'));

  const navLinks = [
    { href: '/', label: t('home'), icon: '⌂' },
    { href: '/store', label: t('store'), icon: '🛒' },
    { href: '/faq', label: t('faq'), icon: '?' },
  ];

  const toggleLanguage = () => {
    const nextLocale = locale === 'tr' ? 'en' : 'tr';
    const newPath = pathname.replace(`/${locale}`, `/${nextLocale}`);
    window.location.href = newPath;
  };

  return (
    <nav className="fixed top-0 w-full z-50 pt-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto nav-pill rounded-2xl">
        <div className="grid grid-cols-3 items-center h-16 px-6">

          {/* Logo — Left */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src="/logo.png" alt="Plum Studio" width={36} height={36} className="rounded-full relative z-10" />
              {/* Logo glow ring */}
              <div className="absolute inset-0 rounded-full blur-md opacity-60"
                style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.6) 0%, transparent 70%)', animation: 'glow-pulse 3s ease-in-out infinite' }} />
            </div>
            <span className="font-pixel text-xl text-white tracking-wide hidden sm:block"
              style={{ textShadow: '0 0 16px rgba(139,92,246,0.5)' }}>
              Plum Studio
            </span>
          </div>

          {/* Links — Center */}
          <div className="hidden md:flex items-center justify-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href as any}
                className={`nav-link-btn ${isActive(link.href) ? 'active' : ''}`}
              >
                <span className="mr-1 opacity-70">{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions — Right */}
          <div className="flex items-center justify-end gap-3">
            {/* Language toggle */}
            <button
              onClick={toggleLanguage}
              className="font-pixel text-sm text-[#a78bfa] hover:text-white px-2 py-1 border border-[#6d28d9]/40 rounded-md transition-all hover:border-[#8b5cf6] hover:bg-[#6d28d9]/12 hover:shadow-[0_0_10px_rgba(109,40,217,0.2)]"
            >
              {locale === 'tr' ? 'EN' : 'TR'}
            </button>

            {session?.user ? (
              <Link
                href={"/profile" as any}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#6d28d9]/40 hover:border-[#8b5cf6] hover:bg-[#6d28d9]/12 hover:shadow-[0_0_14px_rgba(109,40,217,0.25)] transition-all group"
              >
                {session.user.image ? (
                  <img
                    src={session.user.image}
                    alt={session.user.name || 'User'}
                    width={28}
                    height={28}
                    className="rounded-full ring-2 ring-[#6d28d9]/50 group-hover:ring-[#8b5cf6] transition-all"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs text-white"
                    style={{ background: 'linear-gradient(135deg, #6d28d9, #8b5cf6)' }}>
                    {session.user.name?.[0] ?? '?'}
                  </div>
                )}
                <span className="text-sm text-white font-medium hidden sm:block max-w-[120px] truncate"
                  style={{ fontFamily: "'Exo 2', sans-serif" }}>
                  {session.user.name}
                </span>
              </Link>
            ) : (
              <Link href="/login" className="btn-primary">
                {t('login')}
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
