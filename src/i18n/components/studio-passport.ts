import type { Lang } from '../ui';

export interface StudioPassportDict {
  // Hero
  badgeBiometric: string;
  badgeCompliant: string;
  heroTitleStart: string;
  heroTitleAccent: string;
  heroTitleEnd: string;
  heroDesc: string;
  statPhysicalLabel: string;
  statPhysicalVal: string;
  statPixelsLabel: string;
  statPixelsVal: string;
  statSheetLabel: string;
  statSheetVal: string;

  // Step 1: Upload
  step1Title: string;
  step1Formats: string;
  dropPrefix: string;
  dropBrowse: string;
  dropPrivacy: string;
  sampleLabel: string;
  samplePortraitTitle: string;
  samplePortraitDesc: string;
  sampleWideTitle: string;
  sampleWideDesc: string;

  // Step 2: Output Format & Alignment
  step2Title: string;
  modeSheetTitle: string;
  modeSheetDesc: string;
  modeSingleTitle: string;
  modeSingleDesc: string;
  zoomLabel: string;
  yOffsetLabel: string;

  // Step 3: Standard & Resolution
  step3Title: string;
  countryLabel: string;
  countryUs: string;
  countryIndia: string;
  countryUk: string;
  countryCanada: string;
  resolutionLabel: string;
  dpi300Label: string;
  dpi600Label: string;

  // Canvas & Preview
  fullscreenTitle: string;
  fullscreenLabel: string;
  canvasTitleSheet: string;
  canvasTitleSingle: string;
  statusLabel: string;
  statusValue: string;
  guideCrown: string;
  guideEye: string;
  guideChin: string;
  loaderText: string;

  // Export Footer
  outputLabel: string;
  initialMetaRes: string;
  headHeightLabel: string;
  headHeightVal: string;
  toggleHeadGuide: string;
  btnDownloadSheet: string;
  btnDownloadSingle: string;
  btnDownloadPng: string;
  footerPrintNote: string;
  footerExifNote: string;
  authorityNote: string;
  sheetPrintNote: string;

  // JS-rendered messages
  js: {
    metaResSheet: string;
    metaResSingle: string;
    canvasSheetFooter: string;
    canvasTitleSheet: string;
    canvasTitleSingle: string;
    btnDownloadSheet: string;
    btnDownloadSingle: string;
  };
}

