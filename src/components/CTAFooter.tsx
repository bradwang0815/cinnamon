import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { CONTACT_EMAIL, ctaContent } from '../data/content';
import { useT } from '../hooks/useT';
import { Logo } from './ui/Logo';
import { ScrollReveal } from './ui/ScrollReveal';

export function CTAFooter() {
  const t = useT();

  return (
    <footer id="contact" className="relative overflow-hidden">
      <section className="relative bg-green py-20 text-white md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(212,130,58,0.2)_0%,_transparent_50%)]" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <ScrollReveal>
            <h2 className="mb-3 text-3xl font-bold md:text-4xl">{t(ctaContent.title)}</h2>
            <p className="mb-10 text-lg opacity-85">{t(ctaContent.subtitle)}</p>

            <motion.a
              href={`mailto:${CONTACT_EMAIL}`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-12 items-center gap-3 rounded-full bg-orange px-10 py-4 text-lg font-semibold text-white shadow-xl transition-shadow hover:shadow-2xl"
            >
              <Mail size={22} />
              {t(ctaContent.button)}
            </motion.a>
            <p className="mt-4 text-sm opacity-60">{CONTACT_EMAIL}</p>
          </ScrollReveal>
        </div>
      </section>

      <div className="border-t border-peach/30 bg-cream py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-3">
            <Logo className="h-8 w-8" />
            <div>
              <p className="font-bold text-green">Cinnamon Health</p>
              <p className="font-script text-sm text-orange italic">for Healthy life...</p>
            </div>
          </div>
          <p className="text-sm text-brown/60">
            &copy; {new Date().getFullYear()} Cinnamon Health. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
