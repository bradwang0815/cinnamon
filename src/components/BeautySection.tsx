import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { beautyContent, imageAlts, sectionTitles } from '../data/content';
import { useT } from '../hooks/useT';
import { ScrollReveal } from './ui/ScrollReveal';

export function BeautySection() {
  const t = useT();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="animate-shimmer pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,130,58,0.12)_0%,_transparent_70%)]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <div className="group relative overflow-hidden rounded-3xl shadow-2xl ring-2 ring-peach/40">
              <img
                src="/assets/ad-beauty-wellness.jpg"
                alt={t(imageAlts.beauty)}
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-orange/20 via-transparent to-cream/10" />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.15}>
            <div className="text-center lg:text-left">
              <motion.div
                animate={prefersReducedMotion ? {} : { rotate: [0, 5, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-orange/15 text-orange lg:mx-0"
              >
                <Sparkles size={32} />
              </motion.div>

              <h2 className="mb-4 text-3xl font-bold text-brown md:text-4xl">
                {t(sectionTitles.beauty)}
              </h2>

              <p className="mb-6 text-lg leading-relaxed text-brown/80">{t(beautyContent.description)}</p>

              <div className="inline-flex flex-col items-center gap-1 rounded-full border border-peach bg-white/70 px-8 py-4 lg:items-start">
                <p className="font-script text-xl text-orange">{t(beautyContent.tagline)}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
