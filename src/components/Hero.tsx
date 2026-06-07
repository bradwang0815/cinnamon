import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { heroContent } from '../data/content';
import { useT } from '../hooks/useT';
import { FloatingTag } from './ui/FloatingTag';
import { Logo } from './ui/Logo';
import { SteamEffect } from './ui/SteamEffect';
import { staggerContainer, staggerItem } from './ui/ScrollReveal';

export function Hero() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  return (
    <section
      id="product"
      ref={ref}
      className="relative min-h-screen overflow-hidden pt-24 pb-16 md:pt-28"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-green/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
        >
          <div className="order-2 lg:order-1">
            <motion.div variants={staggerItem} className="mb-6 flex items-center gap-3">
              <Logo className="h-12 w-12" />
              <div>
                <h2 className="text-2xl font-bold text-green md:text-3xl">{heroContent.brand}</h2>
                <p className="font-script text-lg text-orange italic">{t(heroContent.tagline)}</p>
              </div>
            </motion.div>

            <motion.p
              variants={staggerItem}
              className="font-script mb-2 text-3xl text-orange md:text-4xl"
            >
              {t(heroContent.subtitle)}
            </motion.p>

            <motion.h1
              variants={staggerItem}
              className="mb-8 text-4xl font-bold leading-tight text-brown md:text-5xl lg:text-6xl"
            >
              {t(heroContent.title)}
            </motion.h1>

            <motion.div variants={staggerItem}>
              <a
                href="#how-to-enjoy"
                className="inline-flex min-h-12 items-center rounded-full bg-orange px-8 py-3 text-base font-semibold text-white shadow-lg transition-all hover:bg-orange-light hover:shadow-xl hover:-translate-y-0.5"
              >
                {t(heroContent.cta)}
              </a>
            </motion.div>
          </div>

          <motion.div variants={staggerItem} className="relative order-1 lg:order-2">
            <div className="relative mx-auto max-w-md">
              <div className="rounded-[2rem] border-4 border-orange/40 bg-cream p-4 shadow-2xl md:p-6">
                <motion.div style={{ y: imageY, scale: imageScale }} className="relative">
                  <img
                    src="/assets/hero-tea-cup.png"
                    alt="Cup of Ceylon tea with cinnamon sticks"
                    className="w-full rounded-2xl object-contain"
                  />
                  <SteamEffect />
                </motion.div>
              </div>
              <FloatingTag label={t(heroContent.teaBags)} />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
