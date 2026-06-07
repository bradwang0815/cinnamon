import type { Language } from '../context/LanguageContext';

export const CONTACT_EMAIL = 'info@cinnamonhealth.com';

type L = Record<Language, string>;

export const navLinks: { href: string; label: L }[] = [
  { href: '#product', label: { en: 'Product', ja: '商品' } },
  { href: '#how-to-enjoy', label: { en: 'How to Enjoy', ja: '楽しみ方' } },
  { href: '#benefits', label: { en: 'Benefits', ja: '効能' } },
  { href: '#contact', label: { en: 'Contact', ja: 'お問い合わせ' } },
];

export const heroContent = {
  brand: 'Cinnamon Health',
  tagline: { en: 'for Healthy life...', ja: '健康な生活のために...' } satisfies L,
  title: {
    en: 'Ceylon Tea with Ceylon Cinnamon',
    ja: 'セイロンシナモン入りセイロンティー',
  } satisfies L,
  subtitle: {
    en: 'Tea with Cinnamon Stick',
    ja: 'シナモンスティック入りのお茶',
  } satisfies L,
  teaBags: { en: '5 TEA BAGS', ja: 'ティーバッグ 5個' } satisfies L,
  cta: { en: 'Discover More', ja: '詳しく見る' } satisfies L,
};

export const sectionTitles = {
  howToEnjoy: { en: 'How to Enjoy', ja: '使用説明書' } satisfies L,
  productContents: { en: "What's Inside Every Pack", ja: '各パックの内容' } satisfies L,
  benefits: { en: 'Health Benefits', ja: '健康への効能' } satisfies L,
  benefitsTagline: {
    en: 'Natural · Healthy · Sri Lankan',
    ja: 'ナチュラル · ヘルシー · スリランカ産',
  } satisfies L,
  beauty: {
    en: 'Supports Healthy Skin & Youthful Appearance',
    ja: '健康的な肌と若々しい外見をサポート',
  } satisfies L,
  trust: { en: 'Our Promise', ja: '私たちの約束' } satisfies L,
};

export const howToEnjoySteps: L[] = [
  {
    en: 'Soak the cinnamon stick in tea and eat it',
    ja: 'シナモンスティックをお茶に浸して食べる',
  },
  {
    en: 'Enjoy the cinnamon flavor while drinking tea',
    ja: 'お茶を飲みながらシナモンの風味を楽しむ',
  },
  {
    en: 'Will give you a fresh feeling and a healthy life',
    ja: 'あなたに新鮮な感覚と健康的な生活をもたらします',
  },
];

export const productContents: { title: L; description: L }[] = [
  {
    title: { en: 'Ceylon Tea Bag', ja: 'セイロンティーバッグ' },
    description: {
      en: 'Premium Ceylon black tea',
      ja: '上質なセイロンブラックティー',
    },
  },
  {
    title: { en: 'Ceylon Cinnamon Tea Bag', ja: 'シナモンティーバッグ' },
    description: {
      en: 'Infused with authentic Ceylon cinnamon',
      ja: '本物のセイロンシナモンを配合',
    },
  },
  {
    title: { en: '~1 inch Ceylon Cinnamon Stick', ja: '約1インチのセイロンシナモンスティック' },
    description: {
      en: 'Real cinnamon stick in every pack',
      ja: '各パックに本物のシナモンスティック',
    },
  },
];

export const teaBenefits: L[] = [
  { en: 'Gently boosts energy and alertness', ja: '穏やかにエネルギーと警戒心を高めます' },
  { en: 'Rich in antioxidants', ja: '抗酸化物質が豊富' },
  {
    en: 'Supports overall wellness and a balanced lifestyle',
    ja: '全体的な健康とバランスの取れたライフスタイルをサポート',
  },
  {
    en: 'Supports mental clarity, focus, and oral health',
    ja: '精神の明晰さ、集中力、口腔の健康をサポート',
  },
];

export const cinnamonBenefits: L[] = [
  {
    en: 'Maintains healthy body balance and supports natural cleansing',
    ja: '健康的な体のバランスを保ち、自然な浄化をサポート',
  },
  {
    en: 'Promotes healthy circulation and aids digestion',
    ja: '健康的な循環を促進し、消化を助けます',
  },
  {
    en: 'Provides comfort during cold conditions and supports weight management',
    ja: '寒い時期の快適さを提供し、体重管理をサポート',
  },
  {
    en: 'Reduces mucus-related discomfort and supports oral health',
    ja: '粘液関連の不快感を軽減し、口腔の健康をサポート',
  },
];

export const benefitColumns = {
  tea: { en: 'Ceylon Tea', ja: 'セイロンティー' } satisfies L,
  cinnamon: { en: 'Ceylon Cinnamon', ja: 'セイロンシナモン' } satisfies L,
};

export const beautyContent = {
  description: {
    en: 'Rich in antioxidants that enhance your natural glow and leave you looking refreshed and radiant.',
    ja: '抗酸化物質が豊富で、自然な輝きを高め、すっきりと輝く見た目をもたらします。',
  } satisfies L,
  tagline: {
    en: 'Natural · Healthy · Sri Lankan',
    ja: 'ナチュラル · ヘルシー · スリランカ産',
  } satisfies L,
};

export const trustBadges: { title: L; description: L }[] = [
  {
    title: { en: '100% NATURAL', ja: '100% ナチュラル' },
    description: {
      en: 'Pure, natural ingredients with no artificial additives',
      ja: '人工添加物のない純粋な天然素材',
    },
  },
  {
    title: { en: '100% CEYLON', ja: '100% セイロン' },
    description: {
      en: 'Authentic tea and cinnamon from Sri Lanka',
      ja: 'スリランカ産の本物のお茶とシナモン',
    },
  },
  {
    title: { en: 'Proudly Made in Sri Lanka', ja: 'スリランカ製' },
    description: {
      en: 'Crafted with pride in the heart of Ceylon',
      ja: 'セイロンの心で誇りを持って作られました',
    },
  },
];

export const ctaContent = {
  title: { en: 'Start Your Healthy Journey', ja: '健康的な旅を始めましょう' } satisfies L,
  subtitle: {
    en: 'Experience the natural goodness of Ceylon tea and cinnamon',
    ja: 'セイロンティーとシナモンの自然の恵みを体験してください',
  } satisfies L,
  button: { en: 'Inquire Now', ja: 'お問い合わせ' } satisfies L,
};

export const footerContent = {
  copyright: {
    en: 'All rights reserved.',
    ja: 'All rights reserved.',
  } satisfies L,
};

export const imageAlts = {
  howToEnjoy: {
    en: 'Cozy morning tea ritual with cinnamon stick',
    ja: 'シナモンスティックを使った朝のティータイム',
  } satisfies L,
  productPack: {
    en: 'Premium Ceylon tea and cinnamon pack contents',
    ja: 'プレミアムセイロンティーとシナモンのパック内容',
  } satisfies L,
  beauty: {
    en: 'Wellness and radiant beauty with Ceylon tea',
    ja: 'セイロンティーによるウェルネスと輝く美しさ',
  } satisfies L,
  benefits: {
    en: 'Natural Ceylon tea plantation and cinnamon',
    ja: '自然のセイロンティー農園とシナモン',
  } satisfies L,
};
