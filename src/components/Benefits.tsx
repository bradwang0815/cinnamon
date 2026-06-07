import { motion } from 'framer-motion';
import {
  Activity,
  Brain,
  Droplets,
  Flame,
  Heart,
  Leaf,
  Scale,
  Shield,
  Sparkles,
  Wind,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  benefitColumns,
  cinnamonBenefits,
  imageAlts,
  sectionTitles,
  teaBenefits,
} from '../data/content';
import { useT } from '../hooks/useT';
import { ScrollReveal } from './ui/ScrollReveal';

const teaIcons: LucideIcon[] = [Zap, Shield, Heart, Brain];
const cinnamonIcons: LucideIcon[] = [Leaf, Activity, Flame, Wind, Scale, Droplets];

function BenefitColumn({
  title,
  benefits,
  icons,
  accent,
}: {
  title: string;
  benefits: { en: string; ja: string }[];
  icons: LucideIcon[];
  accent: 'green' | 'orange';
}) {
  const t = useT();
  const accentClasses =
    accent === 'green'
      ? { bg: 'bg-green/10', text: 'text-green', border: 'border-green/20', gradient: 'from-green/5' }
      : {
          bg: 'bg-orange/10',
          text: 'text-orange',
          border: 'border-orange/20',
          gradient: 'from-orange/5',
        };

  return (
    <div
      className={`rounded-3xl border ${accentClasses.border} bg-gradient-to-br ${accentClasses.gradient} to-white/80 p-6 backdrop-blur-sm md:p-8`}
    >
      <div className="mb-8 flex items-center gap-3">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-full ${accentClasses.bg}`}
        >
          <Sparkles className={accentClasses.text} size={24} />
        </div>
        <h3 className={`text-2xl font-bold ${accentClasses.text}`}>{title}</h3>
      </div>

      <ul className="space-y-5">
        {benefits.map((benefit, i) => {
          const Icon = icons[i] ?? Sparkles;
          return (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex gap-4"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${accentClasses.bg}`}
              >
                <Icon className={accentClasses.text} size={18} />
              </div>
              <p className="font-medium leading-relaxed text-brown">{t(benefit)}</p>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

export function Benefits() {
  const t = useT();

  return (
    <section id="benefits" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal className="mb-8 text-center">
          <h2 className="mb-2 text-3xl font-bold text-brown md:text-4xl">
            {t(sectionTitles.benefits)}
          </h2>
          <p className="font-script text-xl text-orange italic">{t(sectionTitles.benefitsTagline)}</p>
        </ScrollReveal>

        <ScrollReveal className="mb-12">
          <div className="group relative overflow-hidden rounded-3xl shadow-xl">
            <img
              src="/assets/ad-benefits-nature.jpg"
              alt={t(imageAlts.benefits)}
              className="aspect-[21/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cream/60 via-transparent to-transparent" />
          </div>
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <BenefitColumn
              title={t(benefitColumns.tea)}
              benefits={teaBenefits}
              icons={teaIcons}
              accent="green"
            />
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.15}>
            <BenefitColumn
              title={t(benefitColumns.cinnamon)}
              benefits={cinnamonBenefits}
              icons={cinnamonIcons}
              accent="orange"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
