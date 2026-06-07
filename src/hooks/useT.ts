import { useLanguage, type Language } from '../context/LanguageContext';

export function useT() {
  const { lang } = useLanguage();
  return (text: Record<Language, string>) => text[lang];
}
