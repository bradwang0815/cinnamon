import { useLanguage } from '../../context/LanguageContext';

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      className={`inline-flex items-center gap-1 rounded-full border border-peach bg-white/80 px-3 py-1.5 text-xs font-semibold text-brown shadow-sm transition-all hover:border-orange/40 hover:bg-peach-light/50 ${className}`}
      aria-label={lang === 'en' ? 'Switch to Japanese' : 'Switch to English'}
    >
      <span className={lang === 'en' ? 'text-green' : 'text-brown/50'}>EN</span>
      <span className="text-brown/30">|</span>
      <span className={lang === 'ja' ? 'text-green font-jp' : 'text-brown/50 font-jp'}>JP</span>
    </button>
  );
}
