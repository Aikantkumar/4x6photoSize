import type { Lang } from '../ui';

export interface PrintSizesCopy {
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
  filterAll: string;
  filterBusiness: string;
  filterPostcards: string;
  filterFlyers: string;
  filterBrochures: string;
  filterPosters: string;
  filterBanners: string;
  filterEddm: string;
  searchPlaceholder: string;
  tableHeaders: {
    name: string;
    tag: string;
    trim: string;
    bleed: string;
    safe: string;
    ratio: string;
    useCases: string;
  };
  ctaEyebrow: string;
  ctaHeading: string;
  ctaButton: string;
}

export const dict: Record<Lang, PrintSizesCopy> = {
  en: {
    meta: {
      title: 'Commercial Print Sizes & Bleed Calculator — 4x6photosize',
      description: 'Complete reference guide to commercial print sizes, trim dimensions, bleed specs, and safe margins. Business cards, postcards, flyers, brochures, posters, banners & EDDM. Free prepress measurement tools.',
      ogTitle: 'Commercial Print Sizes & Bleed — 4x6photosize',
      ogDescription: 'Commercial print sizes, trim dimensions, bleed specs, and safe margins for prepress setup. Business cards, postcards, flyers, brochures, posters & EDDM.',
      twitterTitle: 'Commercial Print Sizes & Bleed — 4x6photosize',
      twitterDescription: 'Reference guide to commercial print sizes, bleed specifications, and prepress measurements. Business cards, postcards, flyers, posters & EDDM.',
    },
    eyebrow: 'COMMERCIAL PRINT SIZES',
    heading: 'COMMERCIAL PRINT SIZES & BLEED SPECIFICATIONS',
    introHtml:
      'A complete reference for commercial print dimensions, bleed margins, safe areas, and prepress notes. Whether you are designing business cards, postcards, flyers, brochures, posters, banners, or EDDM mailers, this library provides exact trim sizes, bleed boundaries, and pixel dimensions at 300 DPI for print-ready output.',
    filterAll: 'ALL',
    filterBusiness: 'BUSINESS CARDS',
    filterPostcards: 'POSTCARDS',
    filterFlyers: 'FLYERS',
    filterBrochures: 'BROCHURES',
    filterPosters: 'POSTERS',
    filterBanners: 'BANNERS',
    filterEddm: 'EDDM',
    searchPlaceholder: 'Search print sizes...',
    tableHeaders: {
      name: 'PRINT SIZE',
      tag: 'TYPE',
      trim: 'TRIM SIZE',
      bleed: 'BLEED (+0.125")',
      safe: 'SAFE AREA',
      ratio: 'RATIO',
      useCases: 'BEST FOR',
    },
    ctaEyebrow: 'READY TO PRINT?',
    ctaHeading: 'START YOUR PREPRESS PROJECT',
    ctaButton: 'USE PRINT BLEED CALCULATOR',
  },
  es: {
    meta: {
      title: 'Tamaños de Impresión Comercial y Calculadora de Sangrado — 4x6photosize',
      description: 'Guía de referencia completa sobre tamaños de impresión comercial, dimensiones de corte, especificaciones de sangrado y márgenes seguros. Tarjetas de visita, postales, folletos, dípticos, pósters, pancartas y EDDM.',
      ogTitle: 'Tamaños de Impresión Comercial y Sangrado — 4x6photosize',
      ogDescription: 'Tamaños de impresión comercial, dimensiones de corte, especificaciones de sangrado y márgenes seguros para preimpresión.',
      twitterTitle: 'Tamaños de Impresión Comercial y Sangrado — 4x6photosize',
      twitterDescription: 'Guía de referencia de tamaños de impresión comercial, especificaciones de sangrado y mediciones de preimpresión.',
    },
    eyebrow: 'TAMAÑOS DE IMPRESIÓN COMERCIAL',
    heading: 'TAMAÑOS DE IMPRESIÓN COMERCIAL Y ESPECIFICACIONES DE SANGRADO',
    introHtml:
      'Una referencia completa para dimensiones de impresión comercial, márgenes de sangrado, áreas seguras y notas de preimpresión.',
    filterAll: 'TODO',
    filterBusiness: 'TARJETAS DE VISITA',
    filterPostcards: 'POSTALES',
    filterFlyers: 'FOLLETOS',
    filterBrochures: 'DÍPTICOS',
    filterPosters: 'PÓSTERS',
    filterBanners: 'PANCARTE',
    filterEddm: 'EDDM',
    searchPlaceholder: 'Buscar tamaños de impresión...',
    tableHeaders: {
      name: 'TAMAÑO DE IMPRESIÓN',
      tag: 'TIPO',
      trim: 'TAMAÑO DE CORTE',
      bleed: 'SANGRADO (+0.125")',
      safe: 'ÁREA SEGURA',
      ratio: 'PROPORCIÓN',
      useCases: 'IDEAL PARA',
    },
    ctaEyebrow: '¿LISTO PARA IMPRIMIR?',
    ctaHeading: 'INICIA TU PROYECTO DE PREIMPRESIÓN',
    ctaButton: 'USAR CALCULADORA DE SANGRADO',
  },
  ja: {
    meta: {
      title: '商業印刷サイズと塗り足し計算機 — 4x6photosize',
      description: '商業印刷サイズ、トリム寸法、塗り足し仕様、安全マージンの完全リファレンスガイド。名刺、ハガキ、チラシ、パンフレット、ポスター、バナー、EDDM。',
      ogTitle: '商業印刷サイズと塗り足し — 4x6photosize',
      ogDescription: '商業印刷サイズ、トリム寸法、塗り足し仕様、安全マージンのプリプレス参照ガイド。',
      twitterTitle: '商業印刷サイズと塗り足し — 4x6photosize',
      twitterDescription: '商業印刷サイズ、塗り足し仕様、プリプレス測定のリファレンスガイド。',
    },
    eyebrow: '商業印刷サイズ',
    heading: '商業印刷サイズと塗り足し仕様',
    introHtml:
      '商業印刷寸法、塗り足しマージン、安全エリア、プリプレス注記の完全リファレンス。',
    filterAll: 'すべて',
    filterBusiness: '名刺',
    filterPostcards: 'はがき',
    filterFlyers: 'チラシ',
    filterBrochures: 'パンフレット',
    filterPosters: 'ポスター',
    filterBanners: '横断幕',
    filterEddm: 'EDDM',
    searchPlaceholder: '印刷サイズを検索...',
    tableHeaders: {
      name: '印刷サイズ',
      tag: '種類',
      trim: '仕上がり寸法',
      bleed: '塗り足し (+0.125")',
      safe: '安全マージン',
      ratio: '比率',
      useCases: '用途',
    },
    ctaEyebrow: '印刷の準備はできていますか？',
    ctaHeading: 'プリプレスプロジェクトを開始',
    ctaButton: '塗り足し計算機を使用',
  },
  zh: {
    meta: {
      title: '商业印刷尺寸与出血计算器 — 4x6photosize',
      description: '商业印刷尺寸、裁切尺寸、出血规格和安全边距的完整参考指南。名片、明信片、传单、折页、海报、横幅与EDDM。',
      ogTitle: '商业印刷尺寸与出血 — 4x6photosize',
      ogDescription: '商业印刷尺寸、裁切尺寸、出血规格和安全边距的印前参考指南。',
      twitterTitle: '商业印刷尺寸与出血 — 4x6photosize',
      twitterDescription: '商业印刷尺寸、出血规格和印前测量的参考指南。',
    },
    eyebrow: '商业印刷尺寸',
    heading: '商业印刷尺寸与出血规格',
    introHtml:
      '商业印刷尺寸、出血边距、安全区域和印前说明的完整参考。',
    filterAll: '全部',
    filterBusiness: '名片',
    filterPostcards: '明信片',
    filterFlyers: '传单',
    filterBrochures: '折页',
    filterPosters: '海报',
    filterBanners: '横幅',
    filterEddm: 'EDDM',
    searchPlaceholder: '搜索印刷尺寸...',
    tableHeaders: {
      name: '印刷尺寸',
      tag: '类型',
      trim: '裁切尺寸',
      bleed: '出血 (+0.125")',
      safe: '安全区域',
      ratio: '比例',
      useCases: '适用场景',
    },
    ctaEyebrow: '准备好印刷了吗？',
    ctaHeading: '开始您的印前项目',
    ctaButton: '使用印前出血计算器',
  },
  fr: {
    meta: {
      title: 'Formats d’Impression Commercial et Calculateur de Fond Perdu — 4x6photosize',
      description: 'Guide de référence complet des formats d’impression commercial, dimensions de coupe, spécifications de fond perdu et marges de sécurité. Cartes de visite, cartes postales, flyers, brochures, affiches, bannières & EDDM.',
      ogTitle: 'Formats d’Impression Commercial et Fond Perdu — 4x6photosize',
      ogDescription: 'Formats d’impression commercial, dimensions de coupe, spécifications de fond perdu et marges de sécurité pour la prépresse.',
      twitterTitle: 'Formats d’Impression Commercial et Fond Perdu — 4x6photosize',
      twitterDescription: 'Guide de référence des formats d’impression commercial, spécifications de fond perdu et mesures prépresse.',
    },
    eyebrow: 'FORMATS D’IMPRESSION COMMERCIAL',
    heading: 'Formats d’Impression Commercial et Spécifications de Fond Perdu',
    introHtml:
      'Guide de référence complet des dimensions d’impression commerciale, marges de fond perdu, zones de sécurité et notes de prépresse.',
    filterAll: 'TOUS',
    filterBusiness: 'CARTES DE VISITE',
    filterPostcards: 'CARTES POSTALES',
    filterFlyers: 'FLYERS',
    filterBrochures: 'BROCHURES',
    filterPosters: 'AFFICHES',
    filterBanners: 'BANNIÈRES',
    filterEddm: 'EDDM',
    searchPlaceholder: 'Rechercher formats d’impression...',
    tableHeaders: {
      name: 'FORMAT D’IMPRESSION',
      tag: 'TYPE',
      trim: 'FORMAT DE COUPE',
      bleed: 'FOND PERDU (+0,125")',
      safe: 'MARGE DE SÉCURITÉ',
      ratio: 'RATIO',
      useCases: 'IDÉAL POUR',
    },
    ctaEyebrow: 'PRÊT À IMPRIMER ?',
    ctaHeading: 'COMMENCEZ VOTRE PROJET PRÉPRESSE',
    ctaButton: 'UTILISER LE CALCULATEUR DE FOND PERDU',
  },
  de: {
    meta: {
      title: 'Kommerzielle Druckformate & Beschnitt-Rechner — 4x6photosize',
      description: 'Vollständiges Referenzhandbuch für kommerzielle Druckformate, Beschnittmaße, Sicherheitsränder und Vorstufenangaben. Visitenkarten, Postkarten, Flyer, Broschüren, Poster, Banner & EDDM.',
      ogTitle: 'Kommerzielle Druckformate & Beschnitt — 4x6photosize',
      ogDescription: 'Kommerzielle Druckformate, Beschnittmaße und Sicherheitsränder für die Druckvorstufe.',
      twitterTitle: 'Kommerzielle Druckformate & Beschnitt — 4x6photosize',
      twitterDescription: 'Referenzhandbuch für kommerzielle Druckformate, Beschnittspezifikationen und Vorstufenmessungen.',
    },
    eyebrow: 'KOMMERZIELLE DRUCKFORMATE',
    heading: 'Kommerzielle Druckformate & Beschnittspezifikationen',
    introHtml:
      'Vollständiges Referenzhandbuch für kommerzielle Druckformate, Beschnittmargen, Sicherheitsbereiche und Vorstufenhinweise.',
    filterAll: 'ALLE',
    filterBusiness: 'VISITENKARTEN',
    filterPostcards: 'POSTKARTEN',
    filterFlyers: 'FLYER',
    filterBrochures: 'BROSCHÜREN',
    filterPosters: 'POSTER',
    filterBanners: 'BANNER',
    filterEddm: 'EDDM',
    searchPlaceholder: 'Druckformate suchen...',
    tableHeaders: {
      name: 'DRUCKFORMAT',
      tag: 'TYP',
      trim: 'ENDFORMAT',
      bleed: 'BESCHNITT (+0,125")',
      safe: 'SICHERHEITSBEREICH',
      ratio: 'SEITENVERHÄLTNIS',
      useCases: 'BESTENS GEEIGNET FÜR',
    },
    ctaEyebrow: 'BEREIT ZUM DRUCKEN?',
    ctaHeading: 'STARTEN SIE IHR VORSTUFENPROJEKT',
    ctaButton: 'BESCHNITT-RECHNER VERWENDEN',
  },
  pt: {
    meta: {
      title: 'Tamanhos de Impressão Comercial e Calculadora de Sangria — 4x6photosize',
      description: 'Guia de referência completo sobre tamanhos de impressão comercial, dimensões de corte, especificações de sangria e margens seguras. Cartões de visita, postais, folhetos, catálogos, pôsteres, banners e EDDM.',
      ogTitle: 'Tamanhos de Impressão Comercial e Sangria — 4x6photosize',
      ogDescription: 'Tamanhos de impressão comercial, dimensões de corte, especificações de sangria e margens seguras para pré-impressão.',
      twitterTitle: 'Tamanhos de Impressão Comercial e Sangria — 4x6photosize',
      twitterDescription: 'Guia de referência sobre tamanhos de impressão comercial, especificações de sangria e medições de pré-impressão.',
    },
    eyebrow: 'TAMANHOS DE IMPRESSÃO COMERCIAL',
    heading: 'Tamanhos de Impressão Comercial e Especificações de Sangria',
    introHtml:
      'Guia de referência completo sobre dimensões de impressão comercial, margens de sangria, áreas seguras e notas de pré-impressão.',
    filterAll: 'TODOS',
    filterBusiness: 'CARTÕES DE VISITA',
    filterPostcards: 'CARTÕES POSTAIS',
    filterFlyers: 'FOLHETOS',
    filterBrochures: 'CATÁLOGOS',
    filterPosters: 'PÔSTERES',
    filterBanners: 'BANNERS',
    filterEddm: 'EDDM',
    searchPlaceholder: 'Pesquisar tamanhos de impressão...',
    tableHeaders: {
      name: 'TAMANHO DE IMPRESSÃO',
      tag: 'TIPO',
      trim: 'TAMANHO DE CORTE',
      bleed: 'SANGRIA (+0,125")',
      safe: 'ÁREA SEGURA',
      ratio: 'PROPORÇÃO',
      useCases: 'MELHOR PARA',
    },
    ctaEyebrow: 'PRONTO PARA IMPRIMIR?',
    ctaHeading: 'INICIE SEU PROJETO DE PRÉ-IMPRESSÃO',
    ctaButton: 'USAR CALCULADORA DE SANGRIA',
  },
  ko: {
    meta: {
      title: '상업 인쇄 규격과 도련 계산기 — 4x6photosize',
      description: '상업 인쇄 규격, 재단 크기, 도련 여백, 안전 영역에 대한 전체 참조 가이드. 명함, 엽서, 전단지, 브로슈어, 포스터, 배너 및 EDDM.',
      ogTitle: '상업 인쇄 규격과 도련 — 4x6photosize',
      ogDescription: '상업 인쇄 규격, 재단 크기, 도련 여백 및 안전 영역을 위한 프리프레스 참조 가이드.',
      twitterTitle: '상업 인쇄 규격과 도련 — 4x6photosize',
      twitterDescription: '상업 인쇄 규격, 도련 사양 및 프리프레스 측정 참조 가이드.',
    },
    eyebrow: '상업 인쇄 규격',
    heading: '상업 인쇄 규격과 도련 사양',
    introHtml:
      '상업 인쇄 치수, 도련 여백, 안전 영역 및 프리프레스 참고 사항에 대한 전체 참조.',
    filterAll: '전체',
    filterBusiness: '명함',
    filterPostcards: '엽서',
    filterFlyers: '전단지',
    filterBrochures: '브로슈어',
    filterPosters: '포스터',
    filterBanners: '현수막',
    filterEddm: 'EDDM',
    searchPlaceholder: '인쇄 규격 검색...',
    tableHeaders: {
      name: '인쇄 규격',
      tag: '유형',
      trim: '재단 크기',
      bleed: '도련 (+0.125")',
      safe: '안전 영역',
      ratio: '비율',
      useCases: '적합한 용도',
    },
    ctaEyebrow: '인쇄할 준비가 되셨나요?',
    ctaHeading: '프리프레스 프로젝트 시작',
    ctaButton: '도련 계산기 사용',
  },
  it: {
    meta: {
      title: 'Formati di Stampa Commerciale e Calcolatore di Abbondanza — 4x6photosize',
      description: 'Guida di riferimento completa per formati di stampa commerciale, dimensioni di taglio, specifiche di abbondanza e margini di sicurezza. Biglietti da visita, cartoline, volantini, brochure, poster, banner & EDDM.',
      ogTitle: 'Formati di Stampa Commerciale e Abbondanza — 4x6photosize',
      ogDescription: 'Formati di stampa commerciale, dimensioni di taglio, specifiche di abbondanza e margini di sicurezza per la prestampa.',
      twitterTitle: 'Formati di Stampa Commerciale e Abbondanza — 4x6photosize',
      twitterDescription: 'Guida di riferimento per formati di stampa commerciale, specifiche di abbondanza e misurazioni prestampa.',
    },
    eyebrow: 'FORMATI DI STAMPA COMMERCIALE',
    heading: 'Formati di Stampa Commerciale e Specifiche di Abbondanza',
    introHtml:
      'Guida di riferimento completa per dimensioni di stampa commerciale, margini di abbondanza, aree di sicurezza e note di prestampa.',
    filterAll: 'TUTTI',
    filterBusiness: 'BIGLIETTI DA VISITA',
    filterPostcards: 'CARTOLINE',
    filterFlyers: 'VOLANTINI',
    filterBrochures: 'BROCHURE',
    filterPosters: 'POSTER',
    filterBanners: 'BANNER',
    filterEddm: 'EDDM',
    searchPlaceholder: 'Cerca formati di stampa...',
    tableHeaders: {
      name: 'FORMATO DI STAMPA',
      tag: 'TIPO',
      trim: 'FORMATO DI TAGLIO',
      bleed: 'ABBONDANZA (+0,125")',
      safe: 'MARGINE DI SICUREZZA',
      ratio: 'RAPPORTO',
      useCases: 'IDEALE PER',
    },
    ctaEyebrow: 'PRONTO PER STAMPARE?',
    ctaHeading: 'INIZIA IL TUO PROGETTO DI PRESTAMPA',
    ctaButton: 'USA IL CALCOLATORE DI ABBONDANZA',
  },
};
