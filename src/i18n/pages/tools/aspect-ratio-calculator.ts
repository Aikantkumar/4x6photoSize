import type { Lang } from '../../../ui';

export interface ToolCopy {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    twitterTitle: string;
    twitterDescription: string;
  };
  eyebrow: string;
  heading: string;
}

export const dict: Record<Lang, ToolCopy> = {
  en: {
    meta: {
      title: 'Aspect Ratio Calculator — Reduce Dimensions to Simplest Ratio | PrecisionPrint',
      description: 'Free online aspect ratio calculator. Instantly reduce arbitrary dimensions to simplest integer ratios with ratio lock. Supports 1920x1080 to 16:9 and more.',
      ogTitle: 'Aspect Ratio Calculator — Reduce Dimensions to Simplest Ratio | PrecisionPrint',
      ogDescription: 'Aspect ratio calculator for reducing dimensions to simplest integer ratios with ratio lock.',
      twitterTitle: 'Aspect Ratio Calculator — Reduce Dimensions to Simplest Ratio | PrecisionPrint',
      twitterDescription: 'Free online aspect ratio calculator with ratio lock.',
    },
    eyebrow: 'ASPECT RATIO CALCULATOR',
    heading: 'Aspect Ratio Calculator — Ratio Lock',
  },
  es: {
    meta: {
      title: 'Calculadora de Proporción — Reducir Dimensiones a la Relación Más Simple | PrecisiónPrint',
      description: 'Calculadora de proporción gratuita online. Reduce dimensiones arbitrarias a la relación entera más simple con bloqueo de proporción.',
      ogTitle: 'Calculadora de Proporción — Relación Más Simple | PrecisiónPrint',
      ogDescription: 'Calculadora de proporción para reducir dimensiones a la relación entera más simple.',
      twitterTitle: 'Calculadora de Proporción — Relación Más Simple | PrecisiónPrint',
      twitterDescription: 'Calculadora de proporción gratuita online con bloqueo de proporción.',
    },
    eyebrow: 'CALCULADORA DE PROPORCIÓN',
    heading: 'Calculadora de Proporción — Bloqueo de Proporción',
  },
  ja: {
    meta: {
      title: 'アスペクト比計算機 — 寸法を最小整数比に約分 | 精密プリント',
      description: '任意の寸法を最小整数比に瞬時に約分する無料オンラインアスペクト比計算機。比率ロック機能付き。',
      ogTitle: 'アスペクト比計算機 — 最小整数比 | 精密プリント',
      ogDescription: '寸法を最小整数比に約分するアスペクト比計算機。',
      twitterTitle: 'アスペクト比計算機 — 最小整数比 | 精密プリント',
      twitterDescription: '無料オンラインアスペクト比計算機。比率ロック機能付き。',
    },
    eyebrow: 'アスペクト比計算機',
    heading: 'アスペクト比計算機 — 比率ロック',
  },
  zh: {
    meta: {
      title: '宽高比计算器 — 将尺寸约分为最简单整数比 | 精准印艺',
      description: '将任意尺寸瞬间约分为最简单整数比的免费在线宽高比计算器，带比例锁定功能。',
      ogTitle: '宽高比计算器 — 最简单整数比 | 精准印艺',
      ogDescription: '将尺寸约分为最简单整数比的宽高比计算器。',
      twitterTitle: '宽高比计算器 — 最简单整数比 | 精准印艺',
      twitterDescription: '免费在线宽高比计算器，带比例锁定功能。',
    },
    eyebrow: '宽高比计算器',
    heading: '宽高比计算器 — 比例锁定',
  },
  fr: {
    meta: {
      title: 'Calculateur de Ratio d’Aspect — Réduire les Dimensions au Ratio le Plus Simple | PrécisionPrint',
      description: 'Calculateur de ratio d’aspect gratuit en ligne. Réduit instantanément des dimensions arbitraires aux ratios entiers les plus simples avec verrouillage de proportion.',
      ogTitle: 'Calculateur de Ratio d’Aspect — Ratio le Plus Simple | PrécisionPrint',
      ogDescription: 'Calculateur de ratio d’aspect pour réduire les dimensions aux ratios entiers les plus simples.',
      twitterTitle: 'Calculateur de Ratio d’Aspect — Ratio le Plus Simple | PrécisionPrint',
      twitterDescription: 'Calculateur de ratio d’aspect gratuit en ligne.',
    },
    eyebrow: 'CALCULATEUR RATIO D’ASPECT',
    heading: 'Calculateur de Ratio d’Aspect — Verrouillage de Proportion',
  },
  de: {
    meta: {
      title: 'Seitenverhältnis-Rechner — Maße auf Einfachstes Verhältnis Reduzieren | PräzisionPrint',
      description: 'Kostenloser Online-Seitenverhältnis-Rechner. Reduziert beliebige Maße sofort auf das einfachste Ganzzahl-Verhältnis mit Verhältnis-Sperre.',
      ogTitle: 'Seitenverhältnis-Rechner — Einfachstes Verhältnis | PräzisionPrint',
      ogDescription: 'Seitenverhältnis-Rechner zur Reduzierung von Maßen auf das einfachste Ganzzahl-Verhältnis.',
      twitterTitle: 'Seitenverhältnis-Rechner — Einfachstes Verhältnis | PräzisionPrint',
      twitterDescription: 'Kostenloser Online-Seitenverhältnis-Rechner.',
    },
    eyebrow: 'SEITENVERHÄLTNIS-RECHNER',
    heading: 'Seitenverhältnis-Rechner — Verhältnis-Sperre',
  },
  pt: {
    meta: {
      title: 'Calculadora de Proporção — Reduzir Dimensões para a Proporção Mais Simples | PrecisãoPrint',
      description: 'Calculadora de proporção gratuita online. Reduz dimensões arbitrárias instantaneamente para a proporção inteira mais simples com bloqueio de proporção.',
      ogTitle: 'Calculadora de Proporção — Proporção Mais Simples | PrecisãoPrint',
      ogDescription: 'Calculadora de proporção para reduzir dimensões para a proporção inteira mais simples.',
      twitterTitle: 'Calculadora de Proporção — Proporção Mais Simples | PrecisãoPrint',
      twitterDescription: 'Calculadora de proporção gratuita online.',
    },
    eyebrow: 'CALCULADORA DE PROPORÇÃO',
    heading: 'Calculadora de Proporção — Bloqueio de Proporção',
  },
  ko: {
    meta: {
      title: '화면비 계산기 — 차원을 가장 간단한 정수 비율로 축소 | 정밀프린트',
      description: '임의의 차원을 가장 간단한 정수 비율로 즉시 축소하는 무료 온라인 화면비 계산기입니다. 비율 고정 기능 포함.',
      ogTitle: '화면비 계산기 — 가장 간단한 정수 비율 | 정밀프린트',
      ogDescription: '차원을 가장 간단한 정수 비율로 축소하는 화면비 계산기.',
      twitterTitle: '화면비 계산기 — 가장 간단한 정수 비율 | 정밀프린트',
      twitterDescription: '무료 온라인 화면비 계산기.',
    },
    eyebrow: '화면비 계산기',
    heading: '화면비 계산기 — 비율 고정',
  },
  it: {
    meta: {
      title: 'Calcolatore Proporzioni — Riduci Dimensioni al Rapporto più Semplice | PrecisionePrint',
      description: 'Calcolatore di proporzioni gratuito online. Riduce dimensioni arbitrarie istantaneamente al rapporto intero più semplice con blocco proporzione.',
      ogTitle: 'Calcolatore Proporzioni — Rapporto più Semplice | PrecisionePrint',
      ogDescription: 'Calcolatore di proporzioni per ridurre dimensioni al rapporto intero più semplice.',
      twitterTitle: 'Calcolatore Proporzioni — Rapporto più Semplice | PrecisionePrint',
      twitterDescription: 'Calcolatore di proporzioni gratuito online.',
    },
    eyebrow: 'CALCOLATORE PROPORZIONI',
    heading: 'Calcolatore Proporzioni — Blocco Proporzione',
  },
};
