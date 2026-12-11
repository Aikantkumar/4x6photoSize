import type { Lang } from '../ui';

export interface PhotoSizesCopy {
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
  statsFormats: string;
  statsFormatsValue: string;
  statsBenchmark: string;
  statsBenchmarkValue: string;
  statsFlagship: string;
  statsFlagshipValue: string;
  jumpToSection: string;
  jumpMaster: string;
  jumpSensor: string;
  jumpDistance: string;
  jumpBiometric: string;
  jumpSources: string;
  masterHeading: string;
  masterIntro: string;
  searchPlaceholder: string;
  filterAll: string;
  filterStandard: string;
  filterLarge: string;
  filterSquare: string;
  filterPanoramic: string;
  filterBiometric: string;
  tableHeaders: {
    format: string;
    dimensions: string;
    ratio: string;
    px300: string;
    px150: string;
    px600: string;
    sensorCrop: string;
    action: string;
  };
  flagship: string;
  copyBtn: string;
  sensorEyebrow: string;
  sensorHeading: string;
  sensorIntro: string;
  sensorRatio: string;
  sensorHardware: string;
  sensorTypical: string;
  sensorPerfectFit: string;
  sensorCropRisk: string;
  goldenRuleHeading: string;
  distanceEyebrow: string;
  distanceHeading: string;
  distanceIntro: string;
  distanceTableHeaders: {
    distance: string;
    context: string;
    minDpi: string;
    targetPpi: string;
    opticalLimit: string;
  };
  opticalFormula: string;
  biometricEyebrow: string;
  biometricHeading: string;
  biometricIntro: string;
  countryUs: string;
  countryUsBadge: string;
  countryEu: string;
  countryEuBadge: string;
  countryCa: string;
  countryCaBadge: string;
  sizeLabels: {
    size: string;
    pixels: string;
    headHeight: string;
    eyeLine: string;
    background: string;
    topMargin: string;
    reverseStamp: string;
  };
  toolsEyebrow: string;
  toolsHeading: string;
  toolsIntro: string;
  tools: Array<{ label: string; href: string }>;
  sourcesHeading: string;
  sourcesSubtext: string;
  confidenceLabel: string;
  auditedLabel: string;
  methodologyNote: string;
  sources: Array<{ name: string; desc: string; url: string }>;
}

