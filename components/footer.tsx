import { useTranslations } from 'next-intl';
import { Link } from '../i18n/routing';

export default function Footer() {
  const tNav = useTranslations('Navigation');
  const tFooter = useTranslations('Footer');

  return (
    <footer className="mt-auto relative z-10">
      {/* Glow separator line */}
      <div className="footer-glow-line" />

      <div className="bg-[#0a0910]/70 backdrop-blur-md border-t border-[#6d28d9]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <img src="/logo.png" alt="Plum Studio" className="w-6 h-6 rounded-full relative z-10" />
                <div className="absolute inset-0 rounded-full blur-sm"
                  style={{ background: 'rgba(139,92,246,0.5)' }} />
              </div>
              <span className="font-pixel text-sm tracking-wider"
                style={{ color: 'rgba(167,139,250,0.7)' }}>
                © {new Date().getFullYear()} Plum Studio
              </span>
            </div>

            {/* Links */}
            <div className="flex items-center gap-6 text-sm">
              <Link href="/store"
                className="font-pixel text-sm tracking-wider transition-all hover:text-[#a78bfa]"
                style={{ color: 'rgba(167,139,250,0.55)' }}>
                {tNav('store')}
              </Link>
              <Link href="/faq"
                className="font-pixel text-sm tracking-wider transition-all hover:text-[#a78bfa]"
                style={{ color: 'rgba(167,139,250,0.55)' }}>
                {tNav('faq')}
              </Link>
            </div>

            {/* Tagline */}
            <div className="flex items-center gap-2 text-xs"
              style={{ color: 'rgba(255,255,255,0.2)', fontFamily: "'Exo 2', sans-serif" }}>
              {tFooter('tagline')}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
