import type { Lang } from '../ui';

export interface SizeLibraryCopy {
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
  intro: string;
  statsTotal: string;
  statsTotalValue: string;
  statsDomains: string;
  statsDomainsValue: string;
  statsAccuracy: string;
  statsAccuracyValue: string;
  domains: Array<{
    title: string;
    badge: string;
    accentColor: string;
    stats: string;
    href: string;
    summary: string;
    highlights: string[];
    cta: string;
  }>;
  sectionEyebrow: string;
  sectionHeading: string;
  sectionIntro: string;
  tableHeaders: {
    name: string;
    domain: string;
    inches: string;
    millimeters: string;
    pixels: string;
    ratio: string;
    guide: string;
  };
  viewSpecs: string;
  calloutEyebrow: string;
  calloutHeading: string;
  calloutIntro: string;
  tools: Array<{ label: string; href: string }>;
  footerHeading: string;
  footerText: string;
  footerStandards: string;
  footerFinePrint: string;
}

export const dict: Record<Lang, SizeLibraryCopy> = {
  en: {
    meta: {
      title: 'Size Library: Comprehensive Photo, Print & Paper Dimensions | 4x6photosize',
      description: 'Central Size Library directory for photographic prints, commercial marketing materials, and international ISO / ANSI paper standards. Verified dimensions, pixel calculations, and prepress rules.',
      ogTitle: 'Size Library — 4x6photosize',
      ogDescription: 'Central directory of photo, print, and paper dimensions with verified pixel calculations and prepress standards.',
      twitterTitle: 'Size Library — 4x6photosize',
      twitterDescription: 'Explore verified photo, print, and paper size standards with pixel dimensions at 300 DPI.',
    },
    eyebrow: 'CANONICAL SIZE DIRECTORY • AUDITED STANDARDS',
    heading: '4x6photosize <span class="text-[#FFC000]">SIZE LIBRARY</span>',
    intro: 'The authoritative, open-access technical encyclopedia of physical and digital dimensions. Three specialized reference libraries covering photographic formats, commercial print prepress, and international paper engineering standards.',
    statsTotal: 'TOTAL FORMATS',
    statsTotalValue: '81',
    statsDomains: 'CORE DOMAINS',
    statsDomainsValue: '3 HUBS',
    statsAccuracy: 'ACCURACY',
    statsAccuracyValue: '100%',
    domains: [
      {
        title: 'PHOTO SIZES REFERENCE',
        badge: 'PHOTOGRAPHY',
        accentColor: '#FFC000',
        stats: '22 Verified Formats • 300 / 150 / 600 DPI',
            href: '/photo-sizes/#master-table',
        summary: 'Master dimensional index for standard snapshots, desk frames, wall galleries, and international passport biometrics.',
        highlights: [
          'Standard Snapshots: 4×6 (4R), 5×7 (5R), 8×10 (8R)',
          'Camera Sensor Crop Analysis: 3:2 DSLR vs 4:3 Smartphone',
          'Large Format Wall Art: 11×14, 16×20, 24×36, Panoramas',
          'Official Passports: US 2×2", UK/EU 35×45mm, Canada 50×70mm',
          'Viewing Distance Optical Acuity Formula (DPI = 3438 ÷ Dist)'
        ],
        cta: 'EXPLORE PHOTO SIZES'
      },
      {
        title: 'COMMERCIAL PRINT SIZES',
        badge: 'PREPRESS & PRESS',
        accentColor: '#29ABE2',
        stats: '22 Commercial Standards • Bleed & Safe Zones',
            href: '/print-sizes/#print-table-section',
        summary: 'The prepress standard for business cards, brochures, direct mail postcards, posters, banners, and USPS EDDM postal mailers.',
        highlights: [
          'Business Cards: US 3.5×2 in, UK/EU 85×55 mm, Square 2.5×2.5 in',
          'Postcards & EDDM: 4×6 First-Class, 6.5×9 & 6×11 EDDM Flats',
          'Flyers & Collateral: US Letter 8.5×11, Half-Page 5.5×8.5, A4',
          'Folded Brochures: Tri-Fold panel math, Bi-Fold 11×17',
          '0.125" Bleed Rules, Safe Areas, and CMYK Rich Black ink formulas'
        ],
        cta: 'EXPLORE PRINT SIZES'
      },
      {
        title: 'PAPER SIZES REFERENCE',
        badge: 'GLOBAL STANDARDS',
        accentColor: '#FFFFFF',
        stats: '37 Global Standards • ISO 216 & ASME Y14.1',
            href: '/paper-sizes/#paper-table-section',
        summary: 'Comprehensive metric and imperial paper catalog across ISO A-Series, B-Series, US Office, ANSI Engineering, Arch blueprints, and envelopes.',
        highlights: [
          'ISO 216 A-Series: A0 through A10 (Lichtenberg 1:√2 Ratio)',
          'ISO 216 B-Series: B0, B1, B2, B3, B4, B5 Poster & Textbook Formats',
          'North American Office: Letter (8.5×11), Legal, Tabloid, Junior Legal',
          'Engineering & Blueprints: ANSI A–E & Architectural Arch A–E1',
          'Envelopes: ISO 269 (DL, C4, C5, C6) & US Commercial No. 10'
        ],
        cta: 'EXPLORE PAPER SIZES'
      }
    ],
    sectionEyebrow: 'INSTANT LOOKUP',
    sectionHeading: 'HIGH-INTENT QUICK BENCHMARKS',
    sectionIntro: 'Fast side-by-side comparison of the most commonly requested dimensional standards.',
    tableHeaders: {
      name: 'FORMAT NAME',
      domain: 'DOMAIN',
      inches: 'INCHES',
      millimeters: 'MILLIMETERS',
      pixels: 'PIXELS @ 300 DPI',
      ratio: 'RATIO',
      guide: 'REFERENCE GUIDE'
    },
    viewSpecs: 'View Specs →',
    calloutEyebrow: 'CLIENT-SIDE INSTRUMENTS',
    calloutHeading: 'PRECISION RESIZERS & PREPRESS CALCULATORS',
    calloutIntro: 'Need to resize an image, check DPI sharpness, solve bleed margins, or measure screen pixels? All tools execute 100% locally in your browser.',
    tools: [
      { label: '4×6 STUDIO', href: '/' },
      { label: 'PIXEL RULER', href: '/tools/pixel-ruler/' },
      { label: 'COMPARE SIZES', href: '/tools/compare-sizes/' },
      { label: 'DPI CALCULATOR', href: '/tools/dpi-calculator/' },
      { label: 'BLEED CALCULATOR', href: '/tools/print-bleed-calculator/' }
    ],
    footerHeading: 'METHODOLOGY & STANDARDS CONFIDENCE',
    footerText: 'Every specification across our Size Library is calculated from physical statutory definitions and audited against governing standards.',
    footerStandards: 'ISO 216 • ASME Y14.1 • USPS DMM 201 • ICAO 9303',
    footerFinePrint: 'All pixel values use exact mathematical multiplication against stated DPI targets (300, 150, 600). Physical conversions strictly apply <code>1 inch = 25.4000 mm</code> per international agreement. Prepress allowances reflect standard commercial printing industry practices (0.125" / 3.175 mm bleed margin).'
  },
  es: {
    meta: {
      title: 'Biblioteca de Tamaños: Fotos, Impresión y Papel | 4x6photosize',
      description: 'Directorio central de tamaños de foto, materiales de impresión comercial y normas internacionales ISO / ANSI. Dimensiones verificadas, cálculos de píxeles y reglas de preimpresión.',
      ogTitle: 'Biblioteca de Tamaños — 4x6photosize',
      ogDescription: 'Directorio central de dimensiones de foto, impresión y papel con cálculos de píxeles verificados y normas de preimpresión.',
      twitterTitle: 'Biblioteca de Tamaños — 4x6photosize',
      twitterDescription: 'Explora estándares verificados de tamaño de foto, impresión y papel con dimensiones en píxeles a 300 DPI.',
    },
    eyebrow: 'DIRECTORIO CANÓNICO DE TAMAÑOS • ESTÁNDARES AUDITADOS',
    heading: '4x6photosize <span class="text-[#FFC000]">BIBLIOTECA DE TAMAÑOS</span>',
    intro: 'Enciclopedia técnica de acceso abierto y autoritativa de dimensiones físicas y digitales. Tres bibliotecas de referencia especializadas que cubren formatos fotográficos, preimpresión comercial de imprenta y estándares de ingeniería de papel internacionales.',
    statsTotal: 'FORMATOS TOTALES',
    statsTotalValue: '81',
    statsDomains: 'DOMINIOS PRINCIPALES',
    statsDomainsValue: '3 HUB',
    statsAccuracy: 'PRECISIÓN',
    statsAccuracyValue: '100%',
    domains: [
      {
        title: 'TAMAÑOS DE FOTO',
        badge: 'FOTOGRAFÍA',
        accentColor: '#FFC000',
        stats: '22 Formatos Verificados • 300 / 150 / 600 DPI',
            href: '/photo-sizes/#master-table',
        summary: 'Índice dimensional maestro para copias estándar, marcos de escritorio, galerías de pared y pasaportes biométricos internacionales.',
        highlights: [
          'Copias Estándar: 4×6 (4R), 5×7 (5R), 8×10 (8R)',
          'Análisis de Recorte de Sensor: 3:2 DSLR vs 4:3 Teléfono Inteligente',
          'Arte de Pared en Formato Grande: 11×14, 16×20, 24×36, Panorámicas',
          'Pasaportes Oficiales: EE. UU. 2×2", UE/Reino Unido 35×45mm, Canadá 50×70mm',
          'Fórmula de Agudeza Óptica de Distancia de Visualización (DPI = 3438 ÷ Dist)'
        ],
        cta: 'EXPLORAR TAMAÑOS DE FOTO'
      },
      {
        title: 'TAMAÑOS DE IMPRESIÓN COMERCIAL',
        badge: 'PREIMPRESIÓN & PRENSA',
        accentColor: '#29ABE2',
        stats: '22 Estándares Comerciales • Sangrado & Zonas Seguras',
            href: '/print-sizes/#print-table-section',
        summary: 'El estándar de preimpresión para tarjetas de visita, dípticos, tarjetas postales de correo directo, pósters, lonas y envíos postales EDDM de USPS.',
        highlights: [
          'Tarjetas de Visita: EE. UU. 3.5×2 pulgadas, UE/Reino Unido 85×55 mm, Cuadrado 2.5×2.5 pulgadas',
          'Tarjetas Postales & EDDM: 4×6 Primera Clase, 6.5×9 & 6×11 EDDM Planas',
          'Volantes & Material Colateral: Carta EE. UU. 8.5×11, Media Página 5.5×8.5, A4',
          'Dípticos Plegados: Matemática de Tri-Doblado, Bi-Doblado 11×17',
          'Reglas de Sangrado de 0,125", Áreas Seguras y fórmulas de tinta CMYK Rich Black'
        ],
        cta: 'EXPLORAR TAMAÑOS DE IMPRESIÓN'
      },
      {
        title: 'TAMAÑOS DE PAPEL',
        badge: 'ESTÁNDARES GLOBALES',
        accentColor: '#FFFFFF',
        stats: '37 Estándares Globales • ISO 216 & ASME Y14.1',
            href: '/paper-sizes/#paper-table-section',
        summary: 'Catálogo completo de papel métrico e imperial en la Serie A de ISO 216, Serie B, Oficina EE. UU., Ingeniería ANSI, planos Arch y sobres.',
        highlights: [
          'Serie A de ISO 216: A0 a A10 (Relación de Lichtenberg 1:√2)',
          'Serie B de ISO 216: B0, B1, B2, B3, B4, B5 Formatos de Póster y Libro de Texto',
          'Oficina de América del Norte: Carta (8.5×11), Legal, Tabloide, Carta Junior',
          'Ingeniería y Planos: ANSI A–E & Arch A–E1',
          'Sobres: ISO 269 (DL, C4, C5, C6) & Comercial No. 10 de EE. UU.'
        ],
        cta: 'EXPLORAR TAMAÑOS DE PAPEL'
      }
    ],
    sectionEyebrow: 'BÚSQUEDA INSTANTÁNEA',
    sectionHeading: 'REFERENCIAS RÁPIDAS DE ALTA INTENCIÓN',
    sectionIntro: 'Comparación rápida lado a lado de los estándares dimensionales más solicitados.',
    tableHeaders: {
      name: 'NOMBRE DEL FORMATO',
      domain: 'DOMINIO',
      inches: 'PULGADAS',
      millimeters: 'MILÍMETROS',
      pixels: 'PIXELES @ 300 DPI',
      ratio: 'RELACIÓN',
      guide: 'GUÍA DE REFERENCIA'
    },
    viewSpecs: 'Ver Especificaciones →',
    calloutEyebrow: 'INSTRUMENTOS EN EL CLIENTE',
    calloutHeading: 'REDORES DE PRECISIÓN Y CALCULADORAS DE PREIMPRESIÓN',
    calloutIntro: '¿Necesitas redimensionar una imagen, verificar la nitidez DPI, resolver márgenes de sangrado o medir píxeles de pantalla? Todas las herramientas se ejecutan al 100% localmente en tu navegador.',
    tools: [
      { label: 'ESTUDIO 4×6', href: '/' },
      { label: 'REGLA DE PÍXELES', href: '/tools/pixel-ruler/' },
      { label: 'COMPARAR TAMAÑOS', href: '/tools/compare-sizes/' },
      { label: 'CALCULADORA DPI', href: '/tools/dpi-calculator/' },
      { label: 'CALCULADORA DE SANGRADO', href: '/tools/print-bleed-calculator/' }
    ],
    footerHeading: 'METODOLOGÍA Y CONFIANZA EN LOS ESTÁNDARES',
    footerText: 'Cada especificación en nuestra Biblioteca de Tamaños se calcula a partir de definiciones estatutarias físicas y se audita contra normas gubernamentales.',
    footerStandards: 'ISO 216 • ASME Y14.1 • USPS DMM 201 • ICAO 9303',
    footerFinePrint: 'Todos los valores de píxel utilizan multiplicación matemática exacta contra los objetivos DPI declarados (300, 150, 600). Las conversiones físicas aplican estrictamente <code>1 pulgada = 25.4000 mm</code> por acuerdo internacional. Las tolerancias de preimpresión reflejan las prácticas estándares de la industria de impresión comercial (margen de sangrado de 0,125" / 3.175 mm).'
  },
  ja: {
    meta: {
      title: 'サイズライブラリ: 写真・印刷・用紙の寸法一覧 | 4x6photosize',
      description: '写真プリント、商用印刷素材、国際 ISO / ANSI 用紙規格の中央サイズディレクトリ。検証済みの寸法、ピクセル計算、プリプレスルール。',
      ogTitle: 'サイズライブラリ — 4x6photosize',
      ogDescription: '写真・印刷・用紙の寸法を網羅した中央ディレクトリ。検証済みのピクセル計算とプリプレス規格。',
      twitterTitle: 'サイズライブラリ — 4x6photosize',
      twitterDescription: '検証済みの写真・印刷・用紙サイズ規格を探索。300 DPIのピクセル寸法。',
    },
    eyebrow: '正規サイズディレクトリ • 監査済み規格',
    heading: '4x6photosize <span class="text-[#FFC000]">サイズライブラリ</span>',
    intro: '物理およびデジタル寸法の権威あるオープンアクセス技術事典。写真フォーマット、商業印刷プリプレス、国際用紙エンジニアリング規格を網羅する3つの専門リファレンスライブラリ。',
    statsTotal: '総フォーマット数',
    statsTotalValue: '81',
    statsDomains: 'コアドメイン',
    statsDomainsValue: '3ハブ',
    statsAccuracy: '精度',
    statsAccuracyValue: '100%',
    domains: [
      {
        title: '写真サイズ',
        badge: '写真',
        accentColor: '#FFC000',
        stats: '22検証済みフォーマット • 300 / 150 / 600 DPI',
            href: '/photo-sizes/#master-table',
        summary: '標準スナップ、フォトフレーム、ウォールギャラリー、国際パスポートバイオメトリを網羅する尺寸リファレンス。',
        highlights: [
          '標準スナップ: 4×6 (4R), 5×7 (5R), 8×10 (8R)',
          'カメラセンサー切り抜き分析: 3:2 一眼レフ vs 4:3 スマートフォン',
          '大判ウォールアート: 11×14, 16×20, 24×36, パノラマ',
          '公式パスポート: 米国 2×2", 英国/EU 35×45mm, カナダ 50×70mm',
          '視距離光学解像度式 (DPI = 3438 ÷ 距離)'
        ],
        cta: '写真サイズを見る'
      },
      {
        title: '商業印刷サイズ',
        badge: 'プリプレス & プレス',
        accentColor: '#29ABE2',
        stats: '22商業標準 • 塗り足し & 安全マージン',
            href: '/print-sizes/#print-table-section',
        summary: '名刺、パンフレット、ダイレクトメールはがき、ポスター、バナー、USPS EDDM郵便メーラーのためのプリプレス標準。',
        highlights: [
          '名刺: 米国 3.5×2インチ, 英国/EU 85×55mm, 正方形 2.5×2.5インチ',
          'はがき & EDDM: 4×6 ファーストクラス, 6.5×9 & 6×11 EDDM 平面',
          'チラシ & 資材: 米国レター 8.5×11, 半ページ 5.5×8.5, A4',
          '折りたたみパンフレット: トリフォールド, 二つ折り 11×17',
          '0.125" 塗り足しルール, セーフエリア, CMYK リッチブラックインク処方'
        ],
        cta: '印刷サイズを見る'
      },
      {
        title: '用紙サイズ',
        badge: '国際規格',
        accentColor: '#FFFFFF',
        stats: '37グローバル標準 • ISO 216 & ASME Y14.1',
            href: '/paper-sizes/#paper-table-section',
        summary: 'ISO Aシリーズ, Bシリーズ, 米国オフィス, ANSIエンジニアリング, Arch 設計図, 封筒を網羅するメートル法とヤードポンド法の用紙カタログ。',
        highlights: [
          'ISO 216 Aシリーズ: A0 から A10 (リヒテンベルク 1:√2 比)',
          'ISO 216 Bシリーズ: B0, B1, B2, B3, B4, B5 ポスター & 教科書フォーマット',
          '北米オフィス: レター (8.5×11), リーガル, タブロイド, ジュニアリーガル',
          'エンジニアリング & 設計図: ANSI A–E & Arch A–E1',
          '封筒: ISO 269 (DL, C4, C5, C6) & 米国商業 No. 10'
        ],
        cta: '用紙サイズを見る'
      }
    ],
    sectionEyebrow: '即時検索',
    sectionHeading: '高意図クイックベンチマーク',
    sectionIntro: '最もリクエストの多い寸法基準を素早く横並び比較。',
    tableHeaders: {
      name: 'フォーマット名',
      domain: 'ドメイン',
      inches: 'インチ',
      millimeters: 'ミリメートル',
      pixels: 'ピクセル @ 300 DPI',
      ratio: 'アスペクト比',
      guide: 'リファレンスガイド'
    },
    viewSpecs: '仕様を表示 →',
    calloutEyebrow: 'クライアントサイド計測ツール',
    calloutHeading: '精密リサイザー & プリプレス計算機',
    calloutIntro: '画像のサイズ変更、DPI鮮鋭度チェック、塗り足しマージン計算、画面ピクセル測定が必要ですか？すべてのツールはブラウザ内で100%ローカル実行されます。',
    tools: [
      { label: '4×6 スタジオ', href: '/' },
      { label: 'ピクセル定規', href: '/tools/pixel-ruler/' },
      { label: 'サイズ比較', href: '/tools/compare-sizes/' },
      { label: 'DPI 計算機', href: '/tools/dpi-calculator/' },
      { label: '塗り足し計算機', href: '/tools/print-bleed-calculator/' }
    ],
    footerHeading: '方法論 & 標準規格の信頼性',
    footerText: 'サイズライブラリのすべての仕様は、物理的な法定定義から計算され、管理基準に照らして監査されています。',
    footerStandards: 'ISO 216 • ASME Y14.1 • USPS DMM 201 • ICAO 9303',
    footerFinePrint: 'すべてのピクセル値は、明示された DPI 目標 (300, 150, 600) に対する正確な数学的乗算を使用しています。物理変換は国際協定に基づき <code>1 インチ = 25.4000 mm</code> を厳密に適用します。プリプレス余裕は商業印刷業界の標準慣行 (塗り足し 0.125" / 3.175 mm) を反映しています。'
  },
  zh: {
    meta: {
      title: '尺寸库: 照片、印刷与纸张尺寸大全 | 4x6photosize',
      description: '照片冲印、商业印刷材料与国际 ISO / ANSI 纸张标准的中央尺寸目录。已验证的尺寸、像素计算与印前规则。',
      ogTitle: '尺寸库 — 4x6photosize',
      ogDescription: '照片、印刷与纸张尺寸的中央目录，包含已验证的像素计算与印前标准。',
      twitterTitle: '尺寸库 — 4x6photosize',
      twitterDescription: '浏览已验证的照片、印刷与纸张尺寸标准，支持300 DPI像素尺寸。',
    },
    eyebrow: '标准尺寸目录 • 已审计标准',
    heading: '4x6photosize <span class="text-[#FFC000]">尺寸库</span>',
    intro: '权威、开放获取的物理与数字尺寸技术百科全书。涵盖照片格式、商业印刷前期与国际纸张工程标准的三个专业参考库。',
    statsTotal: '格式总数',
    statsTotalValue: '81',
    statsDomains: '核心领域',
    statsDomainsValue: '3个枢纽',
    statsAccuracy: '准确度',
    statsAccuracyValue: '100%',
    domains: [
      {
        title: '照片尺寸',
        badge: '摄影',
        accentColor: '#FFC000',
        stats: '22种已验证格式 • 300 / 150 / 600 DPI',
            href: '/photo-sizes/#master-table',
        summary: '涵盖标准快照、书桌相框、墙面画廊与国际护照生物识别的尺寸参考索引。',
        highlights: [
          '标准快照: 4×6 (4R), 5×7 (5R), 8×10 (8R)',
          '相机传感器裁切分析: 3:2 单反 vs 4:3 智能手机',
          '大幅面墙面艺术: 11×14, 16×20, 24×36, 全景',
          '官方护照: 美国 2×2", 英国/EU 35×45mm, 加拿大 50×70mm',
          '观看距离光学敏锐度公式 (DPI = 3438 ÷ 距离)'
        ],
        cta: '浏览照片尺寸'
      },
      {
        title: '商业印刷尺寸',
        badge: '印前 & 印刷',
        accentColor: '#29ABE2',
        stats: '22种商业标准 • 出血与安全边距',
            href: '/print-sizes/#print-table-section',
        summary: '名片、宣传册、直邮明信片、海报、横幅与USPS EDDM直邮的印前标准。',
        highlights: [
          '名片: 美国 3.5×2 英寸, 英国/EU 85×55 mm, 正方形 2.5×2.5 英寸',
          '明信片 & EDDM: 4×6 一等邮件, 6.5×9 & 6×11 EDDM 平张',
          '传单 & 辅料: 美国信纸 8.5×11, 半页 5.5×8.5, A4',
          '折页手册: 三折面板计算, 二折 11×17',
          '0.125" 出血规则, 安全区域与 CMYK 深黑油墨配方'
        ],
        cta: '浏览印刷尺寸'
      },
      {
        title: '纸张尺寸',
        badge: '国际标准',
        accentColor: '#FFFFFF',
        stats: '37种全球标准 • ISO 216 & ASME Y14.1',
            href: '/paper-sizes/#paper-table-section',
        summary: '涵盖ISO A系列、B系列、美式办公、ANSI工程、Arch蓝图与信封的公制与英制纸张全目录。',
        highlights: [
          'ISO 216 A系列: A0 至 A10 (Lichtenberg 1:√2 比例)',
          'ISO 216 B系列: B0, B1, B2, B3, B4, B5 海报与教科书格式',
          '北美办公: 信纸 (8.5×11), Legal, Tabloid, Junior Legal',
          '工程与蓝图: ANSI A–E & Arch A–E1',
          '信封: ISO 269 (DL, C4, C5, C6) & 美国商业 No. 10'
        ],
        cta: '浏览纸张尺寸'
      }
    ],
    sectionEyebrow: '即时查询',
    sectionHeading: '高意向快速基准',
    sectionIntro: '最常请求尺寸标准的快速并排对比。',
    tableHeaders: {
      name: '格式名称',
      domain: '领域',
      inches: '英寸',
      millimeters: '毫米',
      pixels: '300 DPI像素',
      ratio: '比例',
      guide: '参考指南'
    },
    viewSpecs: '查看规格 →',
    calloutEyebrow: '客户端工具',
    calloutHeading: '精密调整尺寸与印前计算器',
    calloutIntro: '需要调整图片尺寸、检查DPI清晰度、计算出血边距或测量屏幕像素？所有工具均在浏览器本地100%执行。',
    tools: [
      { label: '4×6 工作室', href: '/' },
      { label: '像素标尺', href: '/tools/pixel-ruler/' },
      { label: '尺寸对比器', href: '/tools/compare-sizes/' },
      { label: 'DPI 计算器', href: '/tools/dpi-calculator/' },
      { label: '印刷出血计算器', href: '/tools/print-bleed-calculator/' }
    ],
    footerHeading: '方法论与标准合规性',
    footerText: '尺寸库中的所有规格均基于物理法定定义计算，并接受管理标准审计。',
    footerStandards: 'ISO 216 • ASME Y14.1 • USPS DMM 201 • ICAO 9303',
    footerFinePrint: '所有像素值均基于声明的DPI目标 (300, 150, 600) 进行精确数学乘法计算。物理换算严格按国际协议 <code>1 英寸 = 25.4000 mm</code> 执行。印前余量反映商业印刷行业标准做法 (出血 0.125" / 3.175 mm)。'
  },
  fr: {
    meta: {
      title: 'Bibliothèque de Tailles : Photos, Impression et Papier | 4x6photosize',
      description: 'Répertoire central des tailles photo, supports d’impression commerciale et normes internationales ISO / ANSI. Dimensions vérifiées, calculs de pixels et règles de prépresse.',
      ogTitle: 'Bibliothèque de Tailles — 4x6photosize',
      ogDescription: 'Répertoire central des dimensions photo, impression et papier avec calculs de pixels vérifiés et normes de prépresse.',
      twitterTitle: 'Bibliothèque de Tailles — 4x6photosize',
      twitterDescription: 'Explorez les normes de taille photo, impression et papier vérifiées avec dimensions en pixels à 300 DPI.',
    },
    eyebrow: 'RÉFÉRENCE CANONIQUE DES TAILLES • NORMES AUDITÉES',
    heading: '4x6photosize <span class="text-[#FFC000]">Bibliothèque de Tailles</span>',
    intro: 'Encyclopédie technique faisant autorité, en libre accès, des dimensions physiques et numériques. Trois bibliothèques de référence spécialisées couvrant les formats photographiques, le prépresse d’impression commerciale et les normes d’ingénierie papier internationales.',
    statsTotal: 'TOTAL DES FORMATS',
    statsTotalValue: '81',
    statsDomains: 'DOMAINES PRINCIPAUX',
    statsDomainsValue: '3 HUBS',
    statsAccuracy: 'PRÉCISION',
    statsAccuracyValue: '100%',
    domains: [
      {
        title: 'FORMATS PHOTO',
        badge: 'PHOTOGRAPHIE',
        accentColor: '#FFC000',
        stats: '22 Formats Vérifiés • 300 / 150 / 600 DPI',
            href: '/photo-sizes/#master-table',
        summary: 'Index dimensionnel maître pour tirages standards, cadres de bureau, galeries murales et standards biométriques internationaux de passeport.',
        highlights: [
          'Tirages Standards: 4×6 (4R), 5×7 (5R), 8×10 (8R)',
          'Analyse de Recadrage Capteur: 3:2 Reflex vs 4:3 Smartphone',
          'Grand Format Murale: 11×14, 16×20, 24×36, Panoramas',
          'Passeports Officiels: US 2×2", UE/Royaume-Uni 35×45mm, Canada 50×70mm',
          'Formule d’Acuité Optique de Distance de Vision (DPI = 3438 ÷ Dist)'
        ],
        cta: 'EXPLORER LES FORMATS PHOTO'
      },
      {
        title: 'FORMATS D’IMPRESSION COMMERCIAUX',
        badge: 'PRÉPRESSE & IMPRIMERIE',
        accentColor: '#29ABE2',
        stats: '22 Standards Commerciaux • Fond Perdu & Zones de Sécurité',
            href: '/print-sizes/#print-table-section',
        summary: 'La norme prépresse pour cartes de visite, brochures, publipostage, affiches, banderoles et envois postaux EDDM USPS.',
        highlights: [
          'Cartes de Visite: US 3.5×2 po, UE/Royaume-Uni 85×55 mm, Carré 2.5×2.5 po',
          'Cartes Postales & EDDM: 4×6 Prioritaire, 6.5×9 & 6×11 EDDM à plat',
          'Flyers & Supports: Lettre US 8.5×11, Demi-page 5.5×8.5, A4',
          'Brochures Pliées: Mathématique Tri-pli, Bi-pli 11×17',
          'Règles de Fond Perdu 0,125", Zones de Sécurité et formules d’encre CMYK Rich Black'
        ],
        cta: 'EXPLORER LES FORMATS D’IMPRESSION'
      },
      {
        title: 'FORMATS PAPIER',
        badge: 'NORMES MONDIALES',
        accentColor: '#FFFFFF',
        stats: '37 Standards Mondiaux • ISO 216 & ASME Y14.1',
            href: '/paper-sizes/#paper-table-section',
        summary: 'Catalogue complet de papier métrique et impérial couvrant la série A ISO 216, série B, bureau US, ingénierie ANSI, plans ARCH et enveloppes.',
        highlights: [
          'Série A ISO 216: A0 à A10 (Ratio de Lichtenberg 1:√2)',
          'Série B ISO 216: B0, B1, B2, B3, B4, B5 Formats Poster & Manuels',
          'Bureau Nord-Américain: Lettre (8.5×11), Legal, Tabloid, Junior Legal',
          'Ingénierie & Plans: ANSI A–E & Arch A–E1',
          'Enveloppes: ISO 269 (DL, C4, C5, C6) & US Commercial No. 10'
        ],
        cta: 'EXPLORER LES FORMATS PAPIER'
      }
    ],
    sectionEyebrow: 'RECHERCHE INSTANTANÉE',
    sectionHeading: 'REFÉRENCES RAPIDES HAUTE INTENTION',
    sectionIntro: 'Comparaison rapide côte à côte des normes dimensionnelles les plus fréquemment demandées.',
    tableHeaders: {
      name: 'NOM DU FORMAT',
      domain: 'DOMÈNE',
      inches: 'POUCES',
      millimeters: 'MILLIMÈTRES',
      pixels: 'PIXELS @ 300 DPI',
      ratio: 'RAPPORT',
      guide: 'GUIDE DE RÉFÉRENCE'
    },
    viewSpecs: 'Voir les Spécifications →',
    calloutEyebrow: 'INSTRUMENTS CÔTÉ CLIENT',
    calloutHeading: 'REDIMENSIONNEURS DE PRÉCISION & CALCULATEURS DE PRÉPRESSE',
    calloutIntro: 'Besoin de redimensionner une image, vérifier la netteté DPI, résoudre les marges de fond perdu ou mesurer des pixels d’écran ? Tous les outils s’exécutent à 100% localement dans votre navigateur.',
    tools: [
      { label: 'STUDIO 4×6', href: '/' },
      { label: 'RÈGLE PIXEL', href: '/tools/pixel-ruler/' },
      { label: 'COMPARER LES TAILLES', href: '/tools/compare-sizes/' },
      { label: 'CALCULATEUR DPI', href: '/tools/dpi-calculator/' },
      { label: 'CALCULATEUR DE FOND PERDU', href: '/tools/print-bleed-calculator/' }
    ],
    footerHeading: 'MÉTHODOLOGIE & CONFIANCE DANS LES NORMES',
    footerText: 'Chaque spécification de notre Bibliothèque de Tailles est calculée à partir de définitions légales physiques et auditée selon les normes en vigueur.',
    footerStandards: 'ISO 216 • ASME Y14.1 • USPS DMM 201 • ICAO 9303',
    footerFinePrint: 'Toutes les valeurs de pixels utilisent une multiplication mathématique exacte par rapport aux cibles DPI indiquées (300, 150, 600). Les conversions physiques appliquent strictement <code>1 pouce = 25.4000 mm</code> conformément à l’accord international. Les tolérances de prépresse reflètent les pratiques standards de l’industrie de l’imprimerie commerciale (fond perdu de 0,125" / 3,175 mm).'
  },
  de: {
    meta: {
      title: 'Größenbibliothek: Foto, Druck & Papiermaße | 4x6photosize',
      description: 'Zentrales Verzeichnis für Fotoformate, kommerzielle Druckmaterialien und internationale ISO / ANSI-Papierstandards. Geprüfte Abmessungen, Pixelberechnungen und Druckvorstufenregeln.',
      ogTitle: 'Größenbibliothek — 4x6photosize',
      ogDescription: 'Zentrales Verzeichnis der Foto-, Druck- und Papiermaße mit geprüften Pixelberechnungen und Druckvorstufennormen.',
      twitterTitle: 'Größenbibliothek — 4x6photosize',
      twitterDescription: 'Entdecken Sie geprüfte Foto-, Druck- und Papierformatstandards mit Pixelmaßen bei 300 DPI.',
    },
    eyebrow: 'KAONISCHES VERZEICHNIS DER GRÖSSEN • GEPRÜFTE NORMEN',
    heading: '4x6photosize <span class="text-[#FFC000]">Größenbibliothek</span>',
    intro: 'Das maßgebliche, frei zugängliche technische Nachschlagewerk für physische und digitale Abmessungen. Drei spezialisierte Referenzbibliotheken für Fotoformate, kommerziellen Druckvorstufen und internationale Papiernormen.',
    statsTotal: 'GESAMTZAHL DER FORMATE',
    statsTotalValue: '81',
    statsDomains: 'KERNBEREICHE',
    statsDomainsValue: '3 HUBS',
    statsAccuracy: 'GENAUIGKEIT',
    statsAccuracyValue: '100%',
    domains: [
      {
        title: 'FOTOFORMATE',
        badge: 'FOTOGRAFIE',
        accentColor: '#FFC000',
        stats: '22 Geprüfte Formate • 300 / 150 / 600 DPI',
            href: '/photo-sizes/#master-table',
        summary: 'Masterdimensionalindex für Standard-Schnappschüsse, Tischrahmen, Wandgalerien und internationale biometrische Passstandards.',
        highlights: [
          'Standardabzüge: 4×6 (4R), 5×7 (5R), 8×10 (8R)',
          'Kamerasensor-Beschnitt-Analyse: 3:2 DSLR vs 4:3 Smartphone',
          'Großformatige Wandkunst: 11×14, 16×20, 24×36, Panoramen',
          'Offizielle Pässe: US 2×2", UK/EU 35×45mm, Kanada 50×70mm',
          'Formel für Sehentfernung und optische Schärfe (DPI = 3438 ÷ Dist)'
        ],
        cta: 'FOTOFORMATE ENTDECKEN'
      },
      {
        title: 'KOMMERZIELLE DRUCKFORMATE',
        badge: 'DRUCKVORSTUFE & DRUCKEREI',
        accentColor: '#29ABE2',
        stats: '22 Kommerzielle Standards • Beschnitt & Sicherheitsränder',
            href: '/print-sizes/#print-table-section',
        summary: 'Der Druckvorstufenstandard für Visitenkarten, Broschüren, Direktwerbung, Poster, Banner und USPS EDDM-Postsendungen.',
        highlights: [
          'Visitenkarten: US 3.5×2 in, UK/EU 85×55 mm, Quadrat 2.5×2.5 in',
          'Postkarten & EDDM: 4×6 Erstklassig, 6.5×9 & 6×11 EDDM Flach',
          'Flyer & Begleitmaterial: US Letter 8.5×11, Halbe Seite 5.5×8.5, A4',
          'Gefalzte Broschüren: Tri-Fold Panel-Mathematik, Bi-Fold 11×17',
          '0,125" Beschnittregeln, Sicherheitsbereiche und CMYK Rich Black Tintenformeln'
        ],
        cta: 'DRUCKFORMATE ENTDECKEN'
      },
      {
        title: 'PAPIERFORMATE',
        badge: 'WELTWEITE NORMEN',
        accentColor: '#FFFFFF',
        stats: '37 Weltweite Standards • ISO 216 & ASME Y14.1',
            href: '/paper-sizes/#paper-table-section',
        summary: 'Umfassender metrischer und imperiale Papierkatalog über ISO A-Serie, B-Serie, US-Büro, ANSI-Engineering, Arch-Blueprints und Umschläge.',
        highlights: [
          'ISO 216 A-Serie: A0 bis A10 (Lichtenberg 1:√2 Verhältnis)',
          'ISO 216 B-Serie: B0, B1, B2, B3, B4, B5 Plakat- & Lehrbuchformate',
          'Nordamerikanisches Büro: Letter (8.5×11), Legal, Tabloid, Junior Legal',
          'Engineering & Pläne: ANSI A–E & Arch A–E1',
          'Umschläge: ISO 269 (DL, C4, C5, C6) & US Commercial No. 10'
        ],
        cta: 'PAPIERFORMATE ENTDECKEN'
      }
    ],
    sectionEyebrow: 'SCHNELLNACHSCHLAG',
    sectionHeading: 'HOCHINTENTIVE SCHNELL-VERGLEICHE',
    sectionIntro: 'Schneller Seitenvergleich der am häufigsten nachgefragten dimensionalen Standards.',
    tableHeaders: {
      name: 'FORMATNAME',
      domain: 'BEREICH',
      inches: 'ZOLL',
      millimeters: 'MILLIMETER',
      pixels: 'PIXEL @ 300 DPI',
      ratio: 'VERHÄLTNIS',
      guide: 'REFERENZHANDBUCH'
    },
    viewSpecs: 'Spezifikationen anzeigen →',
    calloutEyebrow: 'INSTRUMENTE AUF CLIENT-SEITE',
    calloutHeading: 'PRÄZISE SKALIERER & DRUCKVORSTUFEN-RECHNER',
    calloutIntro: 'Bild skalieren, DPI-Schärfe prüfen, Beschnittmargen berechnen oder Bildschirmpixel messen? Alle Tools laufen zu 100% lokal in Ihrem Browser.',
    tools: [
      { label: '4×6 FOTOSTUDIO', href: '/' },
      { label: 'PIXEL-LINEAL', href: '/tools/pixel-ruler/' },
      { label: 'FORMATE VERGLEICHEN', href: '/tools/compare-sizes/' },
      { label: 'DPI-RECHNER', href: '/tools/dpi-calculator/' },
      { label: 'BESCHNITT-RECHNER', href: '/tools/print-bleed-calculator/' }
    ],
    footerHeading: 'METHODIK & VERTRAUEN IN DIE NORMEN',
    footerText: 'Jede Spezifikation unserer Größenbibliothek wird aus physikalischen gesetzlichen Definitionen berechnet und gegen geltende Normen geprüft.',
    footerStandards: 'ISO 216 • ASME Y14.1 • USPS DMM 201 • ICAO 9303',
    footerFinePrint: 'Alle Pixelwerte basieren auf exakter mathematischer Multiplikation gegenüber den angegebenen DPI-Zielwerten (300, 150, 600). Physische Umrechnungen gelten streng nach <code>1 Zoll = 25.4000 mm</code> gemäß internationaler Abkommen. Druckvorstufen-Toleranzen spiegeln die gängigen kommerziellen Druckindustriepraktiken wider (0,125" / 3,175 mm Beschnittmarge).'
  },
  pt: {
    meta: {
      title: 'Biblioteca de Tamanhos: Fotos, Impressão e Papel | 4x6photosize',
      description: 'Diretório central de tamanhos de foto, materiais de impressão comercial e padrões internacionais ISO / ANSI. Dimensões verificadas, cálculos de pixels e regras de pré-impressão.',
      ogTitle: 'Biblioteca de Tamanhos — 4x6photosize',
      ogDescription: 'Diretório central de dimensões de foto, impressão e papel com cálculos de pixels verificados e padrões de pré-impressão.',
      twitterTitle: 'Biblioteca de Tamanhos — 4x6photosize',
      twitterDescription: 'Explore padrões verificados de tamanho de foto, impressão e papel com dimensões em pixels a 300 DPI.',
    },
    eyebrow: 'DIRETÓRIO CANÔNICO DE TAMANHOS • PADRÕES AUDITADOS',
    heading: '4x6photosize <span class="text-[#FFC000]">Biblioteca de Tamanhos</span>',
    intro: 'Enciclopédia técnica autoritativa de acesso aberto sobre dimensões físicas e digitais. Três bibliotecas de referência especializadas que abrangem formatos fotográficos, pré-impressão comercial e padrões internacionais de engenharia de papel.',
    statsTotal: 'TOTAL DE FORMATOS',
    statsTotalValue: '81',
    statsDomains: 'DOMÍNIOS PRINCIPAIS',
    statsDomainsValue: '3 HUBS',
    statsAccuracy: 'PRECISÃO',
    statsAccuracyValue: '100%',
    domains: [
      {
        title: 'TAMANHOS DE FOTO',
        badge: 'FOTOGRAFIA',
        accentColor: '#FFC000',
        stats: '22 Formatos Verificados • 300 / 150 / 600 DPI',
            href: '/photo-sizes/#master-table',
        summary: 'Índice dimensional mestre para cópias padrão, porta-retratos de mesa, galerias de parede e padrões biométricos internacionais de passaporte.',
        highlights: [
          'Cópias Padrão: 4×6 (4R), 5×7 (5R), 8×10 (8R)',
          'Análise de Corte de Sensor da Câmera: 3:2 DSLR vs 4:3 Smartphone',
          'Arte de Parede em Formato Grande: 11×14, 16×20, 24×36, Panoramas',
          'Passaportes Oficiais: EUA 2×2", UE/Reino Unido 35×45mm, Canadá 50×70mm',
          'Fórmula de Acuidade Óptica de Distância de Visualização (DPI = 3438 ÷ Dist)'
        ],
        cta: 'EXPLORAR TAMANHOS DE FOTO'
      },
      {
        title: 'TAMANHOS DE IMPRESSÃO COMERCIAL',
        badge: 'PRÉ-IMPRESSÃO & IMPRESSÃO',
        accentColor: '#29ABE2',
        stats: '22 Padrões Comerciais • Sangria & Zonas Seguras',
            href: '/print-sizes/#print-table-section',
        summary: 'O padrão de pré-impressão para cartões de visita, catálogos, mala direta, pôsteres, banners e envios postais EDDM dos EUA.',
        highlights: [
          'Cartões de Visita: EUA 3.5×2 in, UE/Reino Unido 85×55 mm, Quadrado 2.5×2.5 in',
          'Postais & EDDM: 4×6 Primeira Classe, 6.5×9 & 6×11 EDDM Planos',
          'Flyers & Materiais: Carta EUA 8.5×11, Meia Página 5.5×8.5, A4',
          'Folos Dobrados: Matemática de Tri-Dobro, Bi-Dobro 11×17',
          'Regras de Sangria de 0,125", Áreas Seguras e fórmulas de tinta CMYK Rich Black'
        ],
        cta: 'EXPLORAR TAMANHOS DE IMPRESSÃO'
      },
      {
        title: 'TAMANHOS DE PAPEL',
        badge: 'NORMAS GLOBAIS',
        accentColor: '#FFFFFF',
        stats: '37 Normas Globais • ISO 216 & ASME Y14.1',
            href: '/paper-sizes/#paper-table-section',
        summary: 'Catálogo completo de papel métrico e imperial sobre a Série A ISO 216, Série B, Escritório dos EUA, Engenharia ANSI, Plantas Arch e Envelopes.',
        highlights: [
          'Série A ISO 216: A0 a A10 (Proporção de Lichtenberg 1:√2)',
          'Série B ISO 216: B0, B1, B2, B3, B4, B5 Formatos de Pôster e Livro Didático',
          'Escritório Norte-Americano: Carta (8.5×11), Legal, Tabloid, Junior Legal',
          'Engenharia e Plantas: ANSI A–E & Arch A–E1',
          'Envelopes: ISO 269 (DL, C4, C5, C6) & Comercial No. 10 dos EUA'
        ],
        cta: 'EXPLORAR TAMANHOS DE PAPEL'
      }
    ],
    sectionEyebrow: 'CONSULTA IMEDIATA',
    sectionHeading: 'REFERÊNCIAS RÁPIDAS DE ALTA INTENÇÃO',
    sectionIntro: 'Comparação rápida lado a lado dos padrões dimensionais mais comumente solicitados.',
    tableHeaders: {
      name: 'NOME DO FORMATO',
      domain: 'DOMÍNIO',
      inches: 'POLEGADAS',
      millimeters: 'MILÍMETROS',
      pixels: 'PIXEIS @ 300 DPI',
      ratio: 'PROPORÇÃO',
      guide: 'GUIA DE REFERÊNCIA'
    },
    viewSpecs: 'Ver Especificações →',
    calloutEyebrow: 'INSTRUMENTOS DO LADO DO CLIENTE',
    calloutHeading: 'REDIMENSIONADORES DE PRECISÃO & CALCULADORAS DE PRÉ-IMPRESSÃO',
    calloutIntro: 'Precisa redimensionar uma imagem, verificar nitidez DPI, resolver margens de sangria ou medir pixels de tela? Todas as ferramentas são executadas 100% localmente no seu navegador.',
    tools: [
      { label: 'ESTÚDIO 4×6', href: '/' },
      { label: 'RÉGUA DE PÍXEIS', href: '/tools/pixel-ruler/' },
      { label: 'COMPARAR TAMANHOS', href: '/tools/compare-sizes/' },
      { label: 'CALCULADORA DPI', href: '/tools/dpi-calculator/' },
      { label: 'CALCULADORA DE SANGRIA', href: '/tools/print-bleed-calculator/' }
    ],
    footerHeading: 'METODOLOGIA & CONFIANÇA NOS PADRÕES',
    footerText: 'Cada especificação em nossa Biblioteca de Tamanhos é calculada a partir de definições legais físicas e auditada conforme normas regulatórias.',
    footerStandards: 'ISO 216 • ASME Y14.1 • USPS DMM 201 • ICAO 9303',
    footerFinePrint: 'Todos os valores de pixels usam multiplicação matemática exata em relação aos alvos DPI declarados (300, 150, 600). Conversões físicas aplicam estritamente <code>1 polegada = 25.4000 mm</code> por acordo internacional. Tolerações de pré-impressão refletem as práticas padrão da indústria de impressão comercial (margem de sangria de 0,125" / 3,175 mm).'
  },
  ko: {
    meta: {
      title: '사이즈 라이브러리: 사진, 인쇄 및 용지 규격 | 4x6photosize',
      description: '사진 인쇄물, 상업 인쇄 재료 및 국제 ISO / ANSI 용지 표준의 중앙 사이즈 디렉토리. 검증된 치수, 픽셀 계산 및 프리프레스 규칙.',
      ogTitle: '사이즈 라이브러리 — 4x6photosize',
      ogDescription: '사진, 인쇄 및 용지 치수의 중앙 디렉토리. 검증된 픽셀 계산 및 프리프레스 표준.',
      twitterTitle: '사이즈 라이브러리 — 4x6photosize',
      twitterDescription: '검증된 사진, 인쇄 및 용지 크기 표준을 살펴보세요. 300 DPI 픽셀 치수.',
    },
    eyebrow: '정규 사이즈 디렉토리 • 감사 완료 표준',
    heading: '4x6photosize <span class="text-[#FFC000]">사이즈 라이브러리</span>',
    intro: '물리적 및 디지털 치수에 대한 권위 있는 오픈 액세스 기술 백과사전. 사진 형식, 상업 인쇄 프리프레스, 국제 용지 엔지니어링 표준을 다루는 3개의 전문 참조 라이브러리.',
    statsTotal: '총 형식 수',
    statsTotalValue: '81',
    statsDomains: '핵심 영역',
    statsDomainsValue: '3개 허브',
    statsAccuracy: '정확도',
    statsAccuracyValue: '100%',
    domains: [
      {
        title: '사진 규격',
        badge: '사진',
        accentColor: '#FFC000',
        stats: '22개 검증된 형식 • 300 / 150 / 600 DPI',
            href: '/photo-sizes/#master-table',
        summary: '표준 스냅샷, 탁상용 액자, 벽면 갤러리 및 국제 여권 생체 정보를 다루는 치수 참조 인덱스.',
        highlights: [
          '표준 인화: 4×6 (4R), 5×7 (5R), 8×10 (8R)',
          '카메라 센서 크롭 분석: 3:2 DSLR vs 4:3 스마트폰',
          '대형 월아트: 11×14, 16×20, 24×36, 파노라마',
          '공식 여권: 미국 2×2", 영국/EU 35×45mm, 캐나다 50×70mm',
          '시청 거리 시각 예리도 공식 (DPI = 3438 ÷ 거리)'
        ],
        cta: '사진 규격 보기'
      },
      {
        title: '상업 인쇄 규격',
        badge: '프리프레스 & 인쇄',
        accentColor: '#29ABE2',
        stats: '22개 상업 표준 • 도련(Bleed) 및 안전 여백',
            href: '/print-sizes/#print-table-section',
        summary: '명함, 브로셔, 다이렉트 메일 엽서, 포스터, 배너 및 USPS EDDM 우편물용 프리프레스 표준.',
        highlights: [
          '명함: 미국 3.5×2 인치, 영국/EU 85×55 mm, 정사각형 2.5×2.5 인치',
          '엽서 및 EDDM: 4×6 일등 우편, 6.5×9 및 6×11 EDDM 평판',
          '전단지 및 자료: 미국 편지 용지 8.5×11, 반쪽 페이지 5.5×8.5, A4',
          '접지 브로셔: 삼단접기 패널 계산, 이단접기 11×17',
          '0.125" 도련 규칙, 안전 영역 및 CMYK 리치 블랙 잉크 공식'
        ],
        cta: '인쇄 규격 보기'
      },
      {
        title: '용지 규격',
        badge: '글로벌 표준',
        accentColor: '#FFFFFF',
        stats: '37개 글로벌 표준 • ISO 216 & ASME Y14.1',
            href: '/paper-sizes/#paper-table-section',
        summary: 'ISO A 시리즈, B 시리즈, 미국 사무실, ANSI 엔지니어링, Arch 청사진 및 봉투를 포괄하는 미터법 및 야드파운드법 용지 전체 카탈로그.',
        highlights: [
          'ISO 216 A 시리즈: A0부터 A10까지 (리히텐베르크 1:√2 비율)',
          'ISO 216 B 시리즈: B0, B1, B2, B3, B4, B5 포스터 및 교과서 형식',
          '북미 사무실: 레터 (8.5×11), 리걸, 타블로이드, 주니어 리걸',
          '엔지니어링 및 청사진: ANSI A–E & Arch A–E1',
          '봉투: ISO 269 (DL, C4, C5, C6) & 미국 상업용 No. 10'
        ],
        cta: '용지 규격 보기'
      }
    ],
    sectionEyebrow: '즉시 조회',
    sectionHeading: '고의도 빠른 벤치마크',
    sectionIntro: '가장 일반적으로 요청되는 치수 표준의 신속한 측면 비교.',
    tableHeaders: {
      name: '형식 이름',
      domain: '영역',
      inches: '인치',
      millimeters: '밀리미터',
      pixels: '300 DPI 픽셀',
      ratio: '비율',
      guide: '참조 가이드'
    },
    viewSpecs: '사양 보기 →',
    calloutEyebrow: '클라이언트 측 계측기',
    calloutHeading: '정밀 리사이저 및 프리프레스 계산기',
    calloutIntro: '이미지 크기 조정, DPI 선명도 확인, 도련 마진 계산 또는 화면 픽셀 측정이 필요하신가요? 모든 도구는 브라우저 내에서 100% 로컬로 실행됩니다.',
    tools: [
      { label: '4×6 사진 스튜디오', href: '/' },
      { label: '픽셀 자', href: '/tools/pixel-ruler/' },
      { label: '크기 비교기', href: '/tools/compare-sizes/' },
      { label: 'DPI 계산기', href: '/tools/dpi-calculator/' },
      { label: '인쇄 도련 계산기', href: '/tools/print-bleed-calculator/' }
    ],
    footerHeading: '방법론 및 표준 신뢰성',
    footerText: '사이즈 라이브러리의 모든 사양은 물리적 법정 정의에서 계산되며 관리 기준에 따라 감사됩니다.',
    footerStandards: 'ISO 216 • ASME Y14.1 • USPS DMM 201 • ICAO 9303',
    footerFinePrint: '모든 픽셀 값은 지정된 DPI 목표 값 (300, 150, 600)에 대한 정확한 수학적 곱셈을 사용합니다. 물리 변환은 국제 협정에 따라 <code>1 인치 = 25.4000 mm</code>를 엄격하게 적용합니다. 프리프레스 여유는 상업 인쇄 업계의 표준 관행 (도련 0.125" / 3.175 mm 여백)을 반영합니다.'
  },
  it: {
    meta: {
      title: 'Biblioteca Dimensioni: Foto, Stampa e Carta | 4x6photosize',
      description: 'Directory centrale delle dimensioni foto, materiali di stampa commerciale e standard internazionali ISO / ANSI. Dimensioni verificate, calcoli pixel e regole di prestampa.',
      ogTitle: 'Biblioteca Dimensioni — 4x6photosize',
      ogDescription: 'Directory centrale delle dimensioni foto, stampa e carta con calcoli pixel verificati e standard di prestampa.',
      twitterTitle: 'Biblioteca Dimensioni — 4x6photosize',
      twitterDescription: 'Esplora standard verificati di dimensioni foto, stampa e carta con dimensioni pixel a 300 DPI.',
    },
    eyebrow: 'DIRECTORY CANONICO DELLE DIMENSIONI • STANDARD VERIFICATI',
    heading: '4x6photosize <span class="text-[#FFC000]">Biblioteca Dimensioni</span>',
    intro: 'Enciclopedia tecnica autorevole ad accesso aperto sulle dimensioni fisiche e digitali. Tre biblioteche di riferimento specializzate che coprono formati fotografici, prestampa commerciale e standard internazionali di ingegneria della carta.',
    statsTotal: 'TOTALE FORMATI',
    statsTotalValue: '81',
    statsDomains: 'DOMINI PRINCIPALI',
    statsDomainsValue: '3 HUB',
    statsAccuracy: 'PRECISIONE',
    statsAccuracyValue: '100%',
    domains: [
      {
        title: 'FORMATI FOTO',
        badge: 'FOTOGRAFIA',
        accentColor: '#FFC000',
        stats: '22 Formati Verificati • 300 / 150 / 600 DPI',
            href: '/photo-sizes/#master-table',
        summary: 'Indice dimensionale master per stampe standard, cornici da scrivania, gallerie a parete e standard biometrici internazionali per passaporto.',
        highlights: [
          'Stampe Standard: 4×6 (4R), 5×7 (5R), 8×10 (8R)',
          'Analisi Ritaglio Sensore: 3:2 DSLR vs 4:3 Smartphone',
          'Arte a Parete Grande Formato: 11×14, 16×20, 24×36, Panorami',
          'Passaporti Ufficiali: USA 2×2", UK/UE 35×45mm, Canada 50×70mm',
          'Formula di Acuità Ottica della Distanza di Visione (DPI = 3438 ÷ Dist)'
        ],
        cta: 'ESPLORA FORMATI FOTO'
      },
      {
        title: 'DIMENSIONI DI STAMPA COMMERCIALI',
        badge: 'PRESTAMPA & STAMPA',
        accentColor: '#29ABE2',
        stats: '22 Standard Commerciali • Sanguatura & Zone di Sicurezza',
            href: '/print-sizes/#print-table-section',
        summary: 'Lo standard di prestampa per biglietti da visita, brochure, posta diretta, poster, banner e invii postali EDDM USPS.',
        highlights: [
          'Biglietti da Visita: USA 3.5×2 in, UK/UE 85×55 mm, Quadrato 2.5×2.5 in',
          'Cartoline & EDDM: 4×6 Prima Classe, 6.5×9 & 6×11 EDDM Planari',
          'Volantini & Materiale: Lettera USA 8.5×11, Mezza Pagina 5.5×8.5, A4',
          'Brochure Piegate: Matematica Tri-Piega, Bi-Piega 11×17',
          'Regole di Sanguatura 0,125", Zone di Sicurezza e formule inchiostro CMYK Rich Black'
        ],
        cta: 'ESPLORA DIMENSIONI DI STAMPA'
      },
      {
        title: 'FORMATI CARTA',
        badge: 'STANDARD GLOBALI',
        accentColor: '#FFFFFF',
        stats: '37 Standard Globali • ISO 216 & ASME Y14.1',
            href: '/paper-sizes/#paper-table-section',
        summary: 'Catalogo completo di carta metrica e imperiale su Serie A ISO 216, Serie B, Ufficio USA, Ingegneria ANSI, Progetti Arch e Buste.',
        highlights: [
          'Serie A ISO 216: A0 fino a A10 (Rapporto di Lichtenberg 1:√2)',
          'Serie B ISO 216: B0, B1, B2, B3, B4, B5 Formati Poster e Libri di Testo',
          'Ufficio Nord Americano: Lettera (8.5×11), Legale, Tabloid, Junior Legale',
          'Ingegneria e Progetti: ANSI A–E & Arch A–E1',
          'Buste: ISO 269 (DL, C4, C5, C6) & USA Commerciale No. 10'
        ],
        cta: 'ESPLORA FORMATI CARTA'
      }
    ],
    sectionEyebrow: 'RICERCA ISTANTANEA',
    sectionHeading: 'REFERENZE RAPIDE AD ALTA INTENZIONE',
    sectionIntro: 'Confronto rapido fianco a fianco degli standard dimensionali più comunemente richiesti.',
    tableHeaders: {
      name: 'NOME FORMATO',
      domain: 'DOMINIO',
      inches: 'POLlicI',
      millimeters: 'MILLIMETRI',
      pixels: 'PIXEL @ 300 DPI',
      ratio: 'RAPPORTO',
      guide: 'GUIDA DI RIFERIMENTO'
    },
    viewSpecs: 'Visualizza Specifiche →',
    calloutEyebrow: 'STRUMENTI LATO CLIENT',
    calloutHeading: 'RIDIMENSIONATORI DI PRECISIONE & CALCOLATORI DI PRESTAMPA',
    calloutIntro: 'Hai bisogno di ridimensionare un’immagine, verificare la nitidezza DPI, risolvere i margini di sanguatura o misurare i pixel dello schermo? Tutti gli strumenti vengono eseguiti al 100% localmente nel tuo browser.',
    tools: [
      { label: 'STUDIO 4×6', href: '/' },
      { label: 'RIGHELLO PIXEL', href: '/tools/pixel-ruler/' },
      { label: 'CONFRONTA DIMENSIONI', href: '/tools/compare-sizes/' },
      { label: 'CALCOLATRICE DPI', href: '/tools/dpi-calculator/' },
      { label: 'CALCOLATRICE DI SANGUATURA', href: '/tools/print-bleed-calculator/' }
    ],
    footerHeading: 'METODOLOGIA & AFFIDABILITÀ DEGLI STANDARD',
    footerText: 'Ogni specifica nella nostra Biblioteca Dimensioni è calcolata a partire da definizioni legali fisiche e verificata secondo le norme vigenti.',
    footerStandards: 'ISO 216 • ASME Y14.1 • USPS DMM 201 • ICAO 9303',
    footerFinePrint: 'Tutti i valori pixel utilizzano moltiplicazione matematica esatta rispetto ai target DPI dichiarati (300, 150, 600). Le conversioni fisiche applicano rigorosamente <code>1 pollice = 25.4000 mm</code> secondo accordo internazionale. Le tolleranze di prestampa riflettono le pratiche standard dell’industria della stampa commerciale (margine di sanguatura 0,125" / 3,175 mm).'
  },
};