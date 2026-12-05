import type { Lang } from '../../../ui';

export interface PixelRulerCopy {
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
  subheading: string;
  ctaBadge: string;
  ctaLabel: string;
  loadingLabel: string;
  uploadLabel: string;
  measureLabel: string;
  calibrationLabel: string;
  unitsLabel: string;
}

export const dict: Record<Lang, PixelRulerCopy> = {
  en: {
    meta: {
      title: 'Pixel Ruler Online — Measure Pixels, Inches, CM & MM on Images | PrecisionPrint',
      description: 'Free pixel ruler online tool to measure pixel distances, bounding boxes, angles, and coordinates on any image. Pixel measure in mm, cm, and inches with DPI calibration. 100% private in-browser.',
      ogTitle: 'Pixel Ruler Online — Measure Pixels, Inches, CM & MM | PrecisionPrint',
      ogDescription: 'Free pixel ruler online tool to measure pixel distances, bounding boxes, angles, and coordinates on any image.',
      twitterTitle: 'Pixel Ruler Online — Measure Pixels, Inches, CM & MM | PrecisionPrint',
      twitterDescription: 'Free pixel ruler online: measure pixel distances, bounding boxes, angles on images. Supports px, inches, cm, mm with DPI calibration.',
    },
    eyebrow: 'PIXEL RULER',
    heading: 'Pixel Ruler — Measure Any Image',
    subheading: 'Precision measurement instrument for images. Measure line distances, bounding boxes, angles, and calibrate to inches/mm.',
    ctaBadge: 'LOCAL CANVAS ONLY &bull; 0 SERVER UPLOAD',
    ctaLabel: 'MEASURE DISTANCE',
    loadingLabel: 'PROCESSING IMAGE...',
    uploadLabel: 'UPLOAD IMAGE',
    measureLabel: 'MEASURE',
    calibrationLabel: 'DPI CALIBRATION',
    unitsLabel: 'UNITS: PX / IN / CM / MM',
  },
  es: {
    meta: {
      title: 'Regla de Píxeles Online — Medir Píxeles, Pulgadas, CM y MM en Imágenes | PrecisiónPrint',
      description: 'Herramienta gratuita de regla de píxeles online para medir distancias de píxeles, áreas delimitadoras, ángulos y coordenadas en cualquier imagen.',
      ogTitle: 'Regla de Píxeles Online — Medir Píxeles, Pulgadas, CM y MM | PrecisiónPrint',
      ogDescription: 'Regla de píxeles online gratuita para medir distancias, áreas y ángulos en imágenes.',
      twitterTitle: 'Regla de Píxeles Online — Medir Píxeles, Pulgadas, CM y MM | PrecisiónPrint',
      twitterDescription: 'Regla de píxeles online gratuita: mide distancias, áreas y ángulos en imágenes.',
    },
    eyebrow: 'REGLA DE PÍXELES',
    heading: 'Regla de Píxeles — Mide Cualquier Imagen',
    subheading: 'Instrumento de medición de precisión para imágenes. Mide distancias de líneas, áreas delimitadoras, ángulos y calibra a pulgadas/mm.',
    ctaBadge: 'SOLO LIENZO LOCAL &bull; 0 ENVÍO AL SERVIDOR',
    ctaLabel: 'MEDIR DISTANCIA',
    loadingLabel: 'PROCESANDO IMAGEN...',
    uploadLabel: 'SUBIR IMAGEN',
    measureLabel: 'MEDIR',
    calibrationLabel: 'CALIBRACIÓN DPI',
    unitsLabel: 'UNIDADES: PX / PULG / CM / MM',
  },
  ja: {
    meta: {
      title: 'ピクセル定規オンライン — 画像上のピクセル、インチ、センチ、ミリメートルを測定 | 精密プリント',
      description: '画像上のピクセル距離、境界ボックス、角度、座標を測定する無料のピクセル定規オンラインツール。',
      ogTitle: 'ピクセル定規オンライン — ピクセル、インチ、センチ、ミリメートル | 精密プリント',
      ogDescription: '画像上のピクセル距離、境界ボックス、角度、座標を測定する無料のピクセル定規オンラインツール。',
      twitterTitle: 'ピクセル定規オンライン — ピクセル、インチ、センチ、ミリメートル | 精密プリント',
      twitterDescription: '画像上のピクセル距離、境界ボックス、角度を測定する無料オンラインピクセル定規。',
    },
    eyebrow: 'ピクセル定規',
    heading: 'ピクセル定規 — 任意の画像を測定',
    subheading: '画像のための精密測定ツール。線距離、境界ボックス、角度を測定し、インチ/mmに校正。',
    ctaBadge: 'ローカルキャンバスのみ &bull; サーバーアップロードゼロ',
    ctaLabel: '距離を測定',
    loadingLabel: '画像を処理中...',
    uploadLabel: '画像をアップロード',
    measureLabel: '測定',
    calibrationLabel: 'DPI校正',
    unitsLabel: '単位: PX / インチ / CM / MM',
  },
  zh: {
    meta: {
      title: '像素标尺在线 — 测量图片上的像素、英寸、厘米和毫米 | 精准印艺',
      description: '免费在线像素标尺工具，用于测量任何图片上的像素距离、边框、角度和坐标。',
      ogTitle: '像素标尺在线 — 像素、英寸、厘米、毫米 | 精准印艺',
      ogDescription: '免费在线像素标尺工具，用于测量图片上的像素距离、边框和角度。',
      twitterTitle: '像素标尺在线 — 像素、英寸、厘米、毫米 | 精准印艺',
      twitterDescription: '免费在线像素标尺：测量图片上的像素距离、边框和角度。',
    },
    eyebrow: '像素标尺',
    heading: '像素标尺 — 测量任何图片',
    subheading: '图片的精密测量工具。测量线段距离、边框、角度，并校准到英寸/毫米。',
    ctaBadge: '仅本地画布 &bull; 零服务器上传',
    ctaLabel: '测量距离',
    loadingLabel: '正在处理图片...',
    uploadLabel: '上传图片',
    measureLabel: '测量',
    calibrationLabel: 'DPI 校准',
    unitsLabel: '单位: PX / 英寸 / 厘米 / 毫米',
  },
  fr: {
    meta: {
      title: 'Règle Pixel en Ligne — Mesurer Pixels, Pouces, CM & MM sur Images | PrécisionPrint',
      description: 'Outil gratuit de règle pixel en ligne pour mesurer les distances, boîtes englobantes, angles et coordonnées sur n\'importe quelle image.',
      ogTitle: 'Règle Pixel en Ligne — Pixels, Pouces, CM & MM | PrécisionPrint',
      ogDescription: 'Outil gratuit de règle pixel en ligne pour mesurer les distances, boîtes englobantes et angles sur des images.',
      twitterTitle: 'Règle Pixel en Ligne — Pixels, Pouces, CM & MM | PrécisionPrint',
      twitterDescription: 'Règle pixel en ligne gratuite : mesurez les distances, boîtes englobantes et angles sur des images.',
    },
    eyebrow: 'RÈGLE PIXEL',
    heading: 'Règle Pixel — Mesurer Toute Image',
    subheading: 'Instrument de mesure de précision pour images. Mesurez les distances de lignes, boîtes englobantes, angles, et étalonnez en pouces/mm.',
    ctaBadge: 'CANVAS LOCAL UNIQUEMENT &bull; 0 ENVOI SERVEUR',
    ctaLabel: 'MESURER DISTANCE',
    loadingLabel: 'TRAITEMENT DE L\'IMAGE...',
    uploadLabel: 'TÉLÉCHARGER UNE IMAGE',
    measureLabel: 'MESURER',
    calibrationLabel: 'ÉTALONNAGE DPI',
    unitsLabel: 'UNITÉS: PX / PO / CM / MM',
  },
  de: {
    meta: {
      title: 'Pixel-Lineal Online — Pixel, Zoll, CM & MM auf Bildern Messen | PräzisionPrint',
      description: 'Kostenloses Online-Pixel-Lineal-Tool zum Messen von Pixelabständen, Begrenzungsboxen, Winkeln und Koordinaten auf jedem Bild.',
      ogTitle: 'Pixel-Lineal Online — Pixel, Zoll, CM & MM | PräzisionPrint',
      ogDescription: 'Kostenloses Pixel-Lineal-Tool zum Messen von Abständen, Boxen und Winkeln auf Bildern.',
      twitterTitle: 'Pixel-Lineal Online — Pixel, Zoll, CM & MM | PräzisionPrint',
      twitterDescription: 'Kostenloses Online-Pixel-Lineal: Messen von Abständen, Boxen und Winkeln auf Bildern.',
    },
    eyebrow: 'PIXEL-LINEAL',
    heading: 'Pixel-Lineal — Jedes Bild Messen',
    subheading: 'Präzises Messinstrument für Bilder. Streckenabstände, Begrenzungsboxen, Winkel messen und auf Zoll/mm kalibrieren.',
    ctaBadge: 'NUR LOKALES CANVAS &bull; 0 SERVER-UPLOAD',
    ctaLabel: 'ABSTAND MESSEN',
    loadingLabel: 'BILD WIRD VERARBEITET...',
    uploadLabel: 'BILD HOCHLADEN',
    measureLabel: 'MESSEN',
    calibrationLabel: 'DPI-KALIBRIERUNG',
    unitsLabel: 'EINHEITEN: PX / ZOLL / CM / MM',
  },
  pt: {
    meta: {
      title: 'Régua de Pixels Online — Medir Pixels, Polegadas, CM e MM em Imagens | PrecisãoPrint',
      description: 'Ferramenta gratuita de régua de pixels online para medir distâncias de pixels, caixas delimitadoras, ângulos e coordenadas em qualquer imagem.',
      ogTitle: 'Régua de Pixels Online — Medir Pixels, Polegadas, CM e MM | PrecisãoPrint',
      ogDescription: 'Ferramenta gratuita de régua de pixels online para medir distâncias, caixas e ângulos em imagens.',
      twitterTitle: 'Régua de Pixels Online — Medir Pixels, Polegadas, CM e MM | PrecisãoPrint',
      twitterDescription: 'Régua de pixels online gratuita: meça distâncias, caixas e ângulos em imagens.',
    },
    eyebrow: 'RÉGUA DE PIXELS',
    heading: 'Régua de Pixels — Medir Qualquer Imagem',
    subheading: 'Instrumento de medição de precisão para imagens. Meça distâncias de linhas, caixas delimitadoras, ângulos e calibre para polegadas/mm.',
    ctaBadge: 'APENAS CANVAS LOCAL &bull; 0 ENVIO AO SERVIDOR',
    ctaLabel: 'MEDIR DISTÂNCIA',
    loadingLabel: 'PROCESSANDO IMAGEM...',
    uploadLabel: 'ENVIAR IMAGEM',
    measureLabel: 'MEDIR',
    calibrationLabel: 'CALIBRAÇÃO DPI',
    unitsLabel: 'UNIDADES: PX / POL / CM / MM',
  },
  ko: {
    meta: {
      title: '픽셀 자 온라인 — 이미지에서 픽셀, 인치, CM 및 MM 측정 | 정밀프린트',
      description: '이미지에서 픽셀 거리, 경계 상자, 각도 및 좌표를 측정하는 무료 픽셀 자 온라인 도구입니다.',
      ogTitle: '픽셀 자 온라인 — 픽셀, 인치, CM 및 MM | 정밀프린트',
      ogDescription: '이미지에서 픽셀 거리, 경계 상자 및 각도를 측정하는 무료 픽셀 자 온라인 도구입니다.',
      twitterTitle: '픽셀 자 온라인 — 픽셀, 인치, CM 및 MM | 정밀프린트',
      twitterDescription: '이미지에서 픽셀 거리, 경계 상자 및 각도를 측정하는 무료 온라인 픽셀 자입니다.',
    },
    eyebrow: '픽셀 자',
    heading: '픽셀 자 — 모든 이미지 측정',
    subheading: '이미지를 위한 정밀 측정 도구. 선 거리, 경계 상자, 각도를 측정하고 인치/mm로 보정합니다.',
    ctaBadge: '로컬 캔버스만 &bull; 서버 업로드 제로',
    ctaLabel: '거리 측정',
    loadingLabel: '이미지 처리 중...',
    uploadLabel: '이미지 업로드',
    measureLabel: '측정',
    calibrationLabel: 'DPI 보정',
    unitsLabel: '단위: PX / 인치 / CM / MM',
  },
  it: {
    meta: {
      title: 'Righello Pixel Online — Misura Pixel, Pollici, CM e MM su Immagini | PrecisionePrint',
      description: 'Strumento gratuito di righello pixel online per misurare distanze pixel, bounding box, angoli e coordinate su qualsiasi immagine.',
      ogTitle: 'Righello Pixel Online — Pixel, Pollici, CM e MM | PrecisionePrint',
      ogDescription: 'Strumento gratuito di righello pixel online per misurare distanze, bounding box e angoli su immagini.',
      twitterTitle: 'Righello Pixel Online — Pixel, Pollici, CM e MM | PrecisionePrint',
      twitterDescription: 'Righello pixel online gratuito: misura distanze, bounding box e angoli su immagini.',
    },
    eyebrow: 'RIGHELLO PIXEL',
    heading: 'Righello Pixel — Misura Qualsiasi Immagine',
    subheading: 'Strumento di misura di precisione per immagini. Misura distanze di linea, bounding box, angoli e calibra in pollici/mm.',
    ctaBadge: 'SOLO CANVAS LOCALE &bull; 0 CARICAMENTO SERVER',
    ctaLabel: 'MISURA DISTANZA',
    loadingLabel: 'ELABORAZIONE IMMAGINE...',
    uploadLabel: 'CARICA IMMAGINE',
    measureLabel: 'MISURA',
    calibrationLabel: 'CALIBRAZIONE DPI',
    unitsLabel: 'UNITÀ: PX / POLL / CM / MM',
  },
};
