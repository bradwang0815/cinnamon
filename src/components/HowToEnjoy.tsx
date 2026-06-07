import { motion } from 'framer-motion';
import { Coffee, Heart, Sparkles } from 'lucide-react';
import { howToEnjoySteps, imageAlts, sectionTitles } from '../data/content';
import { useT } from '../hooks/useT';
import { ScrollReveal } from './ui/ScrollReveal';

const stepIcons = [Coffee, Heart, Sparkles];

export function HowToEnjoy() {
  const t = useT();

  return (
    <section id="how-to-enjoy" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-green md:text-4xl">{t(sectionTitles.howToEnjoy)}</h2>
        </ScrollReveal>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <div className="rounded-3xl border-2 border-dashed border-peach bg-white/70 p-6 shadow-lg backdrop-blur-sm md:p-8">
              <div className="space-y-6">
                {howToEnjoySteps.map((step, i) => {
                  const Icon = stepIcons[i];
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15, duration: 0.6 }}
                      className="flex gap-4"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green/10 text-green">
                        <Icon size={22} />
                      </div>
                      <p className="text-lg font-semibold leading-relaxed text-brown">{t(step)}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.2}>
            <div className="group relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="/assets/ad-how-to-enjoy.jpg"
                alt={t(imageAlts.howToEnjoy)}
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brown/30 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-script text-2xl text-white drop-shadow-md md:text-3xl">
                  {t(sectionTitles.howToEnjoy)}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