export const studioPassportDict: Record<Lang, StudioPassportDict> = {
  en: {
    badgeBiometric: 'BIOMETRIC CERTIFIED',
    badgeCompliant: 'ICAO / US STATE DEPT COMPLIANT',
    heroTitleStart: '2X2 ',
    heroTitleAccent: 'PASSPORT PHOTO',
    heroTitleEnd: ' STUDIO',
    heroDesc:
      'Convert, crop, and align any portrait to official 2×2 inch (600 × 600 px @ 300 DPI) passport specs. Export as a single photo or a 6-up printable 4×6 sheet to print at Walgreens or CVS for under $0.50!',
    statPhysicalLabel: 'PHYSICAL SIZE',
    statPhysicalVal: '2.0 × 2.0 IN (51 × 51 MM)',
    statPixelsLabel: 'TARGET PIXELS',
    statPixelsVal: '600 × 600 PX',
    statSheetLabel: 'PRINT SHEET',
    statSheetVal: '6-UP ON 4×6"',

    step1Title: '1. SELECT PASSPORT PORTRAIT',
    step1Formats: 'JPEG • PNG • WEBP',
    dropPrefix: 'DROP PORTRAIT PHOTO HERE OR ',
    dropBrowse: 'BROWSE FILE',
    dropPrivacy: 'Never uploaded to any server. 100% private biometric processing.',
    sampleLabel: 'OR TEST WITH SAMPLE PORTRAITS:',
    samplePortraitTitle: 'Standard Portrait',
    samplePortraitDesc: 'Centred Head & Eyes',
    sampleWideTitle: 'Wider Shot',
    sampleWideDesc: 'Crop to Biometric Head',

    step2Title: '2. OUTPUT FORMAT',
    modeSheetTitle: '6-UP ON 4X6 SHEET',
    modeSheetDesc: 'Print 6 photos on a 4x6 print at Walgreens/CVS for ~$0.39!',
    modeSingleTitle: 'SINGLE 2X2 PHOTO',
    modeSingleDesc: '600×600 px digital photo for online passport/visa portals.',
    zoomLabel: 'HEAD ZOOM / SCALE',
    yOffsetLabel: 'VERTICAL POSITION (Y-OFFSET)',

    step3Title: '3. PASSPORT STANDARD & RESOLUTION',
    countryLabel: 'COUNTRY / STANDARD',
    countryUs: 'UNITED STATES: 2 × 2 in (51 × 51 mm) - Passport, Visa, Green Card',
    countryIndia: 'INDIA: 2 × 2 in (51 × 51 mm) - Passport & OCI Card',
    countryUk: 'UK / SCHENGEN: 35 × 45 mm (Available in comparison guide)',
    countryCanada: 'CANADA: 50 × 70 mm (Available in comparison guide)',
    resolutionLabel: 'RESOLUTION:',
    dpi300Label: '300 DPI (600×600 px)',
    dpi600Label: '600 DPI (1200×1200 px)',

    fullscreenTitle: 'Toggle full screen (Esc to exit)',
    fullscreenLabel: 'FULL SCREEN',
    canvasTitleSheet: '6-UP PASSPORT 4X6 PRINT SHEET PREVIEW',
    canvasTitleSingle: 'SINGLE 2X2 PASSPORT PHOTO PREVIEW',
    statusLabel: 'STATUS:',
    statusValue: 'BIOMETRIC COMPLIANT',
    guideCrown: 'CROWN (TOP OF HAIR)',
    guideEye: 'EYE LEVEL LINE',
    guideChin: 'CHIN LINE',
    loaderText: 'PREPARING BIOMETRIC PRINT...',

    outputLabel: 'OUTPUT: ',
    initialMetaRes: '1800 × 1200 PX (6 PHOTOS, LANDSCAPE 4x6 SHEET)',
    headHeightLabel: 'HEAD HEIGHT: ',
    headHeightVal: '1.0" - 1.375" (50-69%)',
    toggleHeadGuide: 'TOGGLE HEAD GUIDE',
    btnDownloadSheet: 'DOWNLOAD 6-UP PRINT SHEET (JPG)',
    btnDownloadSingle: 'DOWNLOAD 2X2 PHOTO (JPG)',
    btnDownloadPng: 'LOSSLESS PNG',
    footerPrintNote: '✓ Print on standard 4×6 photo paper at Walgreens / CVS / Walmart for $0.39!',
    footerExifNote: 'EXIF 300 DPI METADATA INCLUDED',
    authorityNote: 'Size guide only. Always confirm with the issuing authority.',
    sheetPrintNote: 'Home-printed or cut 2×2 photos are accepted for US applications only on photo-quality paper; the UK requires professionally printed photos.',

    js: {
      metaResSheet: '{w} × {h} PX (6 PHOTOS ON 4×6")',
      metaResSingle: '{w} × {h} PX (SINGLE 2×2")',
      canvasSheetFooter: 'OFFICIAL 2×2" PASSPORT PHOTOS • 300 DPI LAB SPEC • CUT ALONG DOTTED LINES',
      canvasTitleSheet: '6-UP PASSPORT 4X6 PRINT SHEET PREVIEW',
      canvasTitleSingle: 'SINGLE 2X2 PASSPORT PHOTO PREVIEW',
      btnDownloadSheet: 'DOWNLOAD 6-UP PRINT SHEET (JPG)',
      btnDownloadSingle: 'DOWNLOAD 2X2 PHOTO (JPG)',
    },
  },

  es: {
    badgeBiometric: 'CERTIFICADO BIOMÉTRICO',
    badgeCompliant: 'NORMA OACI / DEPTO. DE ESTADO EE. UU.',
    heroTitleStart: 'ESTUDIO DE ',
    heroTitleAccent: 'FOTO PASAPORTE',
    heroTitleEnd: ' 2X2',
    heroDesc:
      'Convierte, recorta y alinea cualquier retrato al formato oficial de pasaporte de 2×2 pulgadas (600 × 600 px a 300 DPI). Exporta una foto individual o una hoja 4×6 con 6 copias para imprimir en laboratorio.',
    statPhysicalLabel: 'TAMAÑO FÍSICO',
    statPhysicalVal: '2,0 × 2,0 IN (51 × 51 MM)',
    statPixelsLabel: 'PÍXELES OBJETIVO',
    statPixelsVal: '600 × 600 PX',
    statSheetLabel: 'HOJA DE IMPRESIÓN',
    statSheetVal: '6 EN 4×6"',

    step1Title: '1. SELECCIONAR RETRATO DE PASAPORTE',
    step1Formats: 'JPEG • PNG • WEBP',
    dropPrefix: 'ARRASTRA TU FOTO AQUÍ O ',
    dropBrowse: 'EXAMINAR ARCHIVO',
    dropPrivacy: 'Nunca se sube a ningún servidor. Procesamiento biométrico 100% privado.',
    sampleLabel: 'O PRUEBA CON RETRATOS DE MUESTRA:',
    samplePortraitTitle: 'Retrato Estándar',
    samplePortraitDesc: 'Cabeza y ojos centrados',
    sampleWideTitle: 'Toma Amplia',
    sampleWideDesc: 'Recorte biométrico de cabeza',

    step2Title: '2. FORMATO DE SALIDA',
    modeSheetTitle: 'HOJA 4X6 CON 6 FOTOS',
    modeSheetDesc: 'Imprime 6 fotos en papel 4x6 en tiendas de revelado por pocos céntimos.',
    modeSingleTitle: 'FOTO INDIVIDUAL 2X2',
    modeSingleDesc: 'Imagen digital de 600×600 px para portales oficiales de pasaporte/visa.',
    zoomLabel: 'ZOOM / ESCALA DE CABEZA',
    yOffsetLabel: 'POSICIÓN VERTICAL (EJE Y)',

    step3Title: '3. NORMA DE PASAPORTE Y RESOLUCIÓN',
    countryLabel: 'PAÍS / NORMA',
    countryUs: 'ESTADOS UNIDOS: 2 × 2 in (51 × 51 mm) - Pasaporte, Visa, Green Card',
    countryIndia: 'INDIA: 2 × 2 in (51 × 51 mm) - Pasaporte y Tarjeta OCI',
    countryUk: 'REINO UNIDO / SCHENGEN: 35 × 45 mm (Disponible en guía comparativa)',
    countryCanada: 'CANADÁ: 50 × 70 mm (Disponible en guía comparativa)',
    resolutionLabel: 'RESOLUCIÓN:',
    dpi300Label: '300 DPI (600×600 px)',
    dpi600Label: '600 DPI (1200×1200 px)',

    fullscreenTitle: 'Alternar pantalla completa (Esc para salir)',
    fullscreenLabel: 'PANTALLA COMPLETA',
    canvasTitleSheet: 'VISTA PREVIA HOJA 4X6 CON 6 FOTOS',
    canvasTitleSingle: 'VISTA PREVIA FOTO PASAPORTE 2X2',
    statusLabel: 'ESTADO:',
    statusValue: 'CUMPLE BIOMETRÍA',
    guideCrown: 'CORONILLA (PARTE SUPERIOR)',
    guideEye: 'LÍNEA DE LOS OJOS',
    guideChin: 'LÍNEA DEL MENTÓN',
    loaderText: 'PREPARANDO COPIA BIOMÉTRICA...',

    outputLabel: 'SALIDA: ',
    initialMetaRes: '1800 × 1200 PX (6 FOTOS, HOJA 4x6 HORIZONTAL)',
    headHeightLabel: 'ALTURA CABEZA: ',
    headHeightVal: '1.0" - 1.375" (50-69%)',
    toggleHeadGuide: 'MOSTRAR/OCULTAR GUÍA',
    btnDownloadSheet: 'DESCARGAR HOJA 6 FOTOS (JPG)',
    btnDownloadSingle: 'DESCARGAR FOTO 2X2 (JPG)',
    btnDownloadPng: 'PNG SIN PÉRDIDA',
    footerPrintNote: '✓ ¡Imprime en papel foto estándar 4×6 (10×15 cm) en cualquier laboratorio!',
    footerExifNote: 'METADATOS EXIF 300 DPI INCLUIDOS',
    authorityNote: 'Solo guía de tamaño. Siempre confirma con la autoridad emisora.',
    sheetPrintNote: 'Las fotos 2×2 caseras o recortadas se aceptan para solicitudes de EE. UU. solo en papel fotográfico de calidad; el Reino Unido requiere fotos impresas profesionalmente.',

    js: {
      metaResSheet: '{w} × {h} PX (6 FOTOS EN 4×6")',
      metaResSingle: '{w} × {h} PX (INDIVIDUAL 2×2")',
      canvasSheetFooter: 'FOTOS OFICIALES 2×2" • ESPECIFICACIÓN LAB 300 DPI • CORTAR POR LÍNEA PUNTEADA',
      canvasTitleSheet: 'VISTA PREVIA HOJA 4X6 CON 6 FOTOS',
      canvasTitleSingle: 'VISTA PREVIA FOTO PASAPORTE 2X2',
      btnDownloadSheet: 'DESCARGAR HOJA 6 FOTOS (JPG)',
      btnDownloadSingle: 'DESCARGAR FOTO 2X2 (JPG)',
    },
  },

  ja: {
    badgeBiometric: '生体認証規格対応',
    badgeCompliant: 'ICAO / 米国務省規格準拠',
    heroTitleStart: '2X2 ',
    heroTitleAccent: 'パスポート写真',
    heroTitleEnd: ' スタジオ',
    heroDesc:
      'あらゆるポートレートを公式 2×2インチ（600 × 600 px @ 300 DPI）のパスポート・証明写真規格に変換・トリミング。単体画像または4×6（KG判）6面印刷シートとして出力できます。',
    statPhysicalLabel: '物理サイズ',
    statPhysicalVal: '2.0 × 2.0 IN (51 × 51 MM)',
    statPixelsLabel: '目標ピクセル',
    statPixelsVal: '600 × 600 PX',
    statSheetLabel: '印刷シート',
    statSheetVal: '4×6" に 6面配置',

    step1Title: '1. パスポート用顔写真を選択',
    step1Formats: 'JPEG • PNG • WEBP',
    dropPrefix: 'ここに顔写真をドロップ または ',
    dropBrowse: 'ファイルを選択',
    dropPrivacy: 'サーバー送信一切なし。100%ブラウザ内で安全に生体位置調整。',
    sampleLabel: 'またはサンプル写真で試す:',
    samplePortraitTitle: '標準ポートレート',
    samplePortraitDesc: '顔・目の位置が中央',
    sampleWideTitle: '引きのショット',
    sampleWideDesc: '生体認証サイズへ拡大切り抜き',

    step2Title: '2. 出力フォーマット',
    modeSheetTitle: '4X6 シート 6面配置',
    modeSheetDesc: '4x6（KG判）1枚に6枚配置して写真店で格安プリント！',
    modeSingleTitle: '単体 2X2 写真',
    modeSingleDesc: 'オンライン申請用の 600×600 px デジタル証明写真。',
    zoomLabel: '顔のズーム / 倍率',
    yOffsetLabel: '上下位置 (Yオフセット)',

    step3Title: '3. パスポート規格と解像度',
    countryLabel: '国 / 規格',
    countryUs: '米国: 2 × 2 in (51 × 51 mm) - パスポート・ビザ・グリーンカード',
    countryIndia: 'インド: 2 × 2 in (51 × 51 mm) - パスポート・OCIカード',
    countryUk: '英国 / シェンゲン: 35 × 45 mm (比較ガイドに掲載)',
    countryCanada: 'カナダ: 50 × 70 mm (比較ガイドに掲載)',
    resolutionLabel: '解像度:',
    dpi300Label: '300 DPI (600×600 px)',
    dpi600Label: '600 DPI (1200×1200 px)',

    fullscreenTitle: '全画面表示を切り替え (Escで終了)',
    fullscreenLabel: '全画面表示',
    canvasTitleSheet: '6面パスポート 4X6 印刷シート プレビュー',
    canvasTitleSingle: '単体 2X2 パスポート写真 プレビュー',
    statusLabel: 'ステータス:',
    statusValue: '生体認証規格適合',
    guideCrown: '頭頂部（髪の最上部）',
    guideEye: '目の高さライン',
    guideChin: 'あごのライン',
    loaderText: '証明写真を生成中...',

    outputLabel: '出力: ',
    initialMetaRes: '1800 × 1200 PX (6枚, 横向き 4x6 シート)',
    headHeightLabel: '顔の高さ: ',
    headHeightVal: '1.0" - 1.375" (50-69%)',
    toggleHeadGuide: '顔ガイド表示切替',
    btnDownloadSheet: '6面印刷シートをダウンロード (JPG)',
    btnDownloadSingle: '2X2 写真をダウンロード (JPG)',
    btnDownloadPng: '可逆圧縮 PNG',
    footerPrintNote: '✓ 標準の4×6（KG判）写真用紙にそのままプリント可能！',
    footerExifNote: 'EXIF 300 DPI メタデータ付与',
    authorityNote: 'サイズガイドのみです。発行機関に必ずご確認ください。',
    sheetPrintNote: '自宅印刷またはカットした2×2写真は、写真用紙を使用した場合のみ米国の申請で受け付けられます。英国はプロによるプリントが必要です。',

    js: {
      metaResSheet: '{w} × {h} PX (4×6" に 6枚)',
      metaResSingle: '{w} × {h} PX (単体 2×2")',
      canvasSheetFooter: 'OFFICIAL 2×2" PASSPORT PHOTOS • 300 DPI LAB SPEC • 点線に沿ってカット',
      canvasTitleSheet: '6面パスポート 4X6 印刷シート プレビュー',
      canvasTitleSingle: '単体 2X2 パスポート写真 プレビュー',
      btnDownloadSheet: '6面印刷シートをダウンロード (JPG)',
      btnDownloadSingle: '2X2 写真をダウンロード (JPG)',
    },
  },

  zh: {
    badgeBiometric: '生物识别认证',
    badgeCompliant: '符合 ICAO / 美国国务院标准',
    heroTitleStart: '2X2 ',
    heroTitleAccent: '护照证件照',
    heroTitleEnd: ' 工作室',
    heroDesc:
      '将任意人像照片裁剪并对齐至官方 2×2 英寸（600 × 600 像素 @ 300 DPI）护照规格。可导出单张照片或 4×6 英寸（6寸）6连拍排版打印页，冲印省钱又快捷！',
    statPhysicalLabel: '物理尺寸',
    statPhysicalVal: '2.0 × 2.0 英寸 (51 × 51 毫米)',
    statPixelsLabel: '目标像素',
    statPixelsVal: '600 × 600 PX',
    statSheetLabel: '冲印排版',
    statSheetVal: '4×6" 排版 6 张',

    step1Title: '1. 选择护照人像照片',
    step1Formats: 'JPEG • PNG • WEBP',
    dropPrefix: '将人像照片拖放至此或 ',
    dropBrowse: '浏览文件',
    dropPrivacy: '绝不上传至任何服务器。100% 本地私密生物识别处理。',
    sampleLabel: '或使用示例照片测试:',
    samplePortraitTitle: '标准人像',
    samplePortraitDesc: '头部与双眼居中',
    sampleWideTitle: '广角半身照',
    sampleWideDesc: '裁剪至标准头像比例',

    step2Title: '2. 输出格式',
    modeSheetTitle: '4X6 排版 6 张',
    modeSheetDesc: '在一张 4x6（6寸）相纸上打印 6 张，冲印店打印超划算！',
    modeSingleTitle: '单张 2X2 照片',
    modeSingleDesc: '600×600 像素数码证件照，适用于网上护照/签证申请系统。',
    zoomLabel: '头部缩放 / 比例',
    yOffsetLabel: '垂直位置 (Y轴偏移)',

    step3Title: '3. 护照规格与分辨率',
    countryLabel: '国家 / 标准',
    countryUs: '美国: 2 × 2 英寸 (51 × 51 mm) - 护照、签证、绿卡',
    countryIndia: '印度: 2 × 2 英寸 (51 × 51 mm) - 护照与 OCI 卡',
    countryUk: '英国 / 申根区: 35 × 45 mm (详见尺寸对比指南)',
    countryCanada: '加拿大: 50 × 70 mm (详见尺寸对比指南)',
    resolutionLabel: '分辨率:',
    dpi300Label: '300 DPI (600×600 px)',
    dpi600Label: '600 DPI (1200×1200 px)',

    fullscreenTitle: '切换全屏模式 (按 Esc 退出)',
    fullscreenLabel: '全屏显示',
    canvasTitleSheet: '6连拍 4X6 冲印排版预览',
    canvasTitleSingle: '单张 2X2 护照照片预览',
    statusLabel: '状态:',
    statusValue: '符合生物识别标准',
    guideCrown: '头顶（头发最高处）',
    guideEye: '双眼水平线',
    guideChin: '下巴基准线',
    loaderText: '正在生成生物识别证件照...',

    outputLabel: '输出: ',
    initialMetaRes: '1800 × 1200 PX (6 张, 横向 4x6 排版页)',
    headHeightLabel: '头部高度: ',
    headHeightVal: '1.0" - 1.375" (50-69%)',
    toggleHeadGuide: '显示/隐藏头部引导线',
    btnDownloadSheet: '下载 6连拍冲印页 (JPG)',
    btnDownloadSingle: '下载 2X2 单张照片 (JPG)',
    btnDownloadPng: '无损 PNG',
    footerPrintNote: '✓ 可直接在标准 4×6（6寸）相纸上冲印，沿虚线裁剪即可！',
    footerExifNote: '包含 EXIF 300 DPI 元数据',
    authorityNote: '仅供尺寸参考，请务必向签发机构确认。',
    sheetPrintNote: '美国仅接受在相纸上自行打印或裁剪的2×2照片；英国要求专业冲印照片。',

    js: {
      metaResSheet: '{w} × {h} PX (4×6" 排版 6 张)',
      metaResSingle: '{w} × {h} PX (单张 2×2")',
      canvasSheetFooter: '官方 2×2" 护照照片 • 300 DPI 冲印标准 • 请沿虚线裁剪',
      canvasTitleSheet: '6连拍 4X6 冲印排版预览',
      canvasTitleSingle: '单张 2X2 护照照片预览',
      btnDownloadSheet: '下载 6连拍冲印页 (JPG)',
      btnDownloadSingle: '下载 2X2 单张照片 (JPG)',
    },
  },

  fr: {
    badgeBiometric: 'CERTIFIÉ BIOMÉTRIQUE',
    badgeCompliant: 'CONFORME OACI / DÉPT. D’ÉTAT US',
    heroTitleStart: 'STUDIO ',
    heroTitleAccent: 'PHOTO PASSEPORT',
    heroTitleEnd: ' 2X2',
    heroDesc:
      'Convertissez, recadrez et alignez tout portrait aux normes officielles 2×2 pouces (600 × 600 px @ 300 DPI). Exportez une photo unique ou une planche 4×6 de 6 photos prête pour le tirage.',
    statPhysicalLabel: 'TAILLE PHYSIQUE',
    statPhysicalVal: '2,0 × 2,0 PO (51 × 51 MM)',
    statPixelsLabel: 'PIXELS CIBLES',
    statPixelsVal: '600 × 600 PX',
    statSheetLabel: 'PLANCHE TIRAGE',
    statSheetVal: '6 SUR 4×6"',

    step1Title: '1. SÉLECTIONNER UN PORTRAIT',
    step1Formats: 'JPEG • PNG • WEBP',
    dropPrefix: 'DÉPOSEZ VOTRE PHOTO ICI OU ',
    dropBrowse: 'PARCOURIR',
    dropPrivacy: 'Aucun envoi serveur. Traitement biométrique 100% privé.',
    sampleLabel: 'OU TESTEZ AVEC UN PORTRAIT EXEMPLE :',
    samplePortraitTitle: 'Portrait Standard',
    samplePortraitDesc: 'Tête et yeux centrés',
    sampleWideTitle: 'Plan Large',
    sampleWideDesc: 'Recadrage biométrique',

    step2Title: '2. FORMAT DE SORTIE',
    modeSheetTitle: 'PLANCHE 6 SUR 4X6',
    modeSheetDesc: 'Imprimez 6 photos sur un tirage 4x6 (10×15 cm) à moindre coût !',
    modeSingleTitle: 'PHOTO UNIQUE 2X2',
    modeSingleDesc: 'Photo numérique 600×600 px pour les portails de passeport/visa.',
    zoomLabel: 'ZOOM / ÉCHELLE DE LA TÊTE',
    yOffsetLabel: 'POSITION VERTICALE (AXE Y)',

    step3Title: '3. NORME PASSEPORT & RÉSOLUTION',
    countryLabel: 'PAYS / NORME',
    countryUs: 'ÉTATS-UNIS : 2 × 2 po (51 × 51 mm) - Passeport, Visa, Green Card',
    countryIndia: 'INDE : 2 × 2 po (51 × 51 mm) - Passeport & Carte OCI',
    countryUk: 'ROYAUME-UNI / SCHENGEN : 35 × 45 mm (Voir guide comparatif)',
    countryCanada: 'CANADA : 50 × 70 mm (Voir guide comparatif)',
    resolutionLabel: 'RÉSOLUTION :',
    dpi300Label: '300 DPI (600×600 px)',
    dpi600Label: '600 DPI (1200×1200 px)',

    fullscreenTitle: 'Basculer en plein écran (Échap pour quitter)',
    fullscreenLabel: 'PLEIN ÉCRAN',
    canvasTitleSheet: 'APERÇU PLANCHE 4X6 (6 PHOTOS)',
    canvasTitleSingle: 'APERÇU PHOTO PASSEPORT 2X2',
    statusLabel: 'STATUT :',
    statusValue: 'CONFORME BIOMÉTRIE',
    guideCrown: 'SOMMET DU CRÂNE',
    guideEye: 'LIGNE DES YEUX',
    guideChin: 'LIGNE DU MENTON',
    loaderText: 'PRÉPARATION DU TIRAGE BIOMÉTRIQUE...',

    outputLabel: 'SORTIE : ',
    initialMetaRes: '1800 × 1200 PX (6 PHOTOS, PLANCHE 4x6 PAYSAGE)',
    headHeightLabel: 'HAUTEUR TÊTE : ',
    headHeightVal: '1.0" - 1.375" (50-69%)',
    toggleHeadGuide: 'AFFICHER/MASQUER LE GUIDE',
    btnDownloadSheet: 'TÉLÉCHARGER PLANCHE 6 PHOTOS (JPG)',
    btnDownloadSingle: 'TÉLÉCHARGER PHOTO 2X2 (JPG)',
    btnDownloadPng: 'PNG SANS PERTE',
    footerPrintNote: '✓ Imprimez sur papier photo standard 4×6 (10×15 cm) en borne ou labo !',
    footerExifNote: 'MÉTADONNÉES EXIF 300 DPI INCLUSES',
    authorityNote: 'Guide de taille uniquement. Confirmez toujours auprès de l\'autorité compétente.',
    sheetPrintNote: 'Les photos 2×2 imprimées ou découpées à la maison sont acceptées pour les demandes américaines uniquement sur papier photo de qualité ; le Royaume-Uni exige des photos imprimées professionnellement.',

    js: {
      metaResSheet: '{w} × {h} PX (6 PHOTOS SUR 4×6")',
      metaResSingle: '{w} × {h} PX (PHOTO UNIQUE 2×2")',
      canvasSheetFooter: 'PHOTOS PASSEPORT 2×2" • LABO 300 DPI • DÉCOUPER SUR LES POINTILLÉS',
      canvasTitleSheet: 'APERÇU PLANCHE 4X6 (6 PHOTOS)',
      canvasTitleSingle: 'APERÇU PHOTO PASSEPORT 2X2',
      btnDownloadSheet: 'TÉLÉCHARGER PLANCHE 6 PHOTOS (JPG)',
      btnDownloadSingle: 'TÉLÉCHARGER PHOTO 2X2 (JPG)',
    },
  },

  de: {
    badgeBiometric: 'BIOMETRISCH ZERTIFIZIERT',
    badgeCompliant: 'ICAO / US STATE DEPT KONFORM',
    heroTitleStart: '2X2 ',
    heroTitleAccent: 'PASSBILD',
    heroTitleEnd: ' STUDIO',
    heroDesc:
      'Konvertieren, beschneiden und richten Sie jedes Porträt auf offizielle 2×2-Zoll-Passbildmaße (600 × 600 px @ 300 DPI) aus. Als Einzelbild oder 6er-Bogen auf 4×6-Zoll-Papier exportieren.',
    statPhysicalLabel: 'PHYSISCHE GRÖSSE',
    statPhysicalVal: '2,0 × 2,0 IN (51 × 51 MM)',
    statPixelsLabel: 'ZIEL-PIXEL',
    statPixelsVal: '600 × 600 PX',
    statSheetLabel: 'DRUCKBOGEN',
    statSheetVal: '6-FACH AUF 4×6"',

    step1Title: '1. PASSFOTO-PORTRÄT WÄHLEN',
    step1Formats: 'JPEG • PNG • WEBP',
    dropPrefix: 'PORTRÄTFOTO HIER ABLEGEN ODER ',
    dropBrowse: 'DATEI WÄHLEN',
    dropPrivacy: 'Kein Server-Upload. 100% private biometrische Verarbeitung.',
    sampleLabel: 'ODER MIT BEISPIELPORTRÄTS TESTEN:',
    samplePortraitTitle: 'Standard-Porträt',
    samplePortraitDesc: 'Kopf & Augen zentriert',
    sampleWideTitle: 'Weitwinkel-Aufnahme',
    sampleWideDesc: 'Auf Biometrie-Kopf zuschneiden',

    step2Title: '2. AUSGABEFORMAT',
    modeSheetTitle: '6-FACH AUF 4X6 BOGEN',
    modeSheetDesc: '6 Passbilder günstig auf einem 4x6-Abzug (10×15 cm) drucken!',
    modeSingleTitle: 'EINZELNES 2X2 FOTO',
    modeSingleDesc: '600×600 px Digitalfoto für Online-Pass- und Visaportale.',
    zoomLabel: 'KOPF-ZOOM / SKALIERUNG',
    yOffsetLabel: 'VERTIKALE POSITION (Y-VERSATZ)',

    step3Title: '3. PASSBILD-NORM & AUFLÖSUNG',
    countryLabel: 'LAND / STANDARD',
    countryUs: 'USA: 2 × 2 in (51 × 51 mm) - Reisepass, Visum, Green Card',
    countryIndia: 'INDIEN: 2 × 2 in (51 × 51 mm) - Reisepass & OCI-Karte',
    countryUk: 'UK / SCHENGEN: 35 × 45 mm (Im Vergleichs-Guide verfügbar)',
    countryCanada: 'KANADA: 50 × 70 mm (Im Vergleichs-Guide verfügbar)',
    resolutionLabel: 'AUFLÖSUNG:',
    dpi300Label: '300 DPI (600×600 px)',
    dpi600Label: '600 DPI (1200×1200 px)',

    fullscreenTitle: 'Vollbild umschalten (Esc zum Beenden)',
    fullscreenLabel: 'VOLLBILD',
    canvasTitleSheet: '6ER PASSBILD 4X6 DRUCKBOGEN VORSCHAU',
    canvasTitleSingle: 'EINZELNES 2X2 PASSBILD VORSCHAU',
    statusLabel: 'STATUS:',
    statusValue: 'BIOMETRISCH KONFORM',
    guideCrown: 'SCHEITEL (HAAROBERKANTE)',
    guideEye: 'AUGENHÖHEN-LINIE',
    guideChin: 'KINNLINIE',
    loaderText: 'BIOMETRISCHER DRUCK WIRD VORBEREITET...',

    outputLabel: 'AUSGABE: ',
    initialMetaRes: '1800 × 1200 PX (6 FOTOS, QUERFORMAT 4x6 BOGEN)',
    headHeightLabel: 'KOPFHÖHE: ',
    headHeightVal: '1.0" - 1.375" (50-69%)',
    toggleHeadGuide: 'KOPF-HILFSLINIEN AN/AUS',
    btnDownloadSheet: '6ER DRUCKBOGEN HERUNTERLADEN (JPG)',
    btnDownloadSingle: '2X2 FOTO HERUNTERLADEN (JPG)',
    btnDownloadPng: 'VERLUSTFREIES PNG',
    footerPrintNote: '✓ Auf Standard 4×6 Fotopapier (10×15 cm) in jedem Fotolabor drucken!',
    footerExifNote: 'EXIF 300 DPI METADATEN ENTHALTEN',
    authorityNote: 'Nur Größenratgeber. Bestätigen Sie stets bei der ausstellenden Behörde.',
    sheetPrintNote: 'Selbst ausgedruckte oder zugeschnittene 2×2-Fotos werden für US-Anträge nur auf Fotopapier akzeptiert; das Vereinigte Königreich erfordert professionell gedruckte Fotos.',

    js: {
      metaResSheet: '{w} × {h} PX (6 FOTOS AUF 4×6")',
      metaResSingle: '{w} × {h} PX (EINZELN 2×2")',
      canvasSheetFooter: 'OFFIZIELLE 2×2" PASSBILDER • 300 DPI LABOR-NORM • AN GESTRICHELTER LINIE SCHNEIDEN',
      canvasTitleSheet: '6ER PASSBILD 4X6 DRUCKBOGEN VORSCHAU',
      canvasTitleSingle: 'EINZELNES 2X2 PASSBILD VORSCHAU',
      btnDownloadSheet: '6ER DRUCKBOGEN HERUNTERLADEN (JPG)',
      btnDownloadSingle: '2X2 FOTO HERUNTERLADEN (JPG)',
    },
  },

  pt: {
    badgeBiometric: 'CERTIFICADO BIOMÉTRICO',
    badgeCompliant: 'PADRÃO OACI / DEPTO. DE ESTADO EUA',
    heroTitleStart: 'ESTÚDIO DE ',
    heroTitleAccent: 'FOTO PASSAPORTE',
    heroTitleEnd: ' 2X2',
    heroDesc:
      'Converta, recorte e alinhe qualquer retrato para o padrão oficial de passaporte 2×2 polegadas (600 × 600 px @ 300 DPI). Exporte uma foto única ou uma folha 4×6 com 6 cópias para revelar.',
    statPhysicalLabel: 'TAMANHO FÍSICO',
    statPhysicalVal: '2,0 × 2,0 POL (51 × 51 MM)',
    statPixelsLabel: 'PIXELS ALVO',
    statPixelsVal: '600 × 600 PX',
    statSheetLabel: 'FOLHA DE IMPRESSÃO',
    statSheetVal: '6 EM 4×6"',

    step1Title: '1. SELECIONAR RETRATO DO PASSAPORTE',
    step1Formats: 'JPEG • PNG • WEBP',
    dropPrefix: 'SOLTE A FOTO AQUI OU ',
    dropBrowse: 'PROCURAR ARQUIVO',
    dropPrivacy: 'Nunca enviado a nenhum servidor. Processamento biométrico 100% privado.',
    sampleLabel: 'OU TESTE COM RETRATOS DE EXEMPLO:',
    samplePortraitTitle: 'Retrato Padrão',
    samplePortraitDesc: 'Cabeça e olhos centralizados',
    sampleWideTitle: 'Plano Aberto',
    sampleWideDesc: 'Recortar para cabeça biométrica',

    step2Title: '2. FORMATO DE SAÍDA',
    modeSheetTitle: 'FOLHA 4X6 COM 6 FOTOS',
    modeSheetDesc: 'Imprima 6 fotos em papel 4x6 (10×15 cm) pagando muito pouco!',
    modeSingleTitle: 'FOTO ÚNICA 2X2',
    modeSingleDesc: 'Foto digital 600×600 px para portais online de passaporte/visto.',
    zoomLabel: 'ZOOM / ESCALA DA CABEÇA',
    yOffsetLabel: 'POSIÇÃO VERTICAL (EIXO Y)',

    step3Title: '3. PADRÃO DE PASSAPORTE E RESOLUÇÃO',
    countryLabel: 'PAÍS / PADRÃO',
    countryUs: 'ESTADOS UNIDOS: 2 × 2 pol (51 × 51 mm) - Passaporte, Visto, Green Card',
    countryIndia: 'ÍNDIA: 2 × 2 pol (51 × 51 mm) - Passaporte e Cartão OCI',
    countryUk: 'REINO UNIDO / SCHENGEN: 35 × 45 mm (Disponível no guia comparativo)',
    countryCanada: 'CANADÁ: 50 × 70 mm (Disponível no guia comparativo)',
    resolutionLabel: 'RESOLUÇÃO:',
    dpi300Label: '300 DPI (600×600 px)',
    dpi600Label: '600 DPI (1200×1200 px)',

    fullscreenTitle: 'Alternar tela cheia (Esc para sair)',
    fullscreenLabel: 'TELA CHEIA',
    canvasTitleSheet: 'PRÉVIA FOLHA 4X6 COM 6 FOTOS',
    canvasTitleSingle: 'PRÉVIA FOTO PASSAPORTE 2X2',
    statusLabel: 'STATUS:',
    statusValue: 'CONFORME BIOMETRIA',
    guideCrown: 'TOPO DA CABEÇA',
    guideEye: 'LINHA DOS OLHOS',
    guideChin: 'LINHA DO QUEIXO',
    loaderText: 'PREPARANDO IMPRESSÃO BIOMÉTRICA...',

    outputLabel: 'SAÍDA: ',
    initialMetaRes: '1800 × 1200 PX (6 FOTOS, FOLHA 4x6 PAISAGEM)',
    headHeightLabel: 'ALTURA DA CABEÇA: ',
    headHeightVal: '1.0" - 1.375" (50-69%)',
    toggleHeadGuide: 'ALTERNAR GUIA DA CABEÇA',
    btnDownloadSheet: 'BAIXAR FOLHA 6 FOTOS (JPG)',
    btnDownloadSingle: 'BAIXAR FOTO 2X2 (JPG)',
    btnDownloadPng: 'PNG SEM PERDAS',
    footerPrintNote: '✓ Imprima em papel fotográfico padrão 4×6 (10×15 cm) em qualquer laboratório!',
    footerExifNote: 'METADADOS EXIF 300 DPI INCLUÍDOS',
    authorityNote: 'Apenas guia de tamanho. Confirme sempre com a autoridade emissora.',
    sheetPrintNote: 'Fotos 2×2 caseiras ou recortadas são aceitas para solicitações dos EUA apenas em papel fotográfico de qualidade; o Reino Unido exige fotos impressas profissionalmente.',

    js: {
      metaResSheet: '{w} × {h} PX (6 FOTOS EM 4×6")',
      metaResSingle: '{w} × {h} PX (ÚNICA 2×2")',
      canvasSheetFooter: 'FOTOS OFICIAIS 2×2" • PADRÃO LAB 300 DPI • CORTE NA LINHA PONTILHADA',
      canvasTitleSheet: 'PRÉVIA FOLHA 4X6 COM 6 FOTOS',
      canvasTitleSingle: 'PRÉVIA FOTO PASSAPORTE 2X2',
      btnDownloadSheet: 'BAIXAR FOLHA 6 FOTOS (JPG)',
      btnDownloadSingle: 'BAIXAR FOTO 2X2 (JPG)',
    },
  },

  ko: {
    badgeBiometric: '생체 인식 규격 인증',
    badgeCompliant: 'ICAO / 미국 국무부 규격 준수',
    heroTitleStart: '2X2 ',
    heroTitleAccent: '여권 사진',
    heroTitleEnd: ' 스튜디오',
    heroDesc:
      '모든 인물 사진을 공식 2×2인치(600 × 600 px @ 300 DPI) 여권 사진 규격에 맞게 변환, 자르기 및 정렬합니다. 단일 파일 또는 4×6 인화지 6컷 시트로 저장해 저렴하게 인화하세요.',
    statPhysicalLabel: '실제 크기',
    statPhysicalVal: '2.0 × 2.0 IN (51 × 51 MM)',
    statPixelsLabel: '목표 픽셀',
    statPixelsVal: '600 × 600 PX',
    statSheetLabel: '인화 시트',
    statSheetVal: '4×6" 에 6컷 배치',

    step1Title: '1. 여권용 인물 사진 선택',
    step1Formats: 'JPEG • PNG • WEBP',
    dropPrefix: '여기에 인물 사진을 드롭하거나 ',
    dropBrowse: '파일 찾아보기',
    dropPrivacy: '서버에 업로드되지 않습니다. 100% 로컬 비공개 생체 규격 처리.',
    sampleLabel: '또는 샘플 사진으로 테스트:',
    samplePortraitTitle: '표준 인물 사진',
    samplePortraitDesc: '머리 및 눈 중앙 정렬',
    sampleWideTitle: '와이드 샷',
    sampleWideDesc: '생체 규격 얼굴 크롭',

    step2Title: '2. 출력 형식',
    modeSheetTitle: '4X6 시트 6컷 배치',
    modeSheetDesc: '4x6 인화지 1장에 6장을 배치하여 저렴하게 인화하세요!',
    modeSingleTitle: '단일 2X2 사진',
    modeSingleDesc: '온라인 여권/비자 신청 포털용 600×600 px 디지털 사진.',
    zoomLabel: '얼굴 확대 / 비율',
    yOffsetLabel: '수직 위치 (Y-오프셋)',

    step3Title: '3. 여권 규격 및 해상도',
    countryLabel: '국가 / 규격',
    countryUs: '미국: 2 × 2 in (51 × 51 mm) - 여권, 비자, 영주권',
    countryIndia: '인도: 2 × 2 in (51 × 51 mm) - 여권 및 OCI 카드',
    countryUk: '영국 / 솅겐: 35 × 45 mm (비교 가이드에서 확인 가능)',
    countryCanada: '캐나다: 50 × 70 mm (비교 가이드에서 확인 가능)',
    resolutionLabel: '해상도:',
    dpi300Label: '300 DPI (600×600 px)',
    dpi600Label: '600 DPI (1200×1200 px)',

    fullscreenTitle: '전체 화면 전환 (Esc로 종료)',
    fullscreenLabel: '전체 화면',
    canvasTitleSheet: '6컷 여권 4X6 인화 시트 미리보기',
    canvasTitleSingle: '단일 2X2 여권 사진 미리보기',
    statusLabel: '상태:',
    statusValue: '생체 규격 적합',
    guideCrown: '정수리 (머리 윗선)',
    guideEye: '눈높이 기준선',
    guideChin: '턱선',
    loaderText: '생체 규격 인화 파일 준비 중...',

    outputLabel: '출력: ',
    initialMetaRes: '1800 × 1200 PX (6컷, 가로형 4x6 시트)',
    headHeightLabel: '머리 높이: ',
    headHeightVal: '1.0" - 1.375" (50-69%)',
    toggleHeadGuide: '머리 가이드 전환',
    btnDownloadSheet: '6컷 인화 시트 다운로드 (JPG)',
    btnDownloadSingle: '2X2 사진 다운로드 (JPG)',
    btnDownloadPng: '무손실 PNG',
    footerPrintNote: '✓ 표준 4×6 인화지에 바로 출력하고 점선을 따라 자르세요!',
    footerExifNote: 'EXIF 300 DPI 메타데이터 포함',
    authorityNote: '사이즈 가이드일 뿐입니다. 발급 기관에 반드시 확인하세요.',
    sheetPrintNote: '미국 신청 시 사진 용지에 인쇄하거나 자른 2×2 사진만 허용되며, 영국은 전문 인화 사진이 필요합니다.',

    js: {
      metaResSheet: '{w} × {h} PX (4×6" 에 6컷)',
      metaResSingle: '{w} × {h} PX (단일 2×2")',
      canvasSheetFooter: '공식 2×2" 여권 사진 • 300 DPI 랩 규격 • 점선을 따라 자르세요',
      canvasTitleSheet: '6컷 여권 4X6 인화 시트 미리보기',
      canvasTitleSingle: '단일 2X2 여권 사진 미리보기',
      btnDownloadSheet: '6컷 인화 시트 다운로드 (JPG)',
      btnDownloadSingle: '2X2 사진 다운로드 (JPG)',
    },
  },

  it: {
    badgeBiometric: 'CERTIFICATO BIOMETRICO',
    badgeCompliant: 'CONFORME ICAO / DIP. DI STATO USA',
    heroTitleStart: 'STUDIO ',
    heroTitleAccent: 'FOTO PASSAPORTO',
    heroTitleEnd: ' 2X2',
    heroDesc:
      'Converti, ritaglia e allinea qualsiasi ritratto alle specifiche ufficiali 2×2 pollici (600 × 600 px @ 300 DPI). Esporta una foto singola o un foglio 4×6 con 6 fototessere pronto per la stampa.',
    statPhysicalLabel: 'DIMENSIONE FISICA',
    statPhysicalVal: '2,0 × 2,0 IN (51 × 51 MM)',
    statPixelsLabel: 'PIXEL TARGET',
    statPixelsVal: '600 × 600 PX',
    statSheetLabel: 'FOGLIO STAMPA',
    statSheetVal: '6 SU 4×6"',

    step1Title: '1. SELEZIONA RITRATTO PASSAPORTO',
    step1Formats: 'JPEG • PNG • WEBP',
    dropPrefix: 'TRASCINA LA FOTO QUI O ',
    dropBrowse: 'SFOGLIA FILE',
    dropPrivacy: 'Mai caricata su nessun server. Elaborazione biometrica 100% privata.',
    sampleLabel: 'OPPURE PROVA CON RITRATTI DI ESEMPIO:',
    samplePortraitTitle: 'Ritratto Standard',
    samplePortraitDesc: 'Testa e occhi centrati',
    sampleWideTitle: 'Inquadratura Ampia',
    sampleWideDesc: 'Ritaglio biometrico testa',

    step2Title: '2. FORMATO DI OUTPUT',
    modeSheetTitle: 'FOGLIO 4X6 DA 6 FOTO',
    modeSheetDesc: 'Stampa 6 foto su una stampa 4x6 (10×15 cm) a costo minimo!',
    modeSingleTitle: 'FOTO SINGOLA 2X2',
    modeSingleDesc: 'Foto digitale 600×600 px per portali online passaporto/visto.',
    zoomLabel: 'ZOOM / SCALA TESTA',
    yOffsetLabel: 'POSIZIONE VERTICALE (ASSE Y)',

    step3Title: '3. STANDARD PASSAPORTO & RISOLUZIONE',
    countryLabel: 'PAESE / STANDARD',
    countryUs: 'STATI UNITI: 2 × 2 in (51 × 51 mm) - Passaporto, Visto, Green Card',
    countryIndia: 'INDIA: 2 × 2 in (51 × 51 mm) - Passaporto & Tessera OCI',
    countryUk: 'REGNO UNITO / SCHENGEN: 35 × 45 mm (Vedi guida comparativa)',
    countryCanada: 'CANADA: 50 × 70 mm (Vedi guida comparativa)',
    resolutionLabel: 'RISOLUZIONE:',
    dpi300Label: '300 DPI (600×600 px)',
    dpi600Label: '600 DPI (1200×1200 px)',

    fullscreenTitle: 'Attiva/disattiva schermo intero (Esc per uscire)',
    fullscreenLabel: 'SCHERMO INTERO',
    canvasTitleSheet: 'ANTEPRIMA FOGLIO 4X6 (6 FOTO)',
    canvasTitleSingle: 'ANTEPRIMA FOTO PASSAPORTO 2X2',
    statusLabel: 'STATO:',
    statusValue: 'CONFORME BIOMETRIA',
    guideCrown: 'SOMMITÀ DEL CAPO',
    guideEye: 'LINEA DEGLI OCCHI',
    guideChin: 'LINEA DEL MENTO',
    loaderText: 'PREPARAZIONE STAMPA BIOMETRICA...',

    outputLabel: 'OUTPUT: ',
    initialMetaRes: '1800 × 1200 PX (6 FOTO, FOGLIO 4x6 ORIZZONTALE)',
    headHeightLabel: 'ALTEZZA TESTA: ',
    headHeightVal: '1.0" - 1.375" (50-69%)',
    toggleHeadGuide: 'MOSTRA/NASCONDI GUIDA',
    btnDownloadSheet: 'SCARICA FOGLIO 6 FOTO (JPG)',
    btnDownloadSingle: 'SCARICA FOTO 2X2 (JPG)',
    btnDownloadPng: 'PNG SENZA PERDITA',
    footerPrintNote: '✓ Stampa su carta fotografica standard 4×6 (10×15 cm) in qualsiasi laboratorio!',
    footerExifNote: 'METADATI EXIF 300 DPI INCLUSI',
    authorityNote: 'Solo guida alle dimensioni. Conferma sempre con l\'autorità emissore.',
    sheetPrintNote: 'Le foto 2×2 stampate o ritagliate in casa sono accettate per le domande USA solo su carta fotografica; il Regno Unito richiede foto stampate professionalmente.',

    js: {
      metaResSheet: '{w} × {h} PX (6 FOTO SU 4×6")',
      metaResSingle: '{w} × {h} PX (SINGOLA 2×2")',
      canvasSheetFooter: 'FOTO PASSAPORTO UFFICIALI 2×2" • LAB 300 DPI • TAGLIA LUNGO IL TRATTEGGIO',
      canvasTitleSheet: 'ANTEPRIMA FOGLIO 4X6 (6 FOTO)',
      canvasTitleSingle: 'ANTEPRIMA FOTO PASSAPORTO 2X2',
      btnDownloadSheet: 'SCARICA FOGLIO 6 FOTO (JPG)',
      btnDownloadSingle: 'SCARICA FOTO 2X2 (JPG)',
    },
  },
};
