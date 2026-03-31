import { Link } from '../../i18n/routing';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 animate-fade-in-up">
      <div className="text-[10rem] font-bold leading-none text-transparent bg-clip-text bg-gradient-to-b from-brand-purple-light to-brand-purple/20">
        404
      </div>
      <h2 className="text-2xl font-bold text-white mt-4 mb-2">Page Not Found</h2>
      <p className="text-gray-400 mb-8 max-w-sm">The plugin, page, or resource you are looking for does not exist or has been moved.</p>
      
      <Link href="/" className="px-6 py-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all font-medium backdrop-blur-md border border-white/10">
        Return Home
      </Link>
    </div>
  );
}
