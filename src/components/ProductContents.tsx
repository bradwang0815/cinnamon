import { motion } from 'framer-motion';
import { Leaf, Package, TreePine } from 'lucide-react';
import { imageAlts, productContents, sectionTitles } from '../data/content';
import { useT } from '../hooks/useT';
import { ScrollReveal } from './ui/ScrollReveal';

const icons = [Leaf, Package, TreePine];

export function ProductContents() {
  const t = useT();

  return (
    <section className="relative overflow-hidden bg-cream-dark/50 py-20 md:py-28">
      <div className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-orange/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6">
        <ScrollReveal className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-orange md:text-4xl">
            {t(sectionTitles.productContents)}
          </h2>
        </ScrollReveal>

        <ScrollReveal className="mb-12">
          <div className="group relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-peach/50">
            <img
              src="/assets/ad-product-pack.jpg"
              alt={t(imageAlts.productPack)}
              className="aspect-[21/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cream/20 via-transparent to-green/10" />
          </div>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {productContents.map((item, i) => {
            const Icon = icons[i];
            return (
              <ScrollReveal key={i} delay={i * 0.12}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="h-full overflow-hidden rounded-2xl border border-peach bg-white shadow-md"
                >
                  <div className="h-1.5 bg-gradient-to-r from-orange via-peach to-green" />
                  <div className="p-6">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange/10 text-orange">
                      <Icon size={28} />
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-brown">{t(item.title)}</h3>
                    <p className="text-sm leading-relaxed text-brown/70">{t(item.description)}</p>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
