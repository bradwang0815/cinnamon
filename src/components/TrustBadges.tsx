import { motion } from 'framer-motion';
import { Leaf, MapPin } from 'lucide-react';
import { sectionTitles, trustBadges } from '../data/content';
import { useT } from '../hooks/useT';
import { ScrollReveal } from './ui/ScrollReveal';

function CeylonIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#8B1A1A" />
      <path d="M24 10c-2 6-2 12 0 18 2-4 4-8 4-12 0-2-1-4-4-6z" fill="#D4AF37" />
      <rect x="20" y="28" width="8" height="10" rx="1" fill="#D4AF37" />
    </svg>
  );
}

function BadgeIcon({ index }: { index: number }) {
  if (index === 1) return <CeylonIcon />;
  if (index === 2) return <MapPin size={32} />;
  return <Leaf size={32} />;
}

export function TrustBadges() {
  const t = useT();

  return (
    <section className="bg-cream-dark/50 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-green md:text-4xl">{t(sectionTitles.trust)}</h2>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {trustBadges.map((badge, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ scale: 1.05, y: -4 }}
                className="group relative flex h-full flex-col items-center rounded-2xl border border-peach bg-white p-8 text-center shadow-md"
              >
                <span className="animate-pulse-ring absolute inset-0 rounded-2xl border-2 border-green/20 opacity-0 group-hover:opacity-100" />
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green/10 text-green">
                  <BadgeIcon index={i} />
                </div>
                <h3 className="mb-3 text-lg font-bold text-brown">{t(badge.title)}</h3>
                <p className="text-sm leading-relaxed text-brown/70">{t(badge.description)}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
