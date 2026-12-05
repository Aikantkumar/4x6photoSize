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
      title: 'Compare Sizes — Side-by-Side Visual Scale Comparator | PrecisionPrint',
      description: 'Free online size comparison tool. Compare paper, screen, print, and photo formats side by side with proportional visual scale. 100% private in-browser.',
      ogTitle: 'Compare Sizes — Side-by-Side Visual Scale Comparator | PrecisionPrint',
      ogDescription: 'Compare sizes side by side with proportional visual scale. Paper, screen, print, and photo formats.',
      twitterTitle: 'Compare Sizes — Side-by-Side Visual Scale Comparator | PrecisionPrint',
      twitterDescription: 'Free online size comparator. Compare paper, screen, print and photo formats side by side.',
    },
    eyebrow: 'COMPARE SIZES',
    heading: 'Compare Sizes — Visual Scale Comparator',
  },
  es: {
    meta: {
      title: 'Comparar Tamaños — Comparador Visual de Escala Lado a Lado | PrecisiónPrint',
      description: 'Herramienta gratuita de comparación de tamaños online. Compara formatos de papel, pantalla, impresión y foto lado a lado con escala visual proporcional.',
      ogTitle: 'Comparar Tamaños — Comparador Visual de Escala | PrecisiónPrint',
      ogDescription: 'Compara tamaños lado a lado con escala visual proporcional.',
      twitterTitle: 'Comparar Tamaños — Comparador Visual de Escala | PrecisiónPrint',
      twitterDescription: 'Comparador de tamaños online gratuito. Compara formatos lado a lado.',
    },
    eyebrow: 'COMPARAR TAMAÑOS',
    heading: 'Comparar Tamaños — Comparador de Escala Visual',
  },
  ja: {
    meta: {
      title: 'サイズ比較 — サイドバイサイド視覚スケール比較ツール | 精密プリント',
      description: '用紙、画面、印刷、写真フォーマットを並べて比較する無料オンラインサイズ比較ツール。',
      ogTitle: 'サイズ比較 — 視覚スケール比較ツール | 精密プリント',
      ogDescription: 'サイズを並べて比例スケールで比較。用紙、画面、印刷、写真フォーマット。',
      twitterTitle: 'サイズ比較 — 視覚スケール比較ツール | 精密プリント',
      twitterDescription: '無料オンラインサイズ比較ツール。フォーマットを並べて比較。',
    },
    eyebrow: 'サイズ比較',
    heading: 'サイズ比較 — 視覚スケール比較ツール',
  },
  zh: {
    meta: {
      title: '尺寸对比 — 并排视觉比例对比工具 | 精准印艺',
      description: '免费在线尺寸对比工具。并排比较纸张、屏幕、印刷和照片格式，带有比例视觉对比。',
      ogTitle: '尺寸对比 — 并排视觉比例对比 | 精准印艺',
      ogDescription: '并排比较尺寸，带比例视觉对比。纸张、屏幕、印刷、照片格式。',
      twitterTitle: '尺寸对比 — 并排视觉比例对比 | 精准印艺',
      twitterDescription: '免费在线尺寸对比工具。并排比较各种格式。',
    },
    eyebrow: '尺寸对比',
    heading: '尺寸对比 — 视觉比例对比工具',
  },
  fr: {
    meta: {
      title: 'Comparer les Tailles — Comparateur d’Échelle Visuel Côté à Côté | PrécisionPrint',
      description: 'Outil gratuit de comparaison de tailles en ligne. Comparez les formats papier, écran, impression et photo côte à côte avec une échelle visuelle proportionnelle.',
      ogTitle: 'Comparer les Tailles — Comparateur d’Échelle Visuel | PrécisionPrint',
      ogDescription: 'Comparez les tailles côte à côte avec une échelle visuelle proportionnelle.',
      twitterTitle: 'Comparer les Tailles — Comparateur d’Échelle Visuel | PrécisionPrint',
      twitterDescription: 'Comparateur de tailles en ligne gratuit. Comparez les formats côte à côte.',
    },
    eyebrow: 'COMPARER LES TAILLES',
    heading: 'Comparer les Tailles — Comparateur d’Échelle Visuel',
  },
  de: {
    meta: {
      title: 'Formate Vergleichen — Seiten-by-Seiten-Visueller Skalenvergleich | PräzisionPrint',
      description: 'Kostenloses Online-Größevergleich-Tool. Vergleichen Sie Papier-, Bildschirm-, Druck- und Fotoformate nebeneinander mit proportionaler visueller Skala.',
      ogTitle: 'Formate Vergleichen — Visueller Skalenvergleich | PräzisionPrint',
      ogDescription: 'Vergleichen Sie Formate nebeneinander mit proportionaler visueller Skala.',
      twitterTitle: 'Formate Vergleichen — Visueller Skalenvergleich | PräzisionPrint',
      twitterDescription: 'Kostenloses Online-Größevergleich-Tool. Vergleichen Sie Formate nebeneinander.',
    },
    eyebrow: 'FORMATE VERGLEICHEN',
    heading: 'Formate Vergleichen — Visueller Skalenvergleich',
  },
  pt: {
    meta: {
      title: 'Comparar Tamanhos — Comparador de Escala Visual Lado a Lado | PrecisãoPrint',
      description: 'Ferramenta gratuita de comparação de tamanhos online. Compare formatos de papel, tela, impressão e foto lado a lado com escala visual proporcional.',
      ogTitle: 'Comparar Tamanhos — Comparador de Escala Visual | PrecisãoPrint',
      ogDescription: 'Compare tamanhos lado a lado com escala visual proporcional.',
      twitterTitle: 'Comparar Tamanhos — Comparador de Escala Visual | PrecisãoPrint',
      twitterDescription: 'Comparador de tamanhos online gratuito. Compare formatos lado a lado.',
    },
    eyebrow: 'COMPARAR TAMANHOS',
    heading: 'Comparar Tamanhos — Comparador de Escala Visual',
  },
  ko: {
    meta: {
      title: '크기 비교기 — 나란히 시각적 비율 비교 도구 | 정밀프린트',
      description: '종이, 화면, 인쇄, 사진 형식을 나란히 비교하는 무료 온라인 크기 비교 도구입니다.',
      ogTitle: '크기 비교기 — 시각적 비율 비교 도구 | 정밀프린트',
      ogDescription: '크기를 나란히 비교하여 비율 시각적 비교를 수행합니다.',
      twitterTitle: '크기 비교기 — 시각적 비율 비교 도구 | 정밀프린트',
      twitterDescription: '무료 온라인 크기 비교 도구. 형식을 나란히 비교하세요.',
    },
    eyebrow: '크기 비교기',
    heading: '크기 비교기 — 시각적 비율 비교 도구',
  },
  it: {
    meta: {
      title: 'Confronta Formati — Comparatore di Scala Visiva Affiancato | PrecisionePrint',
      description: 'Strumento gratuito di confronto formati online. Confronta formati carta, schermo, stampa e foto affiancati con scala visuale proporzionale.',
      ogTitle: 'Confronta Formati — Comparatore di Scala Visiva | PrecisionePrint',
      ogDescription: 'Confronta formati affiancati con scala visuale proporzionale.',
      twitterTitle: 'Confronta Formati — Comparatore di Scala Visiva | PrecisionePrint',
      twitterDescription: 'Strumento gratuito di confronto formati online. Confronta formati affiancati.',
    },
    eyebrow: 'CONFRONTA FORMATI',
    heading: 'Confronta Formati — Comparatore di Scala Visiva',
  },
};
