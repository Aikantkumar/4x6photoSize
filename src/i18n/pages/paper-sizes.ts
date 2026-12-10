import type { Lang } from '../ui';

export interface PaperSizesCopy {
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
  introHtml: string;
  isoSeries: string;
  ansiSeries: string;
  archSeries: string;
  envelopeSeries: string;
  filterAll: string;
  filterIsoA: string;
  filterIsoB: string;
  filterAnsi: string;
  filterArch: string;
  filterEnvelope: string;
  searchPlaceholder: string;
  tableHeaders: {
    name: string;
    tag: string;
    mm: string;
    cm: string;
    inches: string;
    ratio: string;
    area: string;
    weight: string;
    useCases: string;
  };
  ctaEyebrow: string;
  ctaHeading: string;
  ctaButton: string;
}

export const dict: Record<Lang, PaperSizesCopy> = {
  en: {
    meta: {
      title: 'Paper Sizes Reference — ISO 216, ANSI, ARCH & Envelopes — 4x6photosize',
      description: 'Complete paper size reference guide: ISO 216 A-series (A0-A10), B-series, ANSI/ASME, ARCH, and envelope sizes. Includes dimensions in mm, cm, inches, pixels at 300 DPI, area, and weight facts.',
      ogTitle: 'Paper Sizes Reference — 4x6photosize',
      ogDescription: 'ISO 216, ANSI, ARCH paper sizes and envelope standards with mm, cm, inches, pixels, area and weight information.',
      twitterTitle: 'Paper Sizes Reference — 4x6photosize',
      twitterDescription: 'Paper size reference: ISO A-series, B-series, ANSI, ARCH and envelopes with dimensions in mm, cm, inches and pixels.',
    },
    eyebrow: 'PAPER SIZES',
    heading: 'PAPER SIZES & STANDARD DIMENSIONS',
    introHtml:
      'A complete reference for international and national paper size standards. From ISO 216 A-series (A0–A10) and B-series to ANSI/ASME, ARCH architectural sizes, and C-series envelopes — with exact dimensions in mm, cm, inches, and pixels at 300 DPI.',
    isoSeries: 'ISO SERIES',
    ansiSeries: 'ANSI SERIES',
    archSeries: 'ARCH SERIES',
    envelopeSeries: 'ENVELOPE SERIES',
    filterAll: 'ALL',
    filterIsoA: 'ISO A-SERIES',
    filterIsoB: 'ISO B-SERIES',
    filterAnsi: 'ANSI / ASME',
    filterArch: 'ARCH',
    filterEnvelope: 'ENVELOPES',
    searchPlaceholder: 'Search paper sizes...',
    tableHeaders: {
      name: 'PAPER SIZE',
      tag: 'STANDARD',
      mm: 'MM',
      cm: 'CM',
      inches: 'INCHES',
      ratio: 'ASPECT RATIO',
      area: 'AREA',
      weight: 'WEIGHT (80 GSM)',
      useCases: 'USE CASES',
    },
    ctaEyebrow: 'READY TO PRINT?',
    ctaHeading: 'START YOUR PAPER PROJECT',
    ctaButton: 'USE PRINT BLEED CALCULATOR',
  },
  es: {
    meta: {
      title: 'Referencia de Tamaños de Papel — ISO 216, ANSI, ARCH y Sobres — 4x6photosize',
      description: 'Guía de referencia completa de tamaños de papel: ISO 216 serie A (A0-A10), serie B, ANSI/ASME, ARCH y tamaños de sobre.',
      ogTitle: 'Referencia de Tamaños de Papel — 4x6photosize',
      ogDescription: 'Estándares de papel ISO 216, ANSI, ARCH y sobres con dimensiones en mm, cm, pulgadas, píxeles, área y peso.',
      twitterTitle: 'Referencia de Tamaños de Papel — 4x6photosize',
      twitterDescription: 'Referencia de tamaños de papel: serie A ISO, serie B, ANSI, ARCH y sobres.',
    },
    eyebrow: 'TAMAÑOS DE PAPEL',
    heading: 'TAMAÑOS DE PAPEL Y DIMENSIONES ESTÁNDAR',
    introHtml:
      'Referencia completa para estándares internacionales y nacionales de tamaños de papel.',
    isoSeries: 'SERIE ISO',
    ansiSeries: 'SERIE ANSI',
    archSeries: 'SERIE ARCH',
    envelopeSeries: 'SOBRES',
    filterAll: 'TODO',
    filterIsoA: 'ISO SERIE A',
    filterIsoB: 'ISO SERIE B',
    filterAnsi: 'ANSI / ASME',
    filterArch: 'ARCH',
    filterEnvelope: 'SOBRES',
    searchPlaceholder: 'Buscar tamaños de papel...',
    tableHeaders: {
      name: 'TAMAÑO DE PAPEL',
      tag: 'ESTÁNDAR',
      mm: 'MM',
      cm: 'CM',
      inches: 'PULGADAS',
      ratio: 'RELACIÓN DE ASPECTO',
      area: 'ÁREA',
      weight: 'PESO (80 GSM)',
      useCases: 'CASOS DE USO',
    },
    ctaEyebrow: '¿LISTO PARA IMPRIMIR?',
    ctaHeading: 'INICIA TU PROYECTO DE PAPEL',
    ctaButton: 'USAR CALCULADORA DE SANGRADO',
  },
  ja: {
    meta: {
      title: '用紙サイズリファレンス — ISO 216, ANSI, ARCH, 封筒 — 4x6photosize',
      description: '用紙サイズの完全リファレンスガイド: ISO 216 Aシリーズ (A0-A10), Bシリーズ, ANSI/ASME, ARCH, 封筒サイズ.',
      ogTitle: '用紙サイズリファレンス — 4x6photosize',
      ogDescription: 'ISO 216, ANSI, ARCH 用紙サイズと封筒規格. ミリメートル, センチメートル, インチ, ピクセル, 面積, 重量.',
      twitterTitle: '用紙サイズリファレンス — 4x6photosize',
      twitterDescription: '用紙サイズリファレンス: ISO Aシリーズ, Bシリーズ, ANSI, ARCH 封筒.',
    },
    eyebrow: '用紙サイズ',
    heading: '用紙サイズと標準寸法',
    introHtml:
      '国際・国内用紙サイズ規格の完全リファレンス。ISO 216 Aシリーズ (A0–A10), Bシリーズ, ANSI/ASME, ARCH 建築サイズ, Cシリーズ封筒.',
    isoSeries: 'ISO シリーズ',
    ansiSeries: 'ANSI シリーズ',
    archSeries: 'ARCH シリーズ',
    envelopeSeries: '封筒シリーズ',
    filterAll: 'すべて',
    filterIsoA: 'ISO Aシリーズ',
    filterIsoB: 'ISO Bシリーズ',
    filterAnsi: 'ANSI / ASME',
    filterArch: 'ARCH',
    filterEnvelope: '封筒',
    searchPlaceholder: '用紙サイズを検索...',
    tableHeaders: {
      name: '用紙サイズ',
      tag: '規格',
      mm: 'mm',
      cm: 'cm',
      inches: 'インチ',
      ratio: 'アスペクト比',
      area: '面積',
      weight: '重量 (80 gsm)',
      useCases: '用途',
    },
    ctaEyebrow: '印刷の準備はできていますか？',
    ctaHeading: '用紙プロジェクトを開始',
    ctaButton: '塗り足し計算機を使用',
  },
  zh: {
    meta: {
      title: '纸张尺寸参考 — ISO 216, ANSI, ARCH & 信封 — 4x6photosize',
      description: '纸张尺寸完整参考指南：ISO 216 A系列 (A0-A10), B系列, ANSI/ASME, ARCH 和信封尺寸。',
      ogTitle: '纸张尺寸参考 — 4x6photosize',
      ogDescription: 'ISO 216, ANSI, ARCH 纸张尺寸和信封标准，mm, cm, 英寸, 像素, 面积, 重量.',
      twitterTitle: '纸张尺寸参考 — 4x6photosize',
      twitterDescription: '纸张尺寸参考: ISO A系列, B系列, ANSI, ARCH 信封.',
    },
    eyebrow: '纸张尺寸',
    heading: '纸张尺寸与标准尺寸',
    introHtml:
      '国际和国家纸张尺寸标准的完整参考。',
    isoSeries: 'ISO 系列',
    ansiSeries: 'ANSI 系列',
    archSeries: 'ARCH 系列',
    envelopeSeries: '信封系列',
    filterAll: '全部',
    filterIsoA: 'ISO A系列',
    filterIsoB: 'ISO B系列',
    filterAnsi: 'ANSI / ASME',
    filterArch: 'ARCH',
    filterEnvelope: '信封',
    searchPlaceholder: '搜索纸张尺寸...',
    tableHeaders: {
      name: '纸张尺寸',
      tag: '标准',
      mm: '毫米',
      cm: '厘米',
      inches: '英寸',
      ratio: '宽高比',
      area: '面积',
      weight: '重量 (80 gsm)',
      useCases: '用途',
    },
    ctaEyebrow: '准备好印刷了吗？',
    ctaHeading: '开始您的纸张项目',
    ctaButton: '使用印前出血计算器',
  },
  fr: {
    meta: {
      title: 'Référence des Formats Papier — ISO 216, ANSI, ARCH & Enveloppes — 4x6photosize',
      description: 'Guide de référence complet des formats papier : ISO 216 série A (A0-A10), série B, ANSI/ASME, ARCH et formats d’enveloppes.',
      ogTitle: 'Référence des Formats Papier — 4x6photosize',
      ogDescription: 'Standards de papier ISO 216, ANSI, ARCH et enveloppes avec dimensions en mm, cm, pouces, pixels, surface et poids.',
      twitterTitle: 'Référence des Formats Papier — 4x6photosize',
      twitterDescription: 'Référence des formats papier : série A ISO, série B, ANSI, ARCH et enveloppes.',
    },
    eyebrow: 'FORMATS PAPIER',
    heading: 'Formats Papier et Dimensions Standard',
    introHtml:
      'Guide de référence complet des standards internationaux et nationaux de formats papier.',
    isoSeries: 'SÉRIE ISO',
    ansiSeries: 'SÉRIE ANSI',
    archSeries: 'SÉRIE ARCH',
    envelopeSeries: 'ENVELOPPES',
    filterAll: 'TOUT',
    filterIsoA: 'ISO SÉRIE A',
    filterIsoB: 'ISO SÉRIE B',
    filterAnsi: 'ANSI / ASME',
    filterArch: 'ARCH',
    filterEnvelope: 'ENVELOPPES',
    searchPlaceholder: 'Rechercher formats papier...',
    tableHeaders: {
      name: 'FORMAT PAPIER',
      tag: 'STANDARD',
      mm: 'MM',
      cm: 'CM',
      inches: 'POUCES',
      ratio: 'RATIO D’ASPECT',
      area: 'SURFACE',
      weight: 'POIDS (80 GSM)',
      useCases: 'UTILISATION',
    },
    ctaEyebrow: 'PRÊT À IMPRIMER ?',
    ctaHeading: 'COMMENCEZ VOTRE PROJET PAPIER',
    ctaButton: 'UTILISER LE CALCULATEUR DE FOND PERDU',
  },
  de: {
    meta: {
      title: 'Papierformate Referenz — ISO 216, ANSI, ARCH & Umschläge — 4x6photosize',
      description: 'Vollständiges Referenzhandbuch für Papierformate: ISO 216 A-Reihe (A0-A10), B-Reihe, ANSI/ASME, ARCH und Umschlagformate.',
      ogTitle: 'Papierformate Referenz — 4x6photosize',
      ogDescription: 'Papierstandards ISO 216, ANSI, ARCH und Umschläge mit Maßen in mm, cm, Zoll, Pixeln, Fläche und Gewicht.',
      twitterTitle: 'Papierformate Referenz — 4x6photosize',
      twitterDescription: 'Papierformate Referenz: ISO A-Reihe, B-Reihe, ANSI, ARCH und Umschläge.',
    },
    eyebrow: 'PAPIERFORMATE',
    heading: 'Papierformate & Standardmaße',
    introHtml:
      'Vollständiges Referenzhandbuch für internationale und nationale Papierformatstandards.',
    isoSeries: 'ISO REIHE',
    ansiSeries: 'ANSI REIHE',
    archSeries: 'ARCH REIHE',
    envelopeSeries: 'UMSCHLÄGE',
    filterAll: 'ALLE',
    filterIsoA: 'ISO A-REIHE',
    filterIsoB: 'ISO B-REIHE',
    filterAnsi: 'ANSI / ASME',
    filterArch: 'ARCH',
    filterEnvelope: 'UMSCHLÄGE',
    searchPlaceholder: 'Papierformate suchen...',
    tableHeaders: {
      name: 'PAPIERFORMAT',
      tag: 'STANDARD',
      mm: 'MM',
      cm: 'CM',
      inches: 'ZOLL',
      ratio: 'SEITENVERHÄLTNIS',
      area: 'FLÄCHE',
      weight: 'GEWICHT (80 GSM)',
      useCases: 'ANWENDUNG',
    },
    ctaEyebrow: 'BEREIT ZUM DRUCKEN?',
    ctaHeading: 'STARTEN SIE IHR PAPIERPROJEKT',
    ctaButton: 'BESCHNITT-RECHNER VERWENDEN',
  },
  pt: {
    meta: {
      title: 'Referência de Tamanhos de Papel — ISO 216, ANSI, ARCH & Envelopes — 4x6photosize',
      description: 'Guia de referência completo de tamanhos de papel: ISO 216 série A (A0-A10), série B, ANSI/ASME, ARCH e tamanhos de envelopes.',
      ogTitle: 'Referência de Tamanhos de Papel — 4x6photosize',
      ogDescription: 'Padrões de papel ISO 216, ANSI, ARCH e envelopes com dimensões em mm, cm, polegadas, pixels, área e peso.',
      twitterTitle: 'Referência de Tamanhos de Papel — 4x6photosize',
      twitterDescription: 'Referência de tamanhos de papel: série A ISO, série B, ANSI, ARCH e envelopes.',
    },
    eyebrow: 'TAMANHOS DE PAPEL',
    heading: 'Tamanhos de Papel e Dimensões Padrão',
    introHtml:
      'Guia de referência completo para padrões internacionais e nacionais de tamanhos de papel.',
    isoSeries: 'SÉRIE ISO',
    ansiSeries: 'SÉRIE ANSI',
    archSeries: 'SÉRIE ARCH',
    envelopeSeries: 'ENVELOPES',
    filterAll: 'TODOS',
    filterIsoA: 'ISO SÉRIE A',
    filterIsoB: 'ISO SÉRIE B',
    filterAnsi: 'ANSI / ASME',
    filterArch: 'ARCH',
    filterEnvelope: 'ENVELOPES',
    searchPlaceholder: 'Pesquisar tamanhos de papel...',
    tableHeaders: {
      name: 'TAMANHO DE PAPEL',
      tag: 'PADRÃO',
      mm: 'MM',
      cm: 'CM',
      inches: 'POLEGADAS',
      ratio: 'PROPORÇÃO',
      area: 'ÁREA',
      weight: 'PESO (80 GSM)',
      useCases: 'CASOS DE USO',
    },
    ctaEyebrow: 'PRONTO PARA IMPRIMIR?',
    ctaHeading: 'INICIE SEU PROJETO DE PAPEL',
    ctaButton: 'USAR CALCULADORA DE SANGRIA',
  },
  ko: {
    meta: {
      title: '용지 규격 참조 — ISO 216, ANSI, ARCH & 봉투 — 4x6photosize',
      description: '용지 규격 전체 참조 가이드: ISO 216 A시리즈 (A0-A10), B시리즈, ANSI/ASME, ARCH 및 봉투 크기.',
      ogTitle: '용지 규격 참조 — 4x6photosize',
      ogDescription: 'ISO 216, ANSI, ARCH 용지 규격과 봉투 표준, mm, cm, 인치, 픽셀, 면적, 무게.',
      twitterTitle: '용지 규격 참조 — 4x6photosize',
      twitterDescription: '용지 규격 참조: ISO A시리즈, B시리즈, ANSI, ARCH 봉투.',
    },
    eyebrow: '용지 규격',
    heading: '용지 규격 및 표준 치수',
    introHtml:
      '국제 및 국가 용지 규격 표준에 대한 전체 참조.',
    isoSeries: 'ISO 시리즈',
    ansiSeries: 'ANSI 시리즈',
    archSeries: 'ARCH 시리즈',
    envelopeSeries: '봉투 시리즈',
    filterAll: '전체',
    filterIsoA: 'ISO A시리즈',
    filterIsoB: 'ISO B시리즈',
    filterAnsi: 'ANSI / ASME',
    filterArch: 'ARCH',
    filterEnvelope: '봉투',
    searchPlaceholder: '용지 규격 검색...',
    tableHeaders: {
      name: '용지 규격',
      tag: '표준',
      mm: 'mm',
      cm: 'cm',
      inches: '인치',
      ratio: '화면 비율',
      area: '면적',
      weight: '중량 (80 gsm)',
      useCases: '사용 사례',
    },
    ctaEyebrow: '인쇄할 준비가 되셨나요?',
    ctaHeading: '용지 프로젝트 시작',
    ctaButton: '도련 계산기 사용',
  },
  it: {
    meta: {
      title: 'Referenza Formati Carta — ISO 216, ANSI, ARCH & Buste — 4x6photosize',
      description: 'Guida di riferimento completa per i formati carta: ISO 216 serie A (A0-A10), serie B, ANSI/ASME, ARCH e formati busta.',
      ogTitle: 'Referenza Formati Carta — 4x6photosize',
      ogDescription: 'Standard carta ISO 216, ANSI, ARCH e buste con dimensioni in mm, cm, pollici, pixel, area e peso.',
      twitterTitle: 'Referenza Formati Carta — 4x6photosize',
      twitterDescription: 'Referenza formati carta: serie A ISO, serie B, ANSI, ARCH e buste.',
    },
    eyebrow: 'FORMATI CARTA',
    heading: 'Formati Carta e Dimensioni Standard',
    introHtml:
      'Guida di riferimento completa per gli standard internazionali e nazionali di formati carta.',
    isoSeries: 'SERIE ISO',
    ansiSeries: 'SERIE ANSI',
    archSeries: 'SERIE ARCH',
    envelopeSeries: 'BUSTE',
    filterAll: 'TUTTI',
    filterIsoA: 'ISO SERIE A',
    filterIsoB: 'ISO SERIE B',
    filterAnsi: 'ANSI / ASME',
    filterArch: 'ARCH',
    filterEnvelope: 'BUSTE',
    searchPlaceholder: 'Cerca formati carta...',
    tableHeaders: {
      name: 'FORMATO CARTA',
      tag: 'STANDARD',
      mm: 'MM',
      cm: 'CM',
      inches: 'POLlici',
      ratio: 'RAPORTO D’ASPETTO',
      area: 'AREA',
      weight: 'PESO (80 GSM)',
      useCases: 'CASI D’USO',
    },
    ctaEyebrow: 'PRONTO PER STAMPARE?',
    ctaHeading: 'INIZIA IL TUO PROGETTO CARTA',
    ctaButton: 'USA IL CALCOLATORE DI ABBONDANZA',
  },
};