export const dict: Record<Lang, PhotoSizesCopy> = {
  en: {
    meta: {
      title: 'Photo Sizes Reference Library: Dimensions, Pixels & Aspect Ratios | 4x6photosize',
      description: 'Authoritative, verified photo print size reference guide. Exact pixel dimensions at 300, 150, and 600 DPI, sensor aspect ratio compatibility (3:2 vs 4:3), and ICAO biometric standards.',
      ogTitle: 'Photo Sizes Reference Library — 4x6photosize',
      ogDescription: 'Verified photo print sizes with exact pixel dimensions at 300, 150, and 600 DPI, sensor crop analysis, and biometric passport standards.',
      twitterTitle: 'Photo Sizes Reference Library — 4x6photosize',
      twitterDescription: 'Complete photo size reference: dimensions, pixels at 300/150/600 DPI, aspect ratios, and sensor crop behavior.',
    },
    eyebrow: 'CANONICAL REFERENCE • STANDARDS AUDITED 2026',
    heading: 'PHOTO SIZES <span class="text-[#FFC000]">REFERENCE LIBRARY</span>',
    intro: 'The complete technical index of photographic print formats, exact pixel dimensions at 300, 150, and 600 DPI, camera sensor crop calculations, and international biometric standards.',
    statsFormats: 'VERIFIED FORMATS',
    statsFormatsValue: '22 STANDARDS',
    statsBenchmark: 'LAB BENCHMARK',
    statsBenchmarkValue: '300 DPI',
    statsFlagship: 'FLAGSHIP SNAPSHOT',
    statsFlagshipValue: '4 × 6 IN (2:3)',
    jumpToSection: 'JUMP TO SECTION:',
    jumpMaster: 'Master Dimension Table',
    jumpSensor: 'Camera Sensor & Crop Guide',
    jumpDistance: 'Resolution vs Distance',
    jumpBiometric: 'Biometrics & Passports',
    jumpSources: 'Audit & Sources',
    masterHeading: 'MASTER PHOTO PRINT SPECIFICATIONS TABLE',
    masterIntro: 'Physical dimensions, aspect ratios, exact pixel dimensions, and camera sensor crop characteristics.',
    searchPlaceholder: 'FILTER SIZES (e.g. 4x6, 8x10)...',
    filterAll: 'ALL SIZES (22)',
    filterStandard: 'STANDARD PRINTS',
    filterLarge: 'WALL & LARGE FORMAT',
    filterSquare: 'SQUARE (1:1)',
    filterPanoramic: 'PANORAMIC',
    filterBiometric: 'PASSPORT & BIOMETRIC',
    tableHeaders: {
      format: 'FORMAT / SIZE',
      dimensions: 'DIMENSIONS (IN / MM)',
      ratio: 'ASPECT RATIO',
      px300: '300 DPI PIXELS (LAB)',
      px150: '150 DPI (MIN)',
      px600: '600 DPI (ARCHIVE)',
      sensorCrop: 'SENSOR CROP BEHAVIOR',
      action: 'ACTION'
    },
    flagship: 'FLAGSHIP',
    copyBtn: 'COPY',
    sensorEyebrow: 'PREPRESS MATHEMATICS',
    sensorHeading: 'CAMERA SENSOR RATIOS VS. <span class="text-[#FFC000]">PRINT SHAPES</span>',
    sensorIntro: 'Why do photos get cropped at the print lab? Digital camera sensors and photographic paper sizes originated in different eras with conflicting aspect ratios. Mismatches force either automatic cropping or unwanted white margins.',
    sensorRatio: 'RATIO:',
    sensorHardware: 'HARDWARE STANDARD',
    sensorTypical: 'TYPICAL HARDWARE:',
    sensorPerfectFit: 'PERFECT ZERO-CROP PRINTS:',
    sensorCropRisk: 'CROP RISK:',
    goldenRuleHeading: 'THE 4X6 VS 8X10 CROPPING PARADOX EXPLAINED',
    distanceEyebrow: 'HUMAN VISUAL ACUITY',
    distanceHeading: 'RESOLUTION VS. <span class="text-[#FFC000]">VIEWING DISTANCE</span>',
    distanceIntro: 'The human eye resolves approximately 1 arcminute (1/60th of a degree). This optical constant dictates that required DPI drops proportionally as viewing distance increases. A 24×36 inch wall print does not require 300 DPI because nobody examines it from 10 inches away.',
    distanceTableHeaders: {
      distance: 'VIEWING DISTANCE',
      context: 'COMMON REAL-WORLD USE CASE',
      minDpi: 'PRACTICAL RULE OF THUMB',
      targetPpi: 'OPTIMAL RETINA TARGET',
      opticalLimit: 'OPTICAL LIMIT (3438 ÷ distance)'
    },
    opticalFormula: 'OPTICAL FORMULA: DPI ≈ 3438 ÷ (Distance in inches)',
    biometricEyebrow: 'GOVERNMENT & TRAVEL SPECIFICATIONS',
    biometricHeading: 'INTERNATIONAL <span class="text-[#FFC000]">PASSPORT & BIOMETRIC</span> STANDARDS',
    biometricIntro: 'Biometric identity documentation strictly regulates head size, eye level height, facial expression, and background neutrality. Submitting incorrect physical or pixel dimensions causes immediate passport rejection.',
    countryUs: 'UNITED STATES',
    countryUsBadge: 'STATE DEPT',
    countryEu: 'UK & EU SCHENGEN',
    countryEuBadge: 'ICAO 9303',
    countryCa: 'CANADA',
    countryCaBadge: 'PASSPORT CAN',
    sizeLabels: {
      size: 'SIZE:',
      pixels: 'PIXELS @ 300 DPI:',
      headHeight: 'HEAD HEIGHT:',
      eyeLine: 'EYE LINE FROM BASE:',
      background: 'BACKGROUND:',
      topMargin: 'TOP MARGIN:',
      reverseStamp: 'REVERSE STAMP:'
    },
    toolsEyebrow: 'CLIENT-SIDE PRECISION TOOLS',
    toolsHeading: 'NEED TO RESIZE OR CROP A PHOTO TO EXACT SPECS?',
    toolsIntro: 'Use our 100% private in-browser resizing studios with zero server upload. Instant pixel perfection, bleed guides, and print packaging.',
    tools: [
      { label: '4x6 STUDIO', href: '/' },
      { label: '5x7 STUDIO', href: '/photo-sizes/5x7/' },
      { label: '8x10 STUDIO', href: '/photo-sizes/8x10/' },
      { label: 'PASSPORT 2x2', href: '/photo-sizes/2x2-passport/' }
    ],
    sourcesHeading: 'DATA AUDIT, STANDARDS & CITATIONS',
    sourcesSubtext: 'Source confidence: Derived directly from statutory dimensional standards and optical physics formulas.',
    confidenceLabel: 'CONFIDENCE: 100% VERIFIED',
    auditedLabel: 'AUDITED: NOV 2026',
    methodologyNote: 'Methodology Note: Pixel values are calculated using exact formula: <code>Pixels = Dimension (inches) × PPI</code>. Exact metric conversion follows the international treaty definition 1 inch = 25.4 mm. When sending files to commercial minilabs (Fuji Frontier, Noritsu QSS), allow for standard 1% to 2% mechanical print bleed border overcut.',
    sources: [
      { name: 'U.S. STATE DEPARTMENT', desc: 'Bureau of Consular Affairs 22 C.F.R. § 51.26 guidelines for biometric traveler identification images.', url: 'https://travel.state.gov/content/travel/en/passports/how-apply/photos.html' },
      { name: 'ICAO DOC 9303 STANDARDS', desc: 'International Civil Aviation Organization Part 3: Specifications for machine-readable biometric passports.', url: 'https://www.icao.int/Security/FAL/PKD/Pages/Doc9303.aspx' },
      { name: 'ISO 12234-1 IMAGING', desc: 'Electronic still-picture imaging removable memory standards and dimensional raster pixel ratios.', url: 'https://www.iso.org/standard/32463.html' },
      { name: 'NIST HANDBOOK 44', desc: 'National Institute of Standards and Technology Specifications for physical dimensional conversion (1 in = 25.4 mm).', url: 'https://www.nist.gov/pml/weights-and-measures/publications/nist-handbooks/handbook-44' }
    ]
  },
  es: {
    meta: {
      title: 'Biblioteca de Referencia de Tamaños de Foto: Dimensiones, Píxeles y Relaciones de Aspecto | 4x6photosize',
      description: 'Guía de referencia autoritativa y verificada de tamaños de impresión fotográfica. Dimensiones exactas en píxeles a 300, 150 y 600 DPI, compatibilidad de relación de aspecto del sensor (3:2 vs 4:3) y estándares biométricos ICAO.',
      ogTitle: 'Biblioteca de Referencia de Tamaños de Foto — 4x6photosize',
      ogDescription: 'Tamaños de impresión fotográfica verificados con dimensiones exactas en píxeles a 300, 150 y 600 DPI, análisis de recorte de sensor y estándares biométricos de pasaporte.',
      twitterTitle: 'Biblioteca de Referencia de Tamaños de Foto — 4x6photosize',
      twitterDescription: 'Referencia completa de tamaño de foto: dimensiones, píxeles a 300/150/600 DPI, relaciones de aspecto y comportamiento de recorte de sensor.',
    },
    eyebrow: 'REFERENCIA CANÓNICA • ESTÁNDARES AUDITADOS 2026',
    heading: 'TAMAÑOS DE FOTO <span class="text-[#FFC000]">BIBLIOTECA DE REFERENCIA</span>',
    intro: 'El índice técnico completo de formatos de impresión fotográfica, dimensiones exactas en píxeles a 300, 150 y 600 DPI, cálculos de recorte de sensor de cámara y estándares biométricos internacionales.',
    statsFormats: 'FORMATOS VERIFICADOS',
    statsFormatsValue: '22 ESTÁNDARES',
    statsBenchmark: 'REFERENCIA DE LABORATORIO',
    statsBenchmarkValue: '300 DPI',
    statsFlagship: 'COPIA INSIGNIA',
    statsFlagshipValue: '4 × 6 PULG (2:3)',
    jumpToSection: 'SALTAR A SECCIÓN:',
    jumpMaster: 'Tabla de Dimensiones Maestra',
    jumpSensor: 'Guía de Sensor y Recorte de Cámara',
    jumpDistance: 'Resolución vs Distancia',
    jumpBiometric: 'Biometría y Pasaportes',
    jumpSources: 'Auditoría y Fuentes',
    masterHeading: 'TABLA DE ESPECIFICACIONES DE IMPRESIÓN FOTOGRÁFICA',
    masterIntro: 'Dimensiones físicas, relaciones de aspecto, dimensiones exactas en píxeles y características de recorte de sensor de cámara.',
    searchPlaceholder: 'FILTRAR TAMAÑOS (ej. 4x6, 8x10)...',
    filterAll: 'TODOS LOS TAMAÑOS (22)',
    filterStandard: 'COPIAS ESTÁNDAR',
    filterLarge: 'PARED Y FORMATO GRANDE',
    filterSquare: 'CUADRADO (1:1)',
    filterPanoramic: 'PANORÁMICA',
    filterBiometric: 'PASAPORTE Y BIOMETRÍA',
    tableHeaders: {
      format: 'FORMATO / TAMAÑO',
      dimensions: 'DIMENSIONES (PULG / MM)',
      ratio: 'RELACIÓN DE ASPECTO',
      px300: '300 DPI PÍXELES (LAB)',
      px150: '150 DPI (MÍN)',
      px600: '600 DPI (ARCHIVO)',
      sensorCrop: 'COMPORTAMIENTO DE RECORTE DE SENSOR',
      action: 'ACCIÓN'
    },
    flagship: 'INSIGNIA',
    copyBtn: 'COPIAR',
    sensorEyebrow: 'MATEMÁTICA DE PREIMPRESIÓN',
    sensorHeading: 'RELACIONES DE ASPECTO DEL SENSOR DE CÁMARA VS. <span class="text-[#FFC000]">FORMAS DE IMPRESIÓN</span>',
    sensorIntro: '¿Por qué se recortan las fotos en el laboratorio de impresión? Los sensores de cámara digital y los tamaños de papel fotográfico se originaron en épocas diferentes con relaciones de aspecto conflictivas. Las discrepancias obligan al recorte automático o a márgenes blancos no deseados.',
    sensorRatio: 'RELACIÓN:',
    sensorHardware: 'ESTÁNDAR DE HARDWARE',
    sensorTypical: 'HARDWARE TÍPICO:',
    sensorPerfectFit: 'IMPRESIONES SIN RECORTE PERFECTO:',
    sensorCropRisk: 'RIESGO DE RECORTE:',
    goldenRuleHeading: 'LA PARADOJA DE RECORTE 4X6 VS 8X10 EXPLICADA',
    distanceEyebrow: 'AGUDEZA VISUAL HUMANA',
    distanceHeading: 'RESOLUCIÓN VS. <span class="text-[#FFC000]">DISTANCIA DE VISUALIZACIÓN</span>',
    distanceIntro: 'El ojo humano resuelve aproximadamente 1 arco-minuto (1/60 de un grado). Esta constante óptica dicta que el DPI requerido disminuye proporcionalmente a medida que aumenta la distancia de visualización. Una impresión de pared de 24×36 pulgadas no requiere 300 DPI porque nadie la examina desde 10 pulgadas de distancia.',
    distanceTableHeaders: {
      distance: 'DISTANCIA DE VISUALIZACIÓN',
      context: 'CASO DE USO REAL COMÚN',
      minDpi: 'REGLA PRÁCTICA GENERAL',
      targetPpi: 'OBJETIVO RETINA ÓPTIMO',
      opticalLimit: 'LÍMITE ÓPTICO (3438 ÷ distancia)'
    },
    opticalFormula: 'FÓRMULA ÓPTICA: DPI ≈ 3438 ÷ (Distancia en pulgadas)',
    biometricEyebrow: 'ESPECIFICACIONES GUBERNAMENTALES Y DE VIAJE',
    biometricHeading: 'ESTÁNDARES INTERNACIONALES <span class="text-[#FFC000]">DE PASAPORTE Y BIOMETRÍA</span>',
    biometricIntro: 'La documentación de identidad biométrica regula estrictamente el tamaño de la cabeza, la altura del nivel ocular, la expresión facial y la neutralidad del fondo. Enviar dimensiones físicas o de píxeles incorrectas causa el rechazo inmediato del pasaporte.',
    countryUs: 'ESTADOS UNIDOS',
    countryUsBadge: 'DEPARTAMENTO DE ESTADO',
    countryEu: 'REINO UNIDO & UE SCHENGEN',
    countryEuBadge: 'ICAO 9303',
    countryCa: 'CANADÁ',
    countryCaBadge: 'PASAPORTE CANADÁ',
    sizeLabels: {
      size: 'TAMAÑO:',
      pixels: 'PIXELES @ 300 DPI:',
      headHeight: 'ALTURA DE CABEZA:',
      eyeLine: 'LÍNEA DE OJO DESDE LA BASE:',
      background: 'FONDO:',
      topMargin: 'MARGEN SUPERIOR:',
      reverseStamp: 'SELLO AL REVERSO:'
    },
    toolsEyebrow: 'HERRAMIENTAS DE PRECISIÓN EN EL CLIENTE',
    toolsHeading: '¿NECESITA REDIMENSIONAR O RECORTAR UNA FOTO A ESPECIFICACIONES EXACTAS?',
    toolsIntro: 'Use nuestros estudios de cambio de tamaño privados en el navegador al 100% con carga cero al servidor. Perfección de píxeles instantánea, guías de sangrado y empaquetado de impresión.',
    tools: [
      { label: 'ESTUDIO 4x6', href: '/' },
      { label: 'ESTUDIO 5x7', href: '/photo-sizes/5x7/' },
      { label: 'ESTUDIO 8x10', href: '/photo-sizes/8x10/' },
      { label: 'PASAPORTE 2x2', href: '/photo-sizes/2x2-passport/' }
    ],
    sourcesHeading: 'AUDITORÍA DE DATOS, ESTÁNDARES Y CITAS',
    sourcesSubtext: 'Confianza en la fuente: Derivada directamente de estándares dimensionales estatutarios y fórmulas de física óptica.',
    confidenceLabel: 'CONFIANZA: 100% VERIFICADO',
    auditedLabel: 'AUDITADO: NOV 2026',
    methodologyNote: 'Nota de metodología: Los valores de píxel se calculan utilizando la fórmula exacta: <code>Píxeles = Dimensión (pulgadas) × PPI</code>. La conversión métrica exacta sigue la definición del tratado internacional de 1 pulgada = 25.4 mm. Al enviar archivos a minilabs comerciales (Fuji Frontier, Noritsu QSS), permita un sobrecorte de borde de sangrado mecánico estándar del 1% al 2%.',
    sources: [
      { name: 'DEPARTAMENTO DE ESTADO DE EE. UU.', desc: 'Directrices de la Oficina de Asuntos Consulares 22 C.F.R. § 51.26 para imágenes de identificación de viajeros biométricos.', url: 'https://travel.state.gov/content/travel/en/passports/how-apply/photos.html' },
      { name: 'NORMAS ICAO DOC 9303', desc: 'Organización de Aviación Civil Internacional Parte 3: Especificaciones para pasaportes biométricos legibles por máquina.', url: 'https://www.icao.int/Security/FAL/PKD/Pages/Doc9303.aspx' },
      { name: 'ISO 12234-1 IMAGING', desc: 'Estándares de imagen fija electrónica extraíble y relaciones de píxeles raster dimensionales.', url: 'https://www.iso.org/standard/32463.html' },
      { name: 'NIST HANDBOOK 44', desc: 'Especificaciones del Instituto Nacional de Estándares y Tecnología para conversión dimensional física (1 in = 25.4 mm).', url: 'https://www.nist.gov/pml/weights-and-measures/publications/nist-handbooks/handbook-44' }
    ]
  },
  ja: {
    meta: {
      title: '写真サイズリファレンスライブラリ: 寸法、ピクセル、アスペクト比 | 4x6photosize',
      description: '権威ある検証済みの写真プリントサイズリファレンスガイド。300, 150, 600 DPIの正確なピクセル寸法、センサーアスペクト比互換性 (3:2 vs 4:3)、ICAOバイオメトリック基準。',
      ogTitle: '写真サイズリファレンスライブラリ — 4x6photosize',
      ogDescription: '検証済みの写真プリントサイズ。300, 150, 600 DPIの正確なピクセル寸法、センサー切り抜き分析、バイオメトリックパスポート基準。',
      twitterTitle: '写真サイズリファレンスライブラリ — 4x6photosize',
      twitterDescription: '写真サイズの完全なリファレンス：寸法、300/150/600 DPIのピクセル数、アスペクト比、センサー切り抜き動作。',
    },
    eyebrow: '正規リファレンス • 2026年監査済み規格',
    heading: '写真サイズ <span class="text-[#FFC000]">リファレンスライブラリ</span>',
    intro: '写真プリントフォーマットの完全な技術インデックス。300, 150, 600 DPIの正確なピクセル寸法、カメラセンサー切り抜き計算、国際バイオメトリック基準。',
    statsFormats: '検証済みフォーマット',
    statsFormatsValue: '22規格',
    statsBenchmark: 'ラボベンチマーク',
    statsBenchmarkValue: '300 DPI',
    statsFlagship: 'フラッグシップスナップ',
    statsFlagshipValue: '4 × 6 インチ (2:3)',
    jumpToSection: 'セクションへジャンプ:',
    jumpMaster: 'マスタ寸法表',
    jumpSensor: 'カメラセンサー & 切り抜きガイド',
    jumpDistance: '解像度 vs 距離',
    jumpBiometric: 'バイオメトリ & パスポート',
    jumpSources: '監査 & ソース',
    masterHeading: '写真プリント仕様マスターテーブル',
    masterIntro: '物理寸法、アスペクト比、正確なピクセル寸法、カメラセンサー切り抜き特性。',
    searchPlaceholder: 'サイズでフィルター (例: 4x6, 8x10)...',
    filterAll: 'すべてのサイズ (22)',
    filterStandard: '標準プリント',
    filterLarge: '壁面 & 大判フォーマット',
    filterSquare: '正方形 (1:1)',
    filterPanoramic: 'パノラミック',
    filterBiometric: 'パスポート & バイオメトリ',
    tableHeaders: {
      format: 'フォーマット / サイズ',
      dimensions: '寸法 (インチ / ミリ)',
      ratio: 'アスペクト比',
      px300: '300 DPIピクセル (ラボ)',
      px150: '150 DPI (最小)',
      px600: '600 DPI (アーカイブ)',
      sensorCrop: 'センサー切り抜き動作',
      action: 'アクション'
    },
    flagship: 'フラッグシップ',
    copyBtn: 'コピー',
    sensorEyebrow: 'プリプレス数学',
    sensorHeading: 'カメラセンサーアスペクト比 vs. <span class="text-[#FFC000]">プリント形状</span>',
    sensorIntro: 'なぜ写真はプリントラボで切り抜かれるのでしょうか？デジタルカメラセンサーと写真用紙サイズは異なる時代に起源を持ち、競合するアスペクト比を持っています。不一致は自動切り抜きまたは不要な白い余白を強制します。',
    sensorRatio: 'アスペクト比:',
    sensorHardware: 'ハードウェア標準',
    sensorTypical: '代表的なハードウェア:',
    sensorPerfectFit: 'ゼロ切り抜きの完璧なプリント:',
    sensorCropRisk: '切り抜きリスク:',
    goldenRuleHeading: '4X6 vs 8X10 切り抜きパラドックス解説',
    distanceEyebrow: '人間の視覚解像度',
    distanceHeading: '解像度 vs. <span class="text-[#FFC000]">観賞距離</span>',
    distanceIntro: '人間の目は約1角分 (60分の1度) を解像します。この光学定数により、必要なDPIは観賞距離の増加に比例して低下します。24×36インチの壁面プリントに300 DPIは不要です。誰も10インチの距離からそれを調べることはないからです。',
    distanceTableHeaders: {
      distance: '観賞距離',
      context: '一般的な実世界での用途',
      minDpi: '実用的な目安',
      targetPpi: '最適網膜目標',
      opticalLimit: '光学限界 (3438 ÷ 距離)'
    },
    opticalFormula: '光学式: DPI ≈ 3438 ÷ (距離 (インチ))',
    biometricEyebrow: '政府 & 旅行規格',
    biometricHeading: '国際 <span class="text-[#FFC000]">パスポート & バイオメトリック</span> 規格',
    biometricIntro: 'バイオメトリック身元証明書は頭部サイズ、目の高さ、表情、背景の中立性を厳格に規制します。物理的またはピクセル寸法を誤って送信するとパスポートが即時拒否されます。',
    countryUs: 'アメリカ合衆国',
    countryUsBadge: '国務省',
    countryEu: '英国 & EUシェンゲン',
    countryEuBadge: 'ICAO 9303',
    countryCa: 'カナダ',
    countryCaBadge: 'パスポート カナダ',
    sizeLabels: {
      size: 'サイズ:',
      pixels: '300 DPIピクセル:',
      headHeight: '頭の高さ:',
      eyeLine: 'ベースから目のライン:',
      background: '背景:',
      topMargin: '上マージン:',
      reverseStamp: '裏面スタンプ:'
    },
    toolsEyebrow: 'クライアントサイド精密ツール',
    toolsHeading: '写真を正確な仕様でリサイズまたはトリミングする必要がありますか？',
    toolsIntro: '100%プライベートなブラウザ内リサイズスタジオを使用。サーバーアップロードゼロ。瞬時にピクセル完璧、塗り足しガイド、印刷パッケージング。',
    tools: [
      { label: '4x6 スタジオ', href: '/' },
      { label: '5x7 スタジオ', href: '/photo-sizes/5x7/' },
      { label: '8x10 スタジオ', href: '/photo-sizes/8x10/' },
      { label: 'パスポート 2x2', href: '/photo-sizes/2x2-passport/' }
    ],
    sourcesHeading: 'データ監査、標準規格 & 引用',
    sourcesSubtext: '情報源の信頼度: 法定寸法基準および光学物理式から直接導出。',
    confidenceLabel: '信頼度: 100% 検証済み',
    auditedLabel: '監査: 2026年11月',
    methodologyNote: '方法論に関する注記: ピクセル値は正確な式 <code>ピクセル = 寸法 (インチ) × PPI</code> を使用して計算されます。正確なメートル換算は国際条約の定義 1インチ = 25.4 mm に従います。商業ミニラボ (Fuji Frontier, Noritsu QSS) にファイルを送信する場合は、標準的な 1% から 2% の機械的なプリント出血端材のオーバーカットを許容してください。',
    sources: [
      { name: '米国国務省', desc: '領事局 22 C.F.R. § 51.26 生体認証旅行者識別画像ガイドライン。', url: 'https://travel.state.gov/content/travel/en/passports/how-apply/photos.html' },
      { name: 'ICAO DOC 9303 標準', desc: '国際民間航空機関 Part 3: 機械読み取り可能な生体認証パスポートの規格。', url: 'https://www.icao.int/Security/FAL/PKD/Pages/Doc9303.aspx' },
      { name: 'ISO 12234-1 イメージング', desc: '電子静止画イメージング着脱メモリ標準と寸法ラスターピクセル比率。', url: 'https://www.iso.org/standard/32463.html' },
      { name: 'NIST ハンドブック 44', desc: '米国国立標準技術研究所 物理寸法変換規格 (1 in = 25.4 mm)。', url: 'https://www.nist.gov/pml/weights-and-measures/publications/nist-handbooks/handbook-44' }
    ]
  },
  zh: {
    meta: {
      title: '照片尺寸参考库: 尺寸、像素与宽高比 | 4x6photosize',
      description: '权威、已验证的照片印刷尺寸参考指南。300、150、600 DPI的精确像素尺寸、传感器宽高比兼容性 (3:2 vs 4:3)、ICAO生物识别标准。',
      ogTitle: '照片尺寸参考库 — 4x6photosize',
      ogDescription: '已验证的照片印刷尺寸，支持300、150、600 DPI的精确像素尺寸、传感器裁切分析与生物识别护照标准。',
      twitterTitle: '照片尺寸参考库 — 4x6photosize',
      twitterDescription: '照片尺寸完整参考：尺寸、300/150/600 DPI像素、宽高比与传感器裁切行为。',
    },
    eyebrow: '标准参考 • 2026年已审计标准',
    heading: '照片尺寸 <span class="text-[#FFC000]">参考库</span>',
    intro: '照片打印格式的完整技术索引，支持300、150、600 DPI的精确像素尺寸、相机传感器裁切计算与国际生物识别标准。',
    statsFormats: '已验证格式',
    statsFormatsValue: '22种标准',
    statsBenchmark: '实验室基准',
    statsBenchmarkValue: '300 DPI',
    statsFlagship: '旗舰快照',
    statsFlagshipValue: '4 × 6 英寸 (2:3)',
    jumpToSection: '跳转至章节:',
    jumpMaster: '主尺寸表',
    jumpSensor: '相机传感器与裁切指南',
    jumpDistance: '分辨率 vs 距离',
    jumpBiometric: '生物识别与护照',
    jumpSources: '审计与来源',
    masterHeading: '照片打印规格主表',
    masterIntro: '物理尺寸、宽高比、精确像素尺寸及相机传感器裁切特性。',
    searchPlaceholder: '筛选尺寸 (例如 4x6, 8x10)...',
    filterAll: '所有尺寸 (22)',
    filterStandard: '标准冲印',
    filterLarge: '墙面 & 大幅面',
    filterSquare: '正方形 (1:1)',
    filterPanoramic: '全景',
    filterBiometric: '护照 & 生物识别',
    tableHeaders: {
      format: '格式 / 尺寸',
      dimensions: '尺寸 (英寸 / 毫米)',
      ratio: '宽高比',
      px300: '300 DPI像素 (实验室)',
      px150: '150 DPI (最低)',
      px600: '600 DPI (存档)',
      sensorCrop: '传感器裁切行为',
      action: '操作'
    },
    flagship: '旗舰',
    copyBtn: '复制',
    sensorEyebrow: '印前数学',
    sensorHeading: '相机传感器宽高比 vs. <span class="text-[#FFC000]">打印形状</span>',
    sensorIntro: '为什么照片在打印实验室会被裁切？数码相机传感器和照相纸尺寸源于不同的时代，具有冲突的宽高比。不匹配会强制自动裁切或不需要的白色边距。',
    sensorRatio: '宽高比:',
    sensorHardware: '硬件标准',
    sensorTypical: '典型硬件:',
    sensorPerfectFit: '完美零裁切打印:',
    sensorCropRisk: '裁切风险:',
    goldenRuleHeading: '4X6 vs 8X10 裁切悖论解析',
    distanceEyebrow: '人类视觉敏锐度',
    distanceHeading: '分辨率 vs. <span class="text-[#FFC000]">观看距离</span>',
    distanceIntro: '人眼可分辨约1角分 (60度的1/60)。这一光学常数决定了所需DPI随观看距离增加而按比例降低。24×36英寸的墙面打印不需要300 DPI，因为没有人会从10英寸远处观察它。',
    distanceTableHeaders: {
      distance: '观看距离',
      context: '常见实际应用场景',
      minDpi: '实用经验法则',
      targetPpi: '最佳视网膜目标',
      opticalLimit: '光学极限 (3438 ÷ 距离)'
    },
    opticalFormula: '光学公式: DPI ≈ 3438 ÷ (距离 (英寸))',
    biometricEyebrow: '政府 & 旅行规格',
    biometricHeading: '国际 <span class="text-[#FFC000]">护照 & 生物识别</span> 标准',
    biometricIntro: '生物识别身份文件严格规范头部大小、眼睛高度、面部表情和背景中立性。提交不正确的物理或像素尺寸会导致护照立即被拒。',
    countryUs: '美国',
    countryUsBadge: '国务院',
    countryEu: '英国 & EU 申根区',
    countryEuBadge: 'ICAO 9303',
    countryCa: '加拿大',
    countryCaBadge: '护照 加拿大',
    sizeLabels: {
      size: '尺寸:',
      pixels: '300 DPI像素:',
      headHeight: '头部高度:',
      eyeLine: '底部至视线:',
      background: '背景:',
      topMargin: '上边距:',
      reverseStamp: '反面印章:'
    },
    toolsEyebrow: '客户端精密工具',
    toolsHeading: '需要将照片调整为精确规格？',
    toolsIntro: '使用我们100%私密的浏览器内调整尺寸工作室，零服务器上传。即时像素完美、出血指南和印刷打包。',
    tools: [
      { label: '4x6 工作室', href: '/' },
      { label: '5x7 工作室', href: '/photo-sizes/5x7/' },
      { label: '8x10 工作室', href: '/photo-sizes/8x10/' },
      { label: '护照 2x2', href: '/photo-sizes/2x2-passport/' }
    ],
    sourcesHeading: '数据审计、标准与引用',
    sourcesSubtext: '来源可信度：直接来源于法定尺寸标准和光学物理公式。',
    confidenceLabel: '可信度: 100% 已验证',
    auditedLabel: '审计: 2026年11月',
    methodologyNote: '方法论注记: 像素值使用精确公式计算: <code>像素 = 尺寸 (英寸) × PPI</code>。精确的公制换算遵循国际条约定义 1 英寸 = 25.4 mm。向商业微缩实验室 (Fuji Frontier, Noritsu QSS) 发送文件时，请允许标准 1% 至 2% 的机械印刷出血边界过裁。',
    sources: [
      { name: '美国国务院', desc: '领事事务局 22 C.F.R. § 51.26 生物识别旅行者识别图像指南。', url: 'https://travel.state.gov/content/travel/en/passports/how-apply/photos.html' },
      { name: 'ICAO DOC 9303 标准', desc: '国际民用航空组织 Part 3: 机读生物识别护照规格。', url: 'https://www.icao.int/Security/FAL/PKD/Pages/Doc9303.aspx' },
      { name: 'ISO 12234-1 成像', desc: '电子静止图像成像可移动内存标准和尺寸光栅像素比率。', url: 'https://www.iso.org/standard/32463.html' },
      { name: 'NIST HANDBOOK 44', desc: '美国国家标准与技术研究院 物理尺寸换算规格 (1 英寸 = 25.4 mm)。', url: 'https://www.nist.gov/pml/weights-and-measures/publications/nist-handbooks/handbook-44' }
    ]
  },
  fr: {
    meta: {
      title: 'Bibliothèque de Référence des Formats Photo : Dimensions, Pixels & Rapports d’Aspect | 4x6photosize',
      description: 'Guide de référence faisant autorité, taille photo vérifiée. Dimensions en pixels exactes à 300, 150 et 600 DPI, compatibilité du rapport d’aspect capteur (3:2 vs 4:3), et normes biométriques ICAO.',
      ogTitle: 'Bibliothèque de Référence des Formats Photo — 4x6photosize',
      ogDescription: 'Formats photo imprimés vérifiés avec dimensions en pixels exactes à 300, 150 et 600 DPI, analyse de recadrage capteur et standards biométriques de passeport.',
      twitterTitle: 'Bibliothèque de Référence des Formats Photo — 4x6photosize',
      twitterDescription: 'Référence complète des formats photo : dimensions, pixels à 300/150/600 DPI, rapports d’aspect et comportement de recadrage capteur.',
    },
    eyebrow: 'RÉFÉRENCE CANONIQUE • NORMES AUDITÉES 2026',
    heading: 'FORMATS PHOTO <span class="text-[#FFC000]">BIBLIOTHÈQUE DE RÉFÉRENCE</span>',
    intro: 'Index technique complet des formats d’impression photographique, dimensions en pixels exactes à 300, 150 et 600 DPI, calculs de recadrage capteur et standards biométriques internationaux.',
    statsFormats: 'FORMATS VÉRIFIÉS',
    statsFormatsValue: '22 STANDARDS',
    statsBenchmark: 'REFÉRENCE LABO',
    statsBenchmarkValue: '300 DPI',
    statsFlagship: 'TIRAGE PHARE',
    statsFlagshipValue: '4 × 6 PO (2:3)',
    jumpToSection: 'ALLER À LA SECTION:',
    jumpMaster: 'Table des Dimensions Maîtres',
    jumpSensor: 'Guide Capteur & Recadrage',
    jumpDistance: 'Résolution vs Distance',
    jumpBiometric: 'Biométrie & Passeports',
    jumpSources: 'Audit & Sources',
    masterHeading: 'TABLE DES SPÉCIFICATIONS D’IMPRESSION PHOTO',
    masterIntro: 'Dimensions physiques, rapports d’aspect, dimensions en pixels exactes et caractéristiques de recadrage capteur.',
    searchPlaceholder: 'FILTRER LES TAILLES (ex. 4x6, 8x10)...',
    filterAll: 'TOUTES LES TAILLES (22)',
    filterStandard: 'TIRAGES STANDARD',
    filterLarge: 'MUR & GRAND FORMAT',
    filterSquare: 'CARRÉ (1:1)',
    filterPanoramic: 'PANORAMIQUE',
    filterBiometric: 'PASSEPORT & BIOMÉTRIE',
    tableHeaders: {
      format: 'FORMAT / TAILLE',
      dimensions: 'DIMENSIONS (PO / MM)',
      ratio: 'RAPPORT D’ASPECT',
      px300: '300 DPI PIXELS (LABO)',
      px150: '150 DPI (MIN)',
      px600: '600 DPI (ARCHIVE)',
      sensorCrop: 'COMPORTEMENT DE RECADRAGE CAPTEUR',
      action: 'ACTION'
    },
    flagship: 'PHARE',
    copyBtn: 'COPIER',
    sensorEyebrow: 'MATHÉMATIQUES DE PRÉPRESSE',
    sensorHeading: 'RAPPORTS D’ASPECT CAPTEUR VS. <span class="text-[#FFC000]">FORMES D’IMPRESSION</span>',
    sensorIntro: 'Pourquoi les photos sont-elles recadrées au laboratoire d’impression ? Les capteurs numériques et les formats de papier photographique sont nés à des époques différentes avec des rapports d’aspect conflictuels. Les incompatibilités forcent un recadrage automatique ou des marges blanches indésirables.',
    sensorRatio: 'RAPPORT :',
    sensorHardware: 'STANDARD MATÉRIEL',
    sensorTypical: 'MATÉRIEL TYPIQUE :',
    sensorPerfectFit: 'TIRAGES SANS RECADRAGE PARFAITS :',
    sensorCropRisk: 'RISQUE DE RECADRAGE :',
    goldenRuleHeading: 'LE PARADOXE DE RECADRAGE 4X6 VS 8X10 EXPLIQUÉ',
    distanceEyebrow: 'ACUITÉ VISUELLE HUMAINE',
    distanceHeading: 'RÉSOLUTION VS. <span class="text-[#FFC000]">DISTANCE DE VISION</span>',
    distanceIntro: "L'œil humain résout environ 1 minute d'arc (1/60ème de degré). Cette constante optique dicte que le DPI requis diminue proportionnellement à mesure que la distance de vision augmente. Un tirage mural de 24×36 pouces ne nécessite pas 300 DPI car personne ne l'examine à 10 pouces de distance.",
    distanceTableHeaders: {
      distance: 'DISTANCE DE VISION',
      context: "CAS D'UTILISATION RÉEL COURANT",
      minDpi: 'RÈGLE PRATIQUE POUCE',
      targetPpi: 'CIBLE RÉTINA OPTIMALE',
      opticalLimit: 'LIMITE OPTIQUE (3438 ÷ distance)'
    },
    opticalFormula: 'FORMULE OPTIQUE: DPI ≈ 3438 ÷ (Distance en pouces)',
    biometricEyebrow: 'SPÉCIFICATIONS GOUVERNEMENTALES & VOYAGE',
    biometricHeading: 'STANDARDS INTERNATIONAUX <span class="text-[#FFC000]">DE PASSEPORT & BIOMÉTRIE</span>',
    biometricIntro: "La documentation d'identité biométrique réglemente strictement la taille de la tête, la hauteur du niveau des yeux, l'expression faciale et la neutralité de l'arrière-plan. Soumettre des dimensions physiques ou en pixels incorrectes entraîne un rejet immédiat du passeport.",
    countryUs: 'ÉTATS-UNIS',
    countryUsBadge: "DÉPARTEMENT D'ÉTAT",
    countryEu: 'ROYAUME-UNI & UE SCHENGEN',
    countryEuBadge: 'ICAO 9303',
    countryCa: 'CANADA',
    countryCaBadge: 'PASSEPORT CANADA',
    sizeLabels: {
      size: 'TAILLE:',
      pixels: 'PIXELS @ 300 DPI:',
      headHeight: 'HAUTEUR DE TÊTE:',
      eyeLine: 'LIGNE DES YEUX DEPUIS LA BASE:',
      background: 'ARRIÈRE-PLAN:',
      topMargin: 'MARGE SUPÉRIEURE:',
      reverseStamp: 'TIMBRE AU VERSO:'
    },
    toolsEyebrow: 'OUTILS DE PRÉCISION CÔTÉ CLIENT',
    toolsHeading: 'BESOIN DE REDIMENSIONNER OU RECADRER UNE PHOTO AUX SPÉCIFICATIONS EXACTES ?',
    toolsIntro: "Utilisez nos studios de redimensionnement privés en navigateur à 100% avec zéro envoi serveur. Parfaite des pixels instantanée, guides de fond perdu et emballage d'impression.",
    tools: [
      { label: 'STUDIO 4x6', href: '/' },
      { label: 'STUDIO 5x7', href: '/photo-sizes/5x7/' },
      { label: 'STUDIO 8x10', href: '/photo-sizes/8x10/' },
      { label: 'PASSEPORT 2x2', href: '/photo-sizes/2x2-passport/' }
    ],
    sourcesHeading: 'AUDIT DE DONNÉES, NORMES & CITATIONS',
    sourcesSubtext: 'Confiance de la source: Tirée directement des normes dimensionnelles légales et des formules de physique optique.',
    confidenceLabel: 'CONFIANCE: 100% VÉRIFIÉ',
    auditedLabel: 'AUDITÉ: NOV 2026',
    methodologyNote: "Note de méthodologie: Les valeurs de pixels sont calculées selon la formule exacte: <code>Pixels = Dimension (pouces) × PPI</code>. La conversion métrique exacte suit la définition du traité international 1 pouce = 25,4 mm. Lors de l'envoi de fichiers aux minilabs commerciaux (Fuji Frontier, Noritsu QSS), prévoyez un surcroît standard de 1% à 2% de bordure de fond perdu mécanique.",
    sources: [
      { name: "DÉPARTEMENT D'ÉTAT AMÉRICAIN", desc: "Bureau des affaires consulaires 22 C.F.R. § 51.26 directives pour les images d'identification de voyageur biométrique.", url: 'https://travel.state.gov/content/travel/en/passports/how-apply/photos.html' },
      { name: 'NORMES ICAO DOC 9303', desc: "Organisation de l'aviation civile internationale Partie 3: Spécifications pour passeports biométriques lisibles par machine.", url: 'https://www.icao.int/Security/FAL/PKD/Pages/Doc9303.aspx' },
      { name: 'ISO 12234-1 IMAGING', desc: "Normes d'imagerie électronique fixe et rapports de pixels raster dimensionnels.", url: 'https://www.iso.org/standard/32463.html' },
      { name: 'NIST HANDBOOK 44', desc: 'Spécifications du National Institute of Standards and Technology pour la conversion dimensionnelle physique (1 pouce = 25,4 mm).', url: 'https://www.nist.gov/pml/weights-and-measures/publications/nist-handbooks/handbook-44' }
    ]
  },
  de: {
    meta: {
      title: 'Fotoformat-Referenzbibliothek: Maße, Pixel & Seitenverhältnisse | 4x6photosize',
      description: 'Maßgeblicher, geprüfter Referenzleitfaden für Fotoabzugsformate. Exakte Pixelmaße bei 300, 150 und 600 DPI, Kamerasensor-Seitenverhältniskompatibilität (3:2 vs 4:3) und ICAO-Biometrienormen.',
      ogTitle: 'Fotoformat-Referenzbibliothek — 4x6photosize',
      ogDescription: 'Geprüfte Fotoabzugsformate mit exakten Pixelmaßen bei 300, 150 und 600 DPI, Sensor-Beschnittanalyse und biometrische Passnormen.',
      twitterTitle: 'Fotoformat-Referenzbibliothek — 4x6photosize',
      twitterDescription: 'Komplette Fotoformat-Referenz: Maße, Pixel bei 300/150/600 DPI, Seitenverhältnisse und Sensor-Beschnittverhalten.',
    },
    eyebrow: 'KANANISCHES REFERENZWERK • 2026 GEPRÜFTE NORMEN',
    heading: 'FOTOFORMATE <span class="text-[#FFC000]">REFERENZBIBLIOTHEK</span>',
    intro: 'Das vollständige technische Nachschlagewerk für Fotoabzugsformate, exakte Pixelmaße bei 300, 150 und 600 DPI, Kamerasensor-Beschnittberechnungen und internationale biometrische Standards.',
    statsFormats: 'GEPRÜFTE FORMATE',
    statsFormatsValue: '22 STANDARDS',
    statsBenchmark: 'LABOR-BENCHMARK',
    statsBenchmarkValue: '300 DPI',
    statsFlagship: 'FLAGGSCHIFF-SCHNAPPSCHUSS',
    statsFlagshipValue: '4 × 6 ZOLL (2:3)',
    jumpToSection: 'ZU ABSCHNITT SPRINGEN:',
    jumpMaster: 'Master-Dimensionstabelle',
    jumpSensor: 'Kamerasensor- & Beschnitt-Leitfaden',
    jumpDistance: 'Auflösung vs. Entfernung',
    jumpBiometric: 'Biometrie & Pässe',
    jumpSources: 'Audit & Quellen',
    masterHeading: 'TABELLE DER FOTOABZUGSSPEZIFIKATIONEN',
    masterIntro: 'Physische Abmessungen, Seitenverhältnisse, exakte Pixelmaße und Kamerasensor-Beschnitt-Eigenschaften.',
    searchPlaceholder: 'FORMATEN FILTRIEREN (z. B. 4x6, 8x10)...',
    filterAll: 'ALLE FORMATE (22)',
    filterStandard: 'STANDARDABZÜGE',
    filterLarge: 'WAND & GROSSFORMAT',
    filterSquare: 'QUADRAT (1:1)',
    filterPanoramic: 'PANORAMA',
    filterBiometric: 'PASS & BIOMETRIE',
    tableHeaders: {
      format: 'FORMAT / GRÖSSE',
      dimensions: 'ABMESSUNGEN (ZOLL / MM)',
      ratio: 'SEITENVERHÄLTNIS',
      px300: '300 DPI PIXEL (LAB)',
      px150: '150 DPI (MIN)',
      px600: '600 DPI (ARCHIV)',
      sensorCrop: 'SENSOR-BESCHNITT-VERHALTEN',
      action: 'AKTION'
    },
    flagship: 'FLAGGSCHIFF',
    copyBtn: 'KOPIEREN',
    sensorEyebrow: 'DRUCKVORSTUFE-MATHEMATIK',
    sensorHeading: 'KAMERASENSOR-SEITENVERHÄLTNIS VS. <span class="text-[#FFC000]">DRUCKFORMEN</span>',
    sensorIntro: 'Warum werden Fotos im Fotolabor beschnitten? Digitale Kamerasensoren und fotografische Papierformate stammen aus verschiedenen Epochen mit unterschiedlichen Seitenverhältnissen. Unstimmigkeiten erzwingen entweder automatischen Beschnitt oder unerwünschte weiße Ränder.',
    sensorRatio: 'VERHÄLTNIS:',
    sensorHardware: 'HARDWARE-STANDARD',
    sensorTypical: 'TYPISCHE HARDWARE:',
    sensorPerfectFit: 'PERFEKTE BESCHNITT-FREIE DRUCKE:',
    sensorCropRisk: 'BESCHNITT-RISIKO:',
    goldenRuleHeading: 'DAS 4X6 VS 8X10 BESCHNITT-PARADOXON ERKLÄRT',
    distanceEyebrow: 'MENSCHLICHE SEHSCHÄRFE',
    distanceHeading: 'AUFLÖSUNG VS. <span class="text-[#FFC000]">SEHENTFERNUNG</span>',
    distanceIntro: 'Das menschliche Auge löst etwa 1 Bogenminute (1/60 Grad) auf. Diese optische Konstante diktiert, dass die erforderliche DPI proportional zur Sehentfernung abnimmt. Ein 24×36 Zoll Wanddruck benötigt keine 300 DPI, weil ihn niemand aus 10 Zoll Entfernung betrachtet.',
    distanceTableHeaders: {
      distance: 'SEHENTFERNUNG',
      context: 'GEWÖHNLICHER REALER ANWENDUNGSFALL',
      minDpi: 'PRAKTISCHE FAUSTREGEL',
      targetPpi: 'OPTIMALES RETINA-ZIEL',
      opticalLimit: 'OPTISCHE GRENZE (3438 ÷ Entfernung)'
    },
    opticalFormula: 'OPTISCHE FORMEL: DPI ≈ 3438 ÷ (Entfernung in Zoll)',
    biometricEyebrow: 'STAATLICHE & REISESPEZIFIKATIONEN',
    biometricHeading: 'INTERNATIONALE <span class="text-[#FFC000]">PASS- & BIOMETRIE</span> STANDARDS',
    biometricIntro: 'Biometrische Identitätsdokumente regulieren Kopfgröße, Augenhöhe, Gesichtsausdruck und Hintergrundneutralität streng. Die Übermittlung falscher physischer oder Pixelabmessungen führt zur sofortigen Ablehnung des Passes.',
    countryUs: 'VEREINIGTE STAATEN',
    countryUsBadge: 'STAATSDEPARTMENT',
    countryEu: 'VEREINTES KÖNIGREICH & EU SCHENGEN',
    countryEuBadge: 'ICAO 9303',
    countryCa: 'KANADA',
    countryCaBadge: 'PASSPORT KANADA',
    sizeLabels: {
      size: 'GRÖSSE:',
      pixels: 'PIXEL @ 300 DPI:',
      headHeight: 'KOPFHÖHE:',
      eyeLine: 'AUGENLINIE VOM BODEN:',
      background: 'HINTERGRUND:',
      topMargin: 'OBERE RANDZONE:',
      reverseStamp: 'RÜCKSEITENSTEMPEL:'
    },
    toolsEyebrow: 'CLIENT-SEITIGE PRÄZISIONSTOOLS',
    toolsHeading: 'MUSSEN SIE EIN FOTO AUF GENAUE SPEZIFIKATIONEN ÄNDERN ODER ZUSCHNEIDEN?',
    toolsIntro: 'Nutzen Sie unsere 100% privaten Browser-Größentools ohne Server-Upload. Sofortige Pixelperfektion, Beschnittanleitungen und Druckverpackung.',
    tools: [
      { label: '4x6 FOTOSTUDIO', href: '/' },
      { label: '5x7 FOTOSTUDIO', href: '/photo-sizes/5x7/' },
      { label: '8x10 FOTOSTUDIO', href: '/photo-sizes/8x10/' },
      { label: 'PASSPORT 2x2', href: '/photo-sizes/2x2-passport/' }
    ],
    sourcesHeading: 'DATEN-AUDIT, NORNEN & QUELLEN',
    sourcesSubtext: 'Quellenvertrauen: Direkt abgeleitet von gesetzlichen dimensionalen Standards und optischen Physikformeln.',
    confidenceLabel: 'VERTRAUEN: 100% GEPRÜFT',
    auditedLabel: 'GEPRÜFT: NOV 2026',
    methodologyNote: 'Methodik-Notiz: Pixelwerte werden mit der exakten Formel berechnet: <code>Pixel = Abmessung (Zoll) × PPI</code>. Die exakte metrische Umrechnung folgt der internationalen Vertragsdefinition 1 Zoll = 25,4 mm. Beim Senden von Dateien an kommerzielle Minilabs (Fuji Frontier, Noritsu QSS) einen standardmäßigen mechanischen Druckrand-Überschnitt von 1% bis 2% einplanen.',
    sources: [
      { name: 'US-AUSSENMINISTERIUM', desc: 'Büro für konsularische Angelegenheiten 22 C.F.R. § 51.26 Richtlinien für biometrische Reiseidentifikationsbilder.', url: 'https://travel.state.gov/content/travel/en/passports/how-apply/photos.html' },
      { name: 'ICAO DOC 9303 STANDARDS', desc: 'Internationale Zivilluftfahrt-Organisation Teil 3: Spezifikationen für maschinenlesbare biometrische Pässe.', url: 'https://www.icao.int/Security/FAL/PKD/Pages/Doc9303.aspx' },
      { name: 'ISO 12234-1 IMAGING', desc: 'Elektronische Stillbild-Imaging entnehmbare Speicherstandards und dimensionale Raster-Pixel-Verhältnisse.', url: 'https://www.iso.org/standard/32463.html' },
      { name: 'NIST HANDBOOK 44', desc: 'Nationales Institut für Standards und Technologie Spezifikationen für physikalische dimensionale Umrechnung (1 Zoll = 25,4 mm).', url: 'https://www.nist.gov/pml/weights-and-measures/publications/nist-handbooks/handbook-44' }
    ]
  },
  pt: {
    meta: {
      title: 'Biblioteca de Referência de Tamanhos de Foto: Dimensões, Pixels e Proporções | 4x6photosize',
      description: 'Guia de referência autoritativo e verificado de tamanhos de impressão fotográfica. Dimensões exatas em pixels a 300, 150 e 600 DPI, compatibilidade de proporção do sensor (3:2 vs 4:3) e padrões biométricos ICAO.',
      ogTitle: 'Biblioteca de Referência de Tamanhos de Foto — 4x6photosize',
      ogDescription: 'Tamanhos de impressão fotográfica verificados com dimensões exatas em pixels a 300, 150 e 600 DPI, análise de corte do sensor e padrões biométricos de passaporte.',
      twitterTitle: 'Biblioteca de Referência de Tamanhos de Foto — 4x6photosize',
      twitterDescription: 'Referência completa de tamanho de foto: dimensões, pixels a 300/150/600 DPI, proporções e comportamento de corte do sensor.',
    },
    eyebrow: 'REFERÊNCIA CANÔNICA • PADRÕES AUDITADOS 2026',
    heading: 'TAMANHOS DE FOTO <span class="text-[#FFC000]">BIBLIOTECA DE REFERÊNCIA</span>',
    intro: 'O índice técnico completo de formatos de impressão fotográfica, dimensões exatas em pixels a 300, 150 e 600 DPI, cálculos de corte do sensor da câmera e padrões biométricos internacionais.',
    statsFormats: 'FORMATOS VERIFICADOS',
    statsFormatsValue: '22 PADRÕES',
    statsBenchmark: 'REFERÊNCIA DE LABORATÓRIO',
    statsBenchmarkValue: '300 DPI',
    statsFlagship: 'COPIA INSÍGNE',
    statsFlagshipValue: '4 × 6 POL (2:3)',
    jumpToSection: 'IR PARA A SEÇÃO:',
    jumpMaster: 'Tabela de Dimensões Maestra',
    jumpSensor: 'Guia de Sensor & Corte da Câmera',
    jumpDistance: 'Resolução vs Distância',
    jumpBiometric: 'Biometria & Passaportes',
    jumpSources: 'Auditoria & Fontes',
    masterHeading: 'TABELA DE ESPECIFICAÇÕES DE IMPRESSÃO FOTOGRÁFICA',
    masterIntro: 'Dimensões físicas, proporções, dimensões exatas em pixels e características de corte do sensor da câmera.',
    searchPlaceholder: 'FILTRAR TAMANHOS (ex. 4x6, 8x10)...',
    filterAll: 'TODOS OS TAMANHOS (22)',
    filterStandard: 'CÓPIAS PADRÃO',
    filterLarge: 'PAREDE & FORMATO GRANDE',
    filterSquare: 'QUADRADO (1:1)',
    filterPanoramic: 'PANORÂMICA',
    filterBiometric: 'PASSAPORTE & BIOMETRIA',
    tableHeaders: {
      format: 'FORMATO / TAMANHO',
      dimensions: 'DIMENSÕES (POL / MM)',
      ratio: 'PROPORÇÃO',
      px300: '300 DPI PIXEIS (LAB)',
      px150: '150 DPI (MÍN)',
      px600: '600 DPI (ARQUIVO)',
      sensorCrop: 'COMPORTAMENTO DE CORTE DO SENSOR',
      action: 'AÇÃO'
    },
    flagship: 'INSÍGNIA',
    copyBtn: 'COPIAR',
    sensorEyebrow: 'MATEMÁTICA DE PRÉ-IMPRESSÃO',
    sensorHeading: 'PROPORÇÕES DO SENSOR DA CÂMARA VS. <span class="text-[#FFC000]">FORMATOS DE IMPRESSÃO</span>',
    sensorIntro: 'Por que as fotos são cortadas no laboratório de impressão? Sensores de câmera digital e tamanhos de papel fotográfico se originaram em épocas diferentes com proporções conflitantes. Desigualdades forçam corte automático ou margens brancas indesejadas.',
    sensorRatio: 'PROPORÇÃO:',
    sensorHardware: 'PADRÃO DE HARDWARE',
    sensorTypical: 'HARDWARE TÍPICO:',
    sensorPerfectFit: 'IMPRESSÕES SEM CORTE PERFEITAS:',
    sensorCropRisk: 'RISCO DE CORTE:',
    goldenRuleHeading: 'O PARADOXO DE CORTE 4X6 VS 8X10 EXPLICADO',
    distanceEyebrow: 'ACUIDADE VISUAL HUMANA',
    distanceHeading: 'RESOLUÇÃO VS. <span class="text-[#FFC000]">DISTÂNCIA DE VISUALIZAÇÃO</span>',
    distanceIntro: 'O olho humano resolve aproximadamente 1 arco-minuto (1/60 de um grau). Esta constante óptica ditata que o DPI necessário cai proporcionalmente à medida que a distância de visualização aumenta. Uma impressão de parede de 24×36 polegadas não requer 300 DPI porque ninguém a examina a 10 polegadas de distância.',
    distanceTableHeaders: {
      distance: 'DISTÂNCIA DE VISUALIZAÇÃO',
      context: 'CASO DE USO REAL COMUM',
      minDpi: 'REGRA PRÁTICA GERAL',
      targetPpi: 'ALVO DE RETINA ÓTIMO',
      opticalLimit: 'LIMITE ÓPTICO (3438 ÷ distância)'
    },
    opticalFormula: 'FÓRMULA ÓPTICA: DPI ≈ 3438 ÷ (Distância em polegadas)',
    biometricEyebrow: 'ESPECIFICAÇÕES GOVERNAMENTAIS E DE VIAGEM',
    biometricHeading: 'PADRÕES INTERNACIONAIS <span class="text-[#FFC000]">DE PASSAPORTE & BIOMETRIA</span>',
    biometricIntro: 'A documentação de identidade biométrica regula estritamente o tamanho da cabeça, a altura do nível dos olhos, a expressão facial e a neutralidade de fundo. Enviar dimensões físicas ou de pixels incorretas causa rejeição imediata do passaporte.',
    countryUs: 'ESTADOS UNIDOS',
    countryUsBadge: 'DEPARTAMENTO DE ESTADO',
    countryEu: 'REINO UNIDO & UE SCHENGEN',
    countryEuBadge: 'ICAO 9303',
    countryCa: 'CANADÁ',
    countryCaBadge: 'PASSAPORTE CANADÁ',
    sizeLabels: {
      size: 'TAMANHO:',
      pixels: 'PIXEIS @ 300 DPI:',
      headHeight: 'ALTURA DA CABEÇA:',
      eyeLine: 'LINHA DOS OLHOS DA BASE:',
      background: 'FUNDO:',
      topMargin: 'MARGEM SUPERIOR:',
      reverseStamp: 'SELNO REVERSO:'
    },
    toolsEyebrow: 'FERRAMENTAS DE PRECISÃO DO LADO DO CLIENTE',
    toolsHeading: 'PRECISA REDIMENSIONAR OU RECORTAR UMA FOTO EM ESPECIFICAÇÕES EXATAS?',
    toolsIntro: 'Use nossos estúdios de redimensionamento privados no navegador com upload zero para servidor. Perfeição de pixels instantânea, guias de sangria e embalagem de impressão.',
    tools: [
      { label: 'ESTÚDIO 4x6', href: '/' },
      { label: 'ESTÚDIO 5x7', href: '/photo-sizes/5x7/' },
      { label: 'ESTÚDIO 8x10', href: '/photo-sizes/8x10/' },
      { label: 'PASSAPORTE 2x2', href: '/photo-sizes/2x2-passport/' }
    ],
    sourcesHeading: 'AUDITORIA DE DADOS, PADRÕES E CITAÇÕES',
    sourcesSubtext: 'Confiança na fonte: Derivada diretamente de padrões dimensionais legais e fórmulas de física óptica.',
    confidenceLabel: 'CONFIANÇA: 100% VERIFICADO',
    auditedLabel: 'AUDITADO: NOV 2026',
    methodologyNote: 'Nota de metodologia: Os valores de pixels são calculados usando a fórmula exata: <code>Pixels = Dimensão (polegadas) × PPI</code>. A conversão métrica exata segue a definição do tratado internacional 1 polegada = 25.4 mm. Ao enviar arquivos para minilabs comerciais (Fuji Frontier, Noritsu QSS), permita um sobrecorte padrão de 1% a 2% de borda de sangria mecânica.',
    sources: [
      { name: 'DEPARTAMENTO DE ESTADO DOS EUA', desc: 'Diretrizes do Bureau de Assuntos Consulares 22 C.F.R. § 51.26 para imagens de identificação de viajantes biométricas.', url: 'https://travel.state.gov/content/travel/en/passports/how-apply/photos.html' },
      { name: 'NORMAS ICAO DOC 9303', desc: 'Organização de Aviação Civil Internacional Parte 3: Especificações para passaportes biométricos legíveis por máquina.', url: 'https://www.icao.int/Security/FAL/PKD/Pages/Doc9303.aspx' },
      { name: 'ISO 12234-1 IMAGING', desc: 'Padrões de imagem eletrônica fixa removível e relações de pixels raster dimensionais.', url: 'https://www.iso.org/standard/32463.html' },
      { name: 'NIST HANDBOOK 44', desc: 'Especificações do Instituto Nacional de Padrões e Tecnologia para conversão dimensional física (1 polegada = 25.4 mm).', url: 'https://www.nist.gov/pml/weights-and-measures/publications/nist-handbooks/handbook-44' }
    ]
  },
  ko: {
    meta: {
      title: '사진 크기 참조 라이브러리: 치수, 픽셀 및 비율 | 4x6photosize',
      description: '권위 있는 검증된 사진 인화 크기 참조 가이드. 300, 150, 600 DPI의 정확한 픽셀 치수, 카메라 센서 비율 호환성 (3:2 vs 4:3), ICAO 생체 인식 표준.',
      ogTitle: '사진 크기 참조 라이브러리 — 4x6photosize',
      ogDescription: '검증된 사진 인화 크기. 300, 150, 600 DPI의 정확한 픽셀 치수, 센서 크롭 분석 및 여권 생체 인식 표준.',
      twitterTitle: '사진 크기 참조 라이브러리 — 4x6photosize',
      twitterDescription: '사진 크기 완전 참조: 치수, 300/150/600 DPI 픽셀, 비율 및 센서 크롭 동작.',
    },
    eyebrow: '정규 참조 • 2026년 감사 완료 표준',
    heading: '사진 크기 <span class="text-[#FFC000]">참조 라이브러리</span>',
    intro: '사진 인화 형식에 대한 완전한 기술 인덱스, 300, 150, 600 DPI의 정확한 픽셀 치수, 카메라 센서 크롭 계산 및 국제 생체 인식 표준.',
    statsFormats: '검증된 형식',
    statsFormatsValue: '22개 표준',
    statsBenchmark: '실험실 기준',
    statsBenchmarkValue: '300 DPI',
    statsFlagship: '플래그십 스냅샷',
    statsFlagshipValue: '4 × 6 인치 (2:3)',
    jumpToSection: '섹션으로 이동:',
    jumpMaster: '마스터 치수 표',
    jumpSensor: '카메라 센서 및 크롭 가이드',
    jumpDistance: '해상도 vs 거리',
    jumpBiometric: '생체 인식 및 여권',
    jumpSources: '감사 및 출처',
    masterHeading: '사진 인쇄 사양 마스터 테이블',
    masterIntro: '물리적 치수, 비율, 정확한 픽셀 치수 및 카메라 센서 크롭 특성.',
    searchPlaceholder: '크기로 필터링 (예: 4x6, 8x10)...',
    filterAll: '모든 크기 (22)',
    filterStandard: '표준 인화',
    filterLarge: '벽면 & 대형 형식',
    filterSquare: '정사각형 (1:1)',
    filterPanoramic: '파노라마',
    filterBiometric: '여권 & 생체 인식',
    tableHeaders: {
      format: '형식 / 크기',
      dimensions: '치수 (인치 / 밀리미터)',
      ratio: '비율',
      px300: '300 DPI 픽셀 (실험실)',
      px150: '150 DPI (최소)',
      px600: '600 DPI (아카이브)',
      sensorCrop: '센서 크롭 동작',
      action: '작업'
    },
    flagship: '대표',
    copyBtn: '복사',
    sensorEyebrow: '프리프레스 수학',
    sensorHeading: '카메라 센서 비율 vs. <span class="text-[#FFC000]">인쇄 형태</span>',
    sensorIntro: '왜 사진은 인쇄소에서 크롭될까요? 디지털 카메라 센서와 사진 용지 크기는 서로 다른 시대에 기원을 두고 있어 상충되는 비율을 가지고 있습니다. 불일치는 자동 크롭이나 원치 않는 흰 여백을 강제합니다.',
    sensorRatio: '비율:',
    sensorHardware: '하드웨어 표준',
    sensorTypical: '대표 하드웨어:',
    sensorPerfectFit: '완벽한 무크롭 인쇄:',
    sensorCropRisk: '크롭 위험:',
    goldenRuleHeading: '4X6 vs 8X10 크롭 패러독스 설명',
    distanceEyebrow: '인간 시각 예리도',
    distanceHeading: '해상도 vs. <span class="text-[#FFC000]">관람 거리</span>',
    distanceIntro: '인간의 눈은 약 1 arcminute (60분의 1도)를 분별합니다. 이 광학 상수는 필요한 DPI가 관람 거리에 비례하여 감소하도록 합니다. 24×36인치 벽걸이 인쇄물은 300 DPI가 필요하지 않으며, 아무도 10인치 거리에서 그것을 관찰하지 않기 때문입니다.',
    distanceTableHeaders: {
      distance: '관람 거리',
      context: '일반적인 실제 사용 사례',
      minDpi: '실용적인 경험 법칙',
      targetPpi: '최적 망막 목표',
      opticalLimit: '광학적 한계 (3438 ÷ 거리)'
    },
    opticalFormula: '광학 공식: DPI ≈ 3438 ÷ (거리 (인치))',
    biometricEyebrow: '정부 & 여행 사양',
    biometricHeading: '국제 <span class="text-[#FFC000]">여권 & 생체 인식</span> 표준',
    biometricIntro: '생체 인식 신원 문서는 머리 크기, 눈높이, 얼굴 표정, 배경 중립성을 엄격히 규제합니다. 잘못된 물리적 또는 픽셀 치수를 제출하면 여권이 즉시 거부됩니다.',
    countryUs: '미국',
    countryUsBadge: '국무부',
    countryEu: '영국 & EU 솅겐',
    countryEuBadge: 'ICAO 9303',
    countryCa: '캐나다',
    countryCaBadge: '여권 캐나다',
    sizeLabels: {
      size: '크기:',
      pixels: '300 DPI 픽셀:',
      headHeight: '머리 높이:',
      eyeLine: '바닥부터 눈까지:',
      background: '배경:',
      topMargin: '상단 여백:',
      reverseStamp: '뒷면 도장:'
    },
    toolsEyebrow: '클라이언트 측 정밀 도구',
    toolsHeading: '사진을 정확한 사양으로 크기 조정하거나 자르 필요가 있습니까?',
    toolsIntro: '100% 비공개 브라우저 기반 크기 조정 스튜디오를 사용하세요. 서버 업로드 없음. 즉시 픽셀 완성, 출혈 가이드, 인쇄 포장.',
    tools: [
      { label: '4x6 사진 스튜디오', href: '/' },
      { label: '5x7 사진 스튜디오', href: '/photo-sizes/5x7/' },
      { label: '8x10 사진 스튜디오', href: '/photo-sizes/8x10/' },
      { label: '여권 2x2', href: '/photo-sizes/2x2-passport/' }
    ],
    sourcesHeading: '데이터 감사, 표준 및 출처',
    sourcesSubtext: '정보 출처 신뢰도: 법정 치수 표준 및 광학 물리 공식에서 직접 도출.',
    confidenceLabel: '신뢰도: 100% 검증됨',
    auditedLabel: '감사: 2026년 11월',
    methodologyNote: '방법론 참고: 픽셀 값은 정확한 공식 <code>픽셀 = 치수 (인치) × PPI</code>를 사용하여 계산됩니다. 정확한 미터법 변환은 국제 조약 정의 1 인치 = 25.4 mm를 따릅니다. 상업 미니랩 (Fuji Frontier, Noritsu QSS)에 파일을 보낼 때 표준 1%~2% 기계적 인쇄 여백 오버컷을 허용하십시오.',
    sources: [
      { name: '미국 국무부', desc: '영사 업무국 22 C.F.R. § 51.26 생체 인식 여행자 식별 이미지 가이드라인.', url: 'https://travel.state.gov/content/travel/en/passports/how-apply/photos.html' },
      { name: 'ICAO DOC 9303 표준', desc: '국제 민간 항공 기구 Part 3: 기계 판독 가능 생체 인식 여권 사양.', url: 'https://www.icao.int/Security/FAL/PKD/Pages/Doc9303.aspx' },
      { name: 'ISO 12234-1 이미징', desc: '전자 정지 이미징 제거 가능 메모리 표준 및 차원적 래스터 픽셀 비율.', url: 'https://www.iso.org/standard/32463.html' },
      { name: 'NIST 핸드북 44', desc: '미국 국립 표준 기술 연구소 물리적 치수 변환 사양 (1 인치 = 25.4 mm).', url: 'https://www.nist.gov/pml/weights-and-measures/publications/nist-handbooks/handbook-44' }
    ]
  },
  it: {
    meta: {
      title: 'Biblioteca di Riferimento Formati Foto: Dimensioni, Pixel & Rapporti | 4x6photosize',
      description: 'Guida di riferimento autorevole e verificata per formati di stampa fotografica. Dimensioni pixel esatte a 300, 150 e 600 DPI, compatibilità rapporto sensore (3:2 vs 4:3) e standard biometrici ICAO.',
      ogTitle: 'Biblioteca di Riferimento Formati Foto — 4x6photosize',
      ogDescription: 'Formati di stampa fotografica verificati con dimensioni pixel esatte a 300, 150 e 600 DPI, analisi ritaglio sensore e standard biometrici per passaporto.',
      twitterTitle: 'Biblioteca di Riferimento Formati Foto — 4x6photosize',
      twitterDescription: 'Referenza completa formati foto: dimensioni, pixel a 300/150/600 DPI, rapporti e comportamento di ritaglio sensore.',
    },
    eyebrow: 'RIFERIMENTO CANONICO • STANDARD VERIFICATI 2026',
    heading: 'FORMATI FOTO <span class="text-[#FFC000]">BIBLIOTECA DI RIFERIMENTO</span>',
    intro: 'L\'indice tecnico completo dei formati di stampa fotografica, dimensioni pixel esatte a 300, 150 e 600 DPI, calcoli di ritaglio sensore e standard biometrici internazionali.',
    statsFormats: 'FORMATI VERIFICATI',
    statsFormatsValue: '22 STANDARD',
    statsBenchmark: 'REFERENCE LABORATORIO',
    statsBenchmarkValue: '300 DPI',
    statsFlagship: 'SNAP FLAMESHIP',
    statsFlagshipValue: '4 × 6 POLL (2:3)',
    jumpToSection: 'VAI ALLA SEZIONE:',
    jumpMaster: 'Tabella Dimensioni Master',
    jumpSensor: 'Guida Sensore & Ritaglio',
    jumpDistance: 'Risoluzione vs Distanza',
    jumpBiometric: 'Biometria & Passaporti',
    jumpSources: 'Audit & Fonti',
    masterHeading: 'TABELLA SPECIFICHE DI STAMPA FOTOGRAFICA',
    masterIntro: 'Dimensioni fisiche, rapporti, dimensioni pixel esatte e caratteristiche di ritaglio sensore.',
    searchPlaceholder: 'FILTRA FORMATI (es. 4x6, 8x10)...',
    filterAll: 'TUTTI I FORMATI (22)',
    filterStandard: 'STAMPE STANDARD',
    filterLarge: 'PARETE & FORMATO GRANDE',
    filterSquare: 'QUADRATO (1:1)',
    filterPanoramic: 'PANORAMICA',
    filterBiometric: 'PASSAPORTO & BIOMETRIA',
    tableHeaders: {
      format: 'FORMATO / DIMENSIONE',
      dimensions: 'DIMENSIONI (POL / MM)',
      ratio: 'RAPPORTO',
      px300: '300 DPI PIXEL (LAB)',
      px150: '150 DPI (MIN)',
      px600: '600 DPI (ARCHIVIO)',
      sensorCrop: 'COMPORTAMENTO RITAGLIO SENSORE',
      action: 'AZIONE'
    },
    flagship: 'PRINCIPALE',
    copyBtn: 'COPIA',
    sensorEyebrow: 'MATEMATICA DI PRESTAMPA',
    sensorHeading: 'RAPPORTI SENSORE VS. <span class="text-[#FFC000]">FORME DI STAMPA</span>',
    sensorIntro: 'Perché le foto vengono ritagliate in stampa? I sensori digitali e i formati della carta fotografica hanno origine in epoche diverse con rapporti contrastanti. Le incompatibilità forzano ritaglio automatico o margini bianchi indesiderati.',
    sensorRatio: 'RAPPORTO:',
    sensorHardware: 'STANDARD HARDWARE',
    sensorTypical: 'HARDWARE TIPICO:',
    sensorPerfectFit: 'STAMPE SENZA RITAGLIO PERFETTE:',
    sensorCropRisk: 'RISCHIO RITAGLIO:',
    goldenRuleHeading: 'IL PARADOSSO DI RITAGLIO 4X6 VS 8X10 SPIEGATO',
    distanceEyebrow: 'ACUITÀ VISIVA UMANA',
    distanceHeading: 'RISOLUZIONE VS. <span class="text-[#FFC000]">DISTANZA DI VISIONE</span>',
    distanceIntro: 'L\'occhio umano risolve circa 1 arco-minuto (1/60 di grado). Questa costante ottica detta che il DPI richiesto diminuisce proporzionalmente all\'aumentare della distanza di visione. Una stampa a parete da 24×36 pollici non richiede 300 DPI perché nessuno la esamina a 10 pollici di distanza.',
    distanceTableHeaders: {
      distance: 'DISTANZA DI VISIONE',
      context: "CASO D'USO REALE COMUNE",
      minDpi: 'REGOLA PRATICA GENERALE',
      targetPpi: 'OBIETTIVO RETINA OTTIMALE',
      opticalLimit: 'LIMITE OTTICO (3438 ÷ distanza)'
    },
    opticalFormula: 'FORMULA OTTICA: DPI ≈ 3438 ÷ (Distanza in pollici)',
    biometricEyebrow: 'SPECIFICHE GOVERNATIVE E DI VIAGGIO',
    biometricHeading: 'STANDARD INTERNAZIONALI <span class="text-[#FFC000]">DI PASSAPORTO & BIOMETRIA</span>',
    biometricIntro: 'La documentazione d\'identità biometrica regola rigorosamente la dimensione della testa, l\'altezza del livello degli occhi, l\'espressione facciale e la neutralità dello sfondo. Inviare dimensioni fisiche o di pixel errate causa l\'immediato rifiuto del passaporto.',
    countryUs: 'STATI UNITI',
    countryUsBadge: 'DEPARTMENT OF STATE',
    countryEu: 'REGNO UNITO & UE SCHENGEN',
    countryEuBadge: 'ICAO 9303',
    countryCa: 'CANADA',
    countryCaBadge: 'PASSAPORTO CANADA',
    sizeLabels: {
      size: 'DIMENSIONE:',
      pixels: 'PIXEL @ 300 DPI:',
      headHeight: 'ALTEZZA DELLA TESTA:',
      eyeLine: 'LINEA DEGLI OCCHI DALLA BASE:',
      background: 'SFONDO:',
      topMargin: 'MARGINE SUPERIORE:',
      reverseStamp: 'TIMBRO SUL RETRO:'
    },
    toolsEyebrow: 'STRUMENTI DI PRECISIONE LATO CLIENT',
    toolsHeading: 'HA BISOGNO DI RIDIMENSIONARE O RITAGLIARE UN\'IMMAGINE A SPECIFICHE ESATTE?',
    toolsIntro: 'Usa i nostri studi di ridimensionamento privati nel browser al 100% con zero caricamenti sul server. Perfezione dei pixel istantanea, guide di sanguatura e confezione di stampa.',
    tools: [
      { label: 'STUDIO 4x6', href: '/' },
      { label: 'STUDIO 5x7', href: '/photo-sizes/5x7/' },
      { label: 'STUDIO 8x10', href: '/photo-sizes/8x10/' },
      { label: 'PASSAPORTO 2x2', href: '/photo-sizes/2x2-passport/' }
    ],
    sourcesHeading: 'VERIFICA DATI, STANDARD E CITAZIONI',
    sourcesSubtext: 'Affidabilità della fonte: Derivata direttamente da standard dimensionali legali e formule di fisica ottica.',
    confidenceLabel: 'AFFIDABILITÀ: 100% VERIFICATO',
    auditedLabel: 'VERIFICATO: NOV 2026',
    methodologyNote: 'Nota metodologica: I valori pixel vengono calcolati utilizzando la formula esatta: <code>Pixel = Dimensione (pollici) × PPI</code>. La conversione metrica esatta segue la definizione del trattato internazionale 1 pollice = 25,4 mm. Quando si inviano file a minilab commerciali (Fuji Frontier, Noritsu QSS), si consenta un sovraccarico standard del 1% al 2% di bordo di stampa meccanico.',
    sources: [
      { name: 'DIPARTIMENTO DI STATO USA', desc: 'Ufficio Affari Consolari 22 C.F.R. § 51.26 linee guida per immagini di identificazione viaggiatore biometriche.', url: 'https://travel.state.gov/content/travel/en/passports/how-apply/photos.html' },
      { name: 'NORMATIVE ICAO DOC 9303', desc: 'Organizzazione Internazionale dell’Aviazione Civile Parte 3: Specifiche per passaporti biometrici leggibili da macchina.', url: 'https://www.icao.int/Security/FAL/PKD/Pages/Doc9303.aspx' },
      { name: 'ISO 12234-1 IMAGING', desc: 'Standard di imaging elettronico statico e rapporti di pixel raster dimensionali.', url: 'https://www.iso.org/standard/32463.html' },
      { name: 'NIST HANDBOOK 44', desc: 'Specifiche del National Institute of Standards and Technology per conversione dimensionale fisica (1 pollice = 25,4 mm).', url: 'https://www.nist.gov/pml/weights-and-measures/publications/nist-handbooks/handbook-44' }
    ]
  },
};
