'use client';

import { signIn } from "next-auth/react";
import { useLocale } from "next-intl";

export default function LoginPage() {
  const locale = useLocale();
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center animate-fade-in-up">
      <div className="glass-panel p-8 md:p-12 rounded-3xl w-full max-w-md text-center border-t border-brand-purple/30 relative overflow-hidden">
        {/* Glow effect back */}
        <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-brand-purple/20 via-transparent to-transparent opacity-50 z-[-1]"></div>
        
        <div className="w-16 h-16 rounded-full bg-brand-purple mx-auto flex items-center justify-center shadow-[0_0_20px_rgba(78,57,169,0.7)] mb-6">
          <span className="text-white text-2xl">🔐</span>
        </div>
        
        <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
        <p className="text-gray-400 mb-8">Sign in with Discord to access your purchases and profile.</p>

        <button 
          onClick={() => signIn('discord', { callbackUrl: `/${locale}/profile` })}
          className="w-full py-3.5 px-4 bg-[#5865F2] hover:bg-[#4752C4] text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-[#5865f2]/50 flex items-center justify-center gap-3"
        >
          <svg className="w-6 h-6" viewBox="0 0 127.14 96.36" fill="currentColor">
            <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.31,60,73.31,53s5-12.74,11.43-12.74S96.2,46,96.12,53,91.08,65.69,84.69,65.69Z"/>
          </svg>
          Login with Discord
        </button>

        <p className="mt-6 text-xs text-gray-500">
          We don't read your messages. We only access your basic Discord identity to connect it to your Plum Studio account.
        </p>
      </div>
    </div>
  );
}
