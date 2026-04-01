'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '../i18n/routing';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const locale = useLocale();
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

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
    <>
      <nav className="fixed top-0 w-full z-50 pt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto nav-pill rounded-2xl">
          <div className="grid grid-cols-3 items-center h-14 sm:h-16 px-4 sm:px-6">

            {/* Logo — Left */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="relative">
                <img src="/logo.png" alt="Plum Studio" width={32} height={32} className="rounded-full relative z-10 sm:w-9 sm:h-9" />
                <div className="absolute inset-0 rounded-full blur-md opacity-60"
                  style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.6) 0%, transparent 70%)', animation: 'glow-pulse 3s ease-in-out infinite' }} />
              </div>
              <span className="font-pixel text-base sm:text-xl text-white tracking-wide hidden sm:block"
                style={{ textShadow: '0 0 16px rgba(139,92,246,0.5)' }}>
                Plum Studio
              </span>
            </div>

            {/* Links — Center (desktop only) */}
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
            <div className="flex items-center justify-end gap-2 sm:gap-3">
              {/* Language toggle */}
              <button
                onClick={toggleLanguage}
                className="font-pixel text-sm text-[#a78bfa] hover:text-white px-2 py-1 border border-[#6d28d9]/40 rounded-md transition-all hover:border-[#8b5cf6] hover:bg-[#6d28d9]/12 hover:shadow-[0_0_10px_rgba(109,40,217,0.2)]"
              >
                {locale === 'tr' ? 'EN' : 'TR'}
              </button>

              {/* Profile / Login (desktop) */}
              <div className="hidden sm:flex items-center">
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

              {/* Hamburger (mobile/tablet) */}
              <button
                id="mobile-menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-lg border border-[#6d28d9]/40 hover:bg-[#6d28d9]/15 transition-all"
                aria-label="Toggle menu"
              >
                <span className={`block w-5 h-0.5 bg-[#a78bfa] transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`block w-5 h-0.5 bg-[#a78bfa] transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
                <span className={`block w-5 h-0.5 bg-[#a78bfa] transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile drawer overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        style={{ background: 'rgba(7,7,15,0.85)', backdropFilter: 'blur(4px)' }}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile drawer panel */}
      <div
        className={`fixed top-0 right-0 h-full w-72 z-50 md:hidden flex flex-col transition-transform duration-300 ease-out ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        style={{
          background: 'rgba(10,9,20,0.97)',
          borderLeft: '1px solid rgba(109,40,217,0.25)',
          boxShadow: '-8px 0 40px rgba(0,0,0,0.6)',
        }}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#6d28d9]/20">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Plum Studio" width={28} height={28} className="rounded-full" />
            <span className="font-pixel text-white tracking-wider" style={{ textShadow: '0 0 12px rgba(139,92,246,0.5)' }}>
              Plum Studio
            </span>
          </div>
          <button
            onClick={() => setMenuOpen(false)}
            className="text-[#a78bfa] hover:text-white text-xl leading-none w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#6d28d9]/20 transition-all"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        {/* Nav links */}
        <div className="flex flex-col gap-2 px-4 py-6 flex-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href as any}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-pixel text-base tracking-wide transition-all ${
                isActive(link.href)
                  ? 'bg-[#6d28d9]/20 text-[#a78bfa] border border-[#8b5cf6]/40'
                  : 'text-white/70 hover:bg-[#6d28d9]/12 hover:text-white border border-transparent hover:border-[#6d28d9]/30'
              }`}
            >
              <span className="text-lg">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>

        {/* Bottom area — auth + language */}
        <div className="px-4 py-5 border-t border-[#6d28d9]/20 space-y-3">
          {session?.user ? (
            <Link
              href={"/profile" as any}
              className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[#6d28d9]/30 hover:border-[#8b5cf6] hover:bg-[#6d28d9]/12 transition-all group w-full"
            >
              {session.user.image ? (
                <img
                  src={session.user.image}
                  alt={session.user.name || 'User'}
                  width={32}
                  height={32}
                  className="rounded-full ring-2 ring-[#6d28d9]/50"
                />
              ) : (
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm text-white"
                  style={{ background: 'linear-gradient(135deg, #6d28d9, #8b5cf6)' }}>
                  {session.user.name?.[0] ?? '?'}
                </div>
              )}
              <span className="text-sm text-white font-medium truncate max-w-[140px]"
                style={{ fontFamily: "'Exo 2', sans-serif" }}>
                {session.user.name}
              </span>
            </Link>
          ) : (
            <Link href="/login" className="btn-primary w-full text-center block">
              {t('login')}
            </Link>
          )}

          <button
            onClick={toggleLanguage}
            className="w-full font-pixel text-sm text-[#a78bfa] hover:text-white py-2.5 border border-[#6d28d9]/40 rounded-xl transition-all hover:border-[#8b5cf6] hover:bg-[#6d28d9]/12"
          >
            {locale === 'tr' ? '🌐 Switch to EN' : '🌐 TR\'ye Geç'}
          </button>
        </div>
      </div>
    </>
  );
}
