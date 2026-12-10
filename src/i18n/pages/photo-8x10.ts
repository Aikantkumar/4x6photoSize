import type { Lang } from '../ui';

export interface Photo8x10Copy {
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    twitterTitle: string;
    twitterDescription: string;
  };
  resolutionSpecs: { ppi: string; px: string; quality: string }[];
  printComparison: { size: string; px: string; ratio: string; area: string; comp: string }[];
  specEyebrow: string;
  specHeading: string;
  specIntroHtml: string;
  matrix: {
    inchesLabel: string;
    inchesVal: string;
    mmLabel: string;
    mmVal: string;
    cmLabel: string;
    cmVal: string;
    ratioLabel: string;
    ratioVal: string;
    areaLabel: string;
    areaVal: string;
  };
  cropTrapHeading: string;
  cropTrapP1Html: string;
  cropTrapP2Html: string;
  resEyebrow: string;
  resHeading: string;
  scaleHeading: string;
  comparePrompt: string;
  compareCta: string;
  guideBadge: string;
  guideHeadingPrefix: string;
  guideHeadingHighlight: string;
  guideP1: string;
  guideP2: string;
  whatIsHeading: string;
  whatIsP1Html: string;
  whatIsP2: string;
  whatIsTable: { label: string; value: string; colorClass: string }[];
  pixelsHeading: string;
  pixelsIntroHtml: string;
  pixelsList: { label: string; value: string; colorClass: string }[];
  pixelsOutroHtml: string;
  howToHeading: string;
  howToSub: string;
  howToSteps: { title: string; desc: string }[];
  cmMmHeading: string;
  cmMmIntroHtml: string;
  cmMmRows: { label: string; value: string }[];
  cropWhyHeading: string;
  cropWhyP1Html: string;
  cropWhyP2Html: string;
  vsHeading: string;
  vsHeaders: { printSize: string; inches: string; cm: string; pixels300: string; bestFor: string };
  vsRows: { name: string; inches: string; cm: string; pixels: string; bestFor: string; highlight?: boolean }[];
  faqHeading: string;
  faqs: { q: string; a: string }[];
  labsHeading: string;
  labsIntroHtml: string;
  labsList: { name: string; desc: string }[];
  labsOutro: string;
  calcHeading: string;
  calcIntro: string;
  calcWidth: string;
  calcHeight: string;
  calcExamplesHtml: string[];
  calcOutroHtml: string;
  bestHeading: string;
  bestItems: { title: string; desc: string }[];
  ctaEyebrow: string;
  ctaHeadingPrefix: string;
  ctaHeadingHighlight: string;
  ctaButton: string;
}

export const dict: Record<Lang, Photo8x10Copy> = {
  en: {
    seo: {
      title: '8x10 Photo Size Converter — 2400x3000 px @ 300 DPI (8x10 inch photo size in pixels) | 4x6photosize',
      description:
        'Free 8x10 photo size converter and resizer. Get exact 8x10 inch photo size in cm (20.32 × 25.40 cm), mm (203.2 × 254.0 mm), and pixels (2400 × 3000 px @ 300 DPI). Online 8x10 photo size converter — private, in-browser, no server upload. Formatted for frames, wall art, diplomas, portraits.',
      ogTitle: '8x10 Photo Size Converter — 2400x3000 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Free online 8x10 photo size converter. 8x10 inch photo size in cm, mm, and pixels. Resize to exact 8x10 print dimensions (2400 × 3000 px @ 300 DPI). 100% private in-browser — no server upload.',
      twitterTitle: '8x10 Photo Size Converter — 2400x3000 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Free online 8x10 photo size converter. 8x10 inch photo size in cm, mm, and pixels. Resize to exact 8x10 print dimensions (2400 × 3000 px @ 300 DPI). 100% private in-browser.',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (Commercial Lab Quality)', px: '2400 × 3000 px', quality: 'Standard high-res for frames, Walgreens, CVS, Shutterfly' },
      { ppi: '300 DPI + 0.125" Bleed', px: '2475 × 3075 px', quality: 'Full-bleed lab cut without white borders (8.25 × 10.25")' },
      { ppi: '600 DPI (Fine Art Giclée)', px: '4800 × 6000 px', quality: 'Ultra high-definition gallery and museum archival prints' },
      { ppi: '200 DPI (Good Draft)', px: '1600 × 2000 px', quality: 'Acceptable sharpness for home large-format inkjets' },
      { ppi: '150 DPI (Minimum Threshold)', px: '1200 × 1500 px', quality: 'Minimum acceptable viewing resolution for wall hanging' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0.67)', area: '24.0 sq in', comp: '8x10 is 3.33× larger in area than 4x6' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0.71)', area: '35.0 sq in', comp: '8x10 is 2.28× larger in area than 5x7' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0.80)', area: '80.0 sq in', comp: 'Current selection (Gallery Wall Art standard)' },
    ],
    specEyebrow: 'DIMENSIONAL SPECIFICATIONS',
    specHeading: 'WHAT IS 8X10 PHOTO SIZE IN PIXELS?',
    specIntroHtml:
      'A standard 8x10 photographic print measures <strong>8.0 &times; 10.0 inches</strong> (or <strong>203.2 &times; 254.0 mm</strong> / <strong>20.32 &times; 25.4 cm</strong>). At standard commercial print resolution (<strong>300 DPI</strong>), a horizontal 10x8 photo requires <strong>3000 &times; 2400 pixels</strong>, and a vertical 8x10 portrait requires <strong>2400 &times; 3000 pixels</strong>.',
    matrix: {
      inchesLabel: 'INCHES:',
      inchesVal: '8.00 × 10.00 in',
      mmLabel: 'MILLIMETERS:',
      mmVal: '203.2 × 254.0 mm',
      cmLabel: 'CENTIMETERS:',
      cmVal: '20.32 × 25.40 cm',
      ratioLabel: 'ASPECT RATIO:',
      ratioVal: '4:5 (1 : 1.25)',
      areaLabel: 'SURFACE AREA:',
      areaVal: '80.00 sq inches (516.1 cm²)',
    },
    cropTrapHeading: 'THE 8X10 CROP TRAP: WHY CAMERA PHOTOS GET CHOPPED',
    cropTrapP1Html:
      'Standard digital cameras shoot in a <strong>3:2 aspect ratio</strong> (1.50:1). But 8x10 has a much squarer <strong>4:5 aspect ratio</strong> (1:1.25; 5:4 when landscape). When fitting a 3:2 camera shot into an 8x10 frame, <strong>16.7% of the image width must be cropped away</strong>!',
    cropTrapP2Html:
      'If you let an automated photo kiosk at Walgreens, CVS, or Walmart crop your photo, heads, arms, or scenery will often be amputated. Using our <strong>8x10 Studio</strong>, you can visually drag the crop box to preserve what matters, or select <em>"Fit & Border"</em> to mat the full photo inside an 8x10 frame with a clean border.',
    resEyebrow: 'RESOLUTION BENCHMARKS',
    resHeading: '8X10 RESOLUTIONS AT VARIOUS DPIS',
    scaleHeading: 'SCALE COMPARISON: 4X6 vs 5X7 vs 8X10',
    comparePrompt: 'Want to see dimensions and area difference side by side?',
    compareCta: 'COMPARE SIZES →',
    guideBadge: '8X10 PHOTO SIZE RESOURCE',
    guideHeadingPrefix: 'EVERYTHING YOU NEED TO KNOW ABOUT ',
    guideHeadingHighlight: '8X10 PHOTO SIZE',
    guideP1:
      'The 8x10 photo size is the standard for gallery wall art, formal portraits, diplomas, and framed prints. Whether you are searching for 8x10 photo size in cm, 8x10 photo size in mm, or the exact 8x10 inch photo size in pixels, this complete reference guide walks you through every dimension, conversion, and printing specification you need — plus how to use our free 8x10 photo size converter online to resize your images in seconds.',
    guideP2:
      'Larger than 4x6 snapshots and 5x7 desk frames, the 8x10 photo commands attention on a wall or desk. Because of its larger surface area, resolution and cropping matter even more for 8x10 prints — an under-resolved image looks soft the moment it is framed at this size. Retail labs and online print services have standardized around the 8x10 photo size for wall art and portrait prints, which means a properly prepared 8x10 file produces consistent, predictable results at Walgreens, CVS, Shutterfly, and local frame shops. Understanding the exact dimensions — in inches, centimeters, millimeters, and pixels — is the first step to making sure your 8x10 prints come out sharp, correctly cropped, and ready to hang.',
    whatIsHeading: 'WHAT IS 8X10 PHOTO SIZE?',
    whatIsP1Html:
      'A standard <strong>8x10 photo</strong> measures exactly <strong>8.0 × 10.0 inches</strong>. In metric terms, that is <strong>20.32 × 25.40 cm</strong> (<strong>8x10 photo size in cm</strong>) or <strong>203.2 × 254.0 mm</strong> (<strong>8x10 photo size in mm</strong>). The aspect ratio is <strong>4:5 (1:1.25)</strong> (or 5:4 in landscape), meaning the height is 1.25 times the width.',
    whatIsP2:
      'This is the classic size for 8x10 photo prints used in gallery frames, diploma frames, wall art, and formal portraits. Because the 8x10 photo size is a standard offering at nearly every photo lab and frame shop, it remains one of the most requested large portrait print formats for home and office decor.',
    whatIsTable: [
      { label: 'Imperial (inches)', value: '8.00 × 10.00 in', colorClass: 'text-[#FFC000]' },
      { label: 'Metric (centimeters)', value: '20.32 × 25.40 cm', colorClass: 'text-[#29ABE2]' },
      { label: 'Metric (millimeters)', value: '203.2 × 254.0 mm', colorClass: 'text-[#29ABE2]' },
      { label: 'Pixels @ 300 DPI', value: '2400 × 3000 px', colorClass: 'text-white' },
      { label: 'Aspect Ratio', value: '4:5 (1 : 1.25)', colorClass: 'text-white' },
    ],
    pixelsHeading: '8X10 INCH PHOTO SIZE IN PIXELS',
    pixelsIntroHtml:
      'Digital photo dimensions depend on print resolution (DPI/PPI). The most common question — <strong>8x10 inch photo size in pixels</strong> — has a standard answer at lab-quality 300 DPI:',
    pixelsList: [
      { label: '300 DPI (Standard Print Quality)', value: '2400 × 3000 px', colorClass: 'text-[#FFC000]' },
      { label: '300 DPI + 0.125″ Bleed (Borderless Lab)', value: '2475 × 3075 px', colorClass: 'text-[#29ABE2]' },
      { label: '600 DPI (Fine-Art / Giclée)', value: '4800 × 6000 px', colorClass: 'text-white' },
      { label: '200 DPI (Home Inkjet Draft)', value: '1600 × 2000 px', colorClass: 'text-[#7D7D7D]' },
      { label: '150 DPI (Minimum Threshold)', value: '1200 × 1500 px', colorClass: 'text-[#7D7D7D]' },
    ],
    pixelsOutroHtml:
      'If you upload a photo with too few pixels, the kiosk will upscale it and the 8x10 print will look soft or pixelated. Our <strong>8x10 photo size converter</strong> helps you resize and crop to the exact pixel target before you print, so your 8x10 photo comes out sharp every time.',
    howToHeading: 'HOW TO USE THE 8X10 PHOTO SIZE CONVERTER ONLINE',
    howToSub: 'Free • In-browser • No upload • No account required',
    howToSteps: [
      { title: 'Open the 8x10 photo size online tool.', desc: 'Our converter runs entirely in your browser — your images never leave your device.' },
      { title: 'Upload your photo', desc: '(JPEG, PNG, or WEBP) or drag and drop an image into the drop zone.' },
      { title: 'Choose your fit mode.', desc: 'Select "Crop to Fill" for a borderless 8x10 print, or "Fit & Border" to keep the whole photo with a white matte.' },
      { title: 'Set resolution.', desc: 'Use 300 DPI for lab-quality prints (2400 × 3000 px), or 600 DPI for fine-art output (4800 × 6000 px).' },
      { title: 'Adjust the crop.', desc: 'Slide the crop position so faces and important details stay inside the frame — critical for 8x10 because standard camera photos (3:2) must lose width to fit the squarer 4:5 ratio.' },
      { title: 'Download.', desc: 'Export as high-quality JPG (100% max) or lossless PNG, ready for frames, wall art, diplomas, and portrait prints.' },
    ],
    cmMmHeading: '8X10 PHOTO SIZE IN CM AND MM',
    cmMmIntroHtml:
      'Many international users need the <strong>8x10 photo size in cm</strong> or <strong>8x10 photo size in mm</strong> to match metric paper and frame standards. One inch equals exactly 25.4 mm, so:',
    cmMmRows: [
      { label: '8x10 photo size in cm', value: '20.32 × 25.40 cm' },
      { label: '8x10 photo size in mm', value: '203.2 × 254.0 mm' },
      { label: '8x10 photo size in inches', value: '8.00 × 10.00 in' },
    ],
    cropWhyHeading: 'WHY CAMERA PHOTOS GET CROPPED ON 8X10',
    cropWhyP1Html:
      'Standard digital cameras shoot in a <strong>3:2 aspect ratio</strong>, but 8x10 photo paper uses a <strong>4:5 ratio</strong> (5:4 in landscape). When fitting a 3:2 camera shot into an 8x10 frame, about 16.7% of the image width must be cropped away — often chopping off scenery, arms, or the edges of group portraits.',
    cropWhyP2Html:
      'Using a dedicated <strong>8x10 photo size converter</strong> lets you control the crop yourself instead of letting an automated kiosk decide what gets removed. You can also choose "Fit & Border" to preserve every pixel with a clean white or black matte border inside an 8x10 frame.',
    vsHeading: '8X10 PHOTO SIZE VS OTHER POPULAR PRINTS',
    vsHeaders: { printSize: 'PRINT SIZE', inches: 'INCHES', cm: 'CM', pixels300: 'PIXELS @ 300 DPI', bestFor: 'BEST FOR' },
    vsRows: [
      { name: '4x6 Photo', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'Snapshots, albums, postcards' },
      { name: '5x7 Photo', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: 'Desk frames, greeting cards' },
      { name: '8x10 Photo', inches: '8 × 10 in', cm: '20.32 × 25.40 cm', pixels: '2400 × 3000 px', bestFor: 'Wall art, diplomas, formal portraits', highlight: true },
    ],
    faqHeading: 'FREQUENTLY ASKED QUESTIONS ABOUT 8X10 PHOTO SIZE',
    faqs: [
      {
        q: 'Q: What is 8x10 photo size in pixels?',
        a: 'A: At the standard 300 DPI print resolution, 8x10 photo size in pixels is 2400 × 3000 px. With a 0.125″ bleed for borderless lab printing, it is 2475 × 3075 px.',
      },
      {
        q: 'Q: What is 8x10 photo size in cm?',
        a: 'A: 8x10 photo size in cm is 20.32 × 25.40 cm. In millimeters, that is 203.2 × 254.0 mm.',
      },
      {
        q: 'Q: Is there a free 8x10 photo size converter online?',
        a: 'A: Yes. 4x6photosize offers a free 8x10 photo size online converter that runs 100% in-browser. No images are uploaded to a server, so your photos stay private.',
      },
      {
        q: 'Q: What is the aspect ratio of an 8x10 photo?',
        a: 'A: An 8x10 photo has a 4:5 aspect ratio (1 : 1.25), or 5:4 in landscape. Standard camera photos are usually 3:2, which is why they get cropped when printed at 8x10 unless you resize them first.',
      },
      {
        q: 'Q: What DPI should I use for 8x10 prints?',
        a: 'A: Use 300 DPI for standard retail kiosk prints (2400 × 3000 px). Use 600 DPI (4800 × 6000 px) for fine-art or professional gallery output.',
      },
    ],
    labsHeading: 'PRINT LABS & FRAME COMPATIBILITY FOR 8X10',
    labsIntroHtml:
      'The 8x10 photo size is a standard wall-art and portrait format at virtually every retail photo kiosk and minilab. When you prepare your image with our <strong>8x10 photo size converter</strong>, you are producing output that works natively at:',
    labsList: [
      { name: 'Walgreens', desc: '8x10 prints at 300 DPI, borderless or bordered.' },
      { name: 'CVS', desc: 'same-day 8x10 portrait prints.' },
      { name: 'Shutterfly / Snapfish', desc: 'online 8x10 print ordering.' },
      { name: 'Local frame shops', desc: 'standard 8x10 frame and mat openings.' },
    ],
    labsOutro:
      'Bringing a pre-sized 2400 × 3000 px file means the kiosk does not need to resample or crop your image, which avoids the softness and uneven borders common with on-the-spot kiosk processing.',
    calcHeading: 'HOW TO CALCULATE 8X10 PIXELS AT ANY DPI',
    calcIntro: 'To find the pixel dimensions of an 8x10 photo at any resolution, multiply each inch dimension by the DPI:',
    calcWidth: 'Width: 8 inches × DPI',
    calcHeight: 'Height: 10 inches × DPI',
    calcExamplesHtml: [
      'Example @ 300 DPI: 8 × 300 = 2400 px, 10 × 300 = 3000 px &rarr; <strong>2400 × 3000 px</strong>',
      'Example @ 600 DPI: 8 × 600 = 4800 px, 10 × 600 = 6000 px &rarr; <strong>4800 × 6000 px</strong>',
      'Example @ 200 DPI: 8 × 200 = 1600 px, 10 × 200 = 2000 px &rarr; <strong>1600 × 2000 px</strong> (draft only)',
    ],
    calcOutroHtml:
      'Use this formula whenever you need a custom resolution. Our <strong>8x10 photo size online</strong> converter handles the math for you and exports the exact canvas you need.',
    bestHeading: 'BEST PRACTICES FOR SHARP 8X10 PRINTS',
    bestItems: [
      { title: '1. Start high resolution', desc: 'Use the largest original photo you have. Never upscale a tiny image to 2400 × 3000 px and expect lab quality.' },
      { title: '2. Control the crop', desc: "Standard camera photos (3:2) don't match 8x10 (4:5). Choose your crop so subjects stay inside the frame." },
      { title: '3. Export at 300 DPI', desc: '2400 × 3000 px is the sweet spot for frames, wall art, diplomas, and portrait prints.' },
      { title: '4. Use JPG max quality', desc: 'Export at 100% JPEG quality for the cleanest lab-ready file, or PNG for lossless output.' },
      { title: '5. Keep it private', desc: 'Our converter runs 100% in-browser — your family photos never leave your device.' },
      { title: '6. Add bleed for borderless', desc: 'For full-bleed lab prints, use 2475 × 3075 px with a 0.125″ bleed margin.' },
    ],
    ctaEyebrow: 'READY TO RESIZE?',
    ctaHeadingPrefix: 'CONVERT YOUR IMAGE TO ',
    ctaHeadingHighlight: '8X10 PHOTO SIZE',
    ctaButton: 'USE 8X10 PHOTO SIZE CONVERTER',
  },

  es: {
    seo: {
      title: 'Conversor de Tamaño Foto 8x10 — 2400x3000 px @ 300 DPI (20x25 cm en píxeles) | 4x6photosize',
      description:
        'Conversor gratuito de tamaño foto 8x10 (20x25 cm). Obtén las dimensiones exactas de 8x10 pulgadas en cm (20,32 × 25,40 cm), mm (203,2 × 254,0 mm) y píxeles (2400 × 3000 px a 300 DPI). 100% privado en tu navegador, sin subidas al servidor. Ideal para cuadros, diplomas y retratos.',
      ogTitle: 'Conversor de Tamaño Foto 8x10 — 2400x3000 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Conversor online gratuito de tamaño foto 8x10. Medidas en cm, mm y píxeles (2400 × 3000 px a 300 DPI). 100% privado en tu navegador.',
      twitterTitle: 'Conversor de Tamaño Foto 8x10 — 2400x3000 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Conversor online gratuito de tamaño foto 8x10. Medidas en cm, mm y píxeles (2400 × 3000 px a 300 DPI). 100% privado en tu navegador.',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (Calidad Laboratorio Comercial)', px: '2400 × 3000 px', quality: 'Alta resolución estándar para marcos, Walgreens, CVS, Shutterfly' },
      { ppi: '300 DPI + 0,125" Sangrado', px: '2475 × 3075 px', quality: 'Corte de laboratorio a sangre sin bordes blancos (8,25 × 10,25")' },
      { ppi: '600 DPI (Bellas Artes Giclée)', px: '4800 × 6000 px', quality: 'Copias de galería y museo de ultra alta definición' },
      { ppi: '200 DPI (Borrador Bueno)', px: '1600 × 2000 px', quality: 'Nitidez aceptable para impresoras domésticas de gran formato' },
      { ppi: '150 DPI (Umbral Mínimo)', px: '1200 × 1500 px', quality: 'Resolución mínima aceptable para colgar en pared' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0.67)', area: '24.0 sq in', comp: '8x10 tiene 3,33× más área que 4x6' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0.71)', area: '35.0 sq in', comp: '8x10 tiene 2,28× más área que 5x7' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0.80)', area: '80.0 sq in', comp: 'Selección actual (estándar para cuadros de pared)' },
    ],
    specEyebrow: 'ESPECIFICACIONES DIMENSIONALES',
    specHeading: '¿CUÁL ES EL TAMAÑO DE FOTO 8X10 EN PÍXELES?',
    specIntroHtml:
      'Una impresión fotográfica estándar de 8x10 mide <strong>8,0 &times; 10,0 pulgadas</strong> (o <strong>203,2 &times; 254,0 mm</strong> / <strong>20,32 &times; 25,4 cm</strong>). A resolución comercial estándar (<strong>300 DPI</strong>), una foto horizontal de 10x8 requiere <strong>3000 &times; 2400 píxeles</strong> y un retrato vertical de 8x10 requiere <strong>2400 &times; 3000 píxeles</strong>.',
    matrix: {
      inchesLabel: 'PULGADAS:',
      inchesVal: '8.00 × 10.00 in',
      mmLabel: 'MILÍMETROS:',
      mmVal: '203.2 × 254.0 mm',
      cmLabel: 'CENTÍMETROS:',
      cmVal: '20.32 × 25.40 cm',
      ratioLabel: 'PROPORCIÓN:',
      ratioVal: '4:5 (1 : 1.25)',
      areaLabel: 'SUPERFICIE:',
      areaVal: '80.00 pulg² (516.1 cm²)',
    },
    cropTrapHeading: 'LA TRAMPA DEL RECORTE 8X10: POR QUÉ SE CORTAN TUS FOTOS',
    cropTrapP1Html:
      'Las cámaras digitales estándar disparan en <strong>proporción 3:2</strong> (1,50:1). Pero el formato 8x10 tiene una <strong>proporción 4:5</strong> mucho más cuadrada (1:1,25; 5:4 en horizontal). Al encajar una toma 3:2 en un marco 8x10, ¡<strong>hay que recortar el 16,7 % del ancho de la imagen</strong>!',
    cropTrapP2Html:
      'Si dejas que un quiosco automático recorte tu foto, a menudo amputará cabezas, brazos o partes del paisaje. Con nuestro <strong>Estudio 8x10</strong>, puedes arrastrar visualmente el recuadro para conservar lo importante o elegir <em>"Ajustar con Borde"</em> para enmarcar la foto completa sin perder nada.',
    resEyebrow: 'REFERENCIAS DE RESOLUCIÓN',
    resHeading: 'RESOLUCIONES 8X10 A DISTINTOS DPI',
    scaleHeading: 'COMPARATIVA DE ESCALA: 4X6 vs 5X7 vs 8X10',
    comparePrompt: '¿Quieres ver las dimensiones y diferencias de área lado a lado?',
    compareCta: 'COMPARAR TAMAÑOS →',
    guideBadge: 'RECURSO DE TAMAÑO FOTO 8X10',
    guideHeadingPrefix: 'TODO LO QUE NECESITAS SABER SOBRE EL ',
    guideHeadingHighlight: 'TAMAÑO FOTO 8X10',
    guideP1:
      'El tamaño de foto 8x10 (20x25 cm) es el estándar para cuadros de pared, retratos formales, diplomas y copias enmarcadas. Tanto si buscas el tamaño 8x10 en cm, en mm o en píxeles exactos, esta guía completa repasa cada medida, conversión y requisito de impresión, además de cómo usar nuestro conversor gratuito de tamaño foto 8x10 online en segundos.',
    guideP2:
      'Más grande que las copias 4x6 y los marcos de escritorio 5x7, la foto 8x10 destaca en cualquier pared. Por su mayor superficie, la resolución y el recorte importan aún más: una imagen con pocos píxeles se verá borrosa en cuanto se enmarque. Los laboratorios y tiendas de marcos usan el 8x10 como formato estándar, por lo que preparar tu archivo a 2400 × 3000 px garantiza resultados nítidos y predecibles.',
    whatIsHeading: '¿QUÉ ES EL TAMAÑO DE FOTO 8X10?',
    whatIsP1Html:
      'Una <strong>foto 8x10</strong> estándar mide exactamente <strong>8,0 × 10,0 pulgadas</strong>. En sistema métrico equivale a <strong>20,32 × 25,40 cm</strong> (<strong>tamaño 8x10 en cm</strong>) o <strong>203,2 × 254,0 mm</strong> (<strong>tamaño 8x10 en mm</strong>). Su relación de aspecto es <strong>4:5 (1:1,25)</strong> (o 5:4 en horizontal).',
    whatIsP2:
      'Es el formato clásico para copias 8x10 en marcos de galería, portadiplomas, láminas decorativas y retratos de estudio. Al estar disponible en prácticamente cualquier laboratorio fotográfico, sigue siendo uno de los formatos grandes más solicitados.',
    whatIsTable: [
      { label: 'Imperial (pulgadas)', value: '8.00 × 10.00 in', colorClass: 'text-[#FFC000]' },
      { label: 'Métrico (centímetros)', value: '20.32 × 25.40 cm', colorClass: 'text-[#29ABE2]' },
      { label: 'Métrico (milímetros)', value: '203.2 × 254.0 mm', colorClass: 'text-[#29ABE2]' },
      { label: 'Píxeles @ 300 DPI', value: '2400 × 3000 px', colorClass: 'text-white' },
      { label: 'Relación de aspecto', value: '4:5 (1 : 1.25)', colorClass: 'text-white' },
    ],
    pixelsHeading: 'TAMAÑO DE FOTO 8X10 PULGADAS EN PÍXELES',
    pixelsIntroHtml:
      'Las dimensiones digitales dependen de la resolución de impresión (DPI/PPI). La duda más habitual — <strong>tamaño foto 8x10 en píxeles</strong> — tiene una respuesta estándar a calidad de laboratorio de 300 DPI:',
    pixelsList: [
      { label: '300 DPI (Calidad de impresión estándar)', value: '2400 × 3000 px', colorClass: 'text-[#FFC000]' },
      { label: '300 DPI + 0,125″ Sangrado (Sin bordes)', value: '2475 × 3075 px', colorClass: 'text-[#29ABE2]' },
      { label: '600 DPI (Bellas Artes / Giclée)', value: '4800 × 6000 px', colorClass: 'text-white' },
      { label: '200 DPI (Borrador doméstico)', value: '1600 × 2000 px', colorClass: 'text-[#7D7D7D]' },
      { label: '150 DPI (Umbral mínimo)', value: '1200 × 1500 px', colorClass: 'text-[#7D7D7D]' },
    ],
    pixelsOutroHtml:
      'Si subes una foto con pocos píxeles, el quiosco la ampliará y la copia 8x10 saldrá pixelada. Nuestro <strong>conversor de tamaño foto 8x10</strong> te ayuda a redimensionar y recortar al tamaño exacto antes de imprimir.',
    howToHeading: 'CÓMO USAR EL CONVERSOR DE TAMAÑO FOTO 8X10 ONLINE',
    howToSub: 'Gratis • En el navegador • Sin subidas • Sin registro',
    howToSteps: [
      { title: 'Abre la herramienta online de tamaño 8x10.', desc: 'Nuestro conversor funciona íntegramente en tu navegador: tus imágenes nunca salen de tu dispositivo.' },
      { title: 'Sube tu foto', desc: '(JPEG, PNG o WEBP) o arrastra y suelta la imagen en el área de carga.' },
      { title: 'Elige el modo de ajuste.', desc: 'Selecciona "Recortar para rellenar" para una copia 8x10 sin bordes, o "Ajustar con borde" para conservar toda la foto con margen blanco.' },
      { title: 'Define la resolución.', desc: 'Usa 300 DPI para copias de laboratorio (2400 × 3000 px) o 600 DPI para bellas artes (4800 × 6000 px).' },
      { title: 'Ajusta el encuadre.', desc: 'Desliza la zona de recorte para mantener rostros y detalles clave dentro del marco 4:5.' },
      { title: 'Descarga.', desc: 'Exporta en JPG de máxima calidad (100 %) o PNG sin pérdidas, listo para imprimir y enmarcar.' },
    ],
    cmMmHeading: 'TAMAÑO FOTO 8X10 EN CM Y MM',
    cmMmIntroHtml:
      'Muchos usuarios necesitan el <strong>tamaño foto 8x10 en cm</strong> o <strong>en mm</strong> para adaptarlo a marcos y papel métrico. Una pulgada equivale exactamente a 25,4 mm, por lo que:',
    cmMmRows: [
      { label: 'Tamaño foto 8x10 en cm', value: '20.32 × 25.40 cm' },
      { label: 'Tamaño foto 8x10 en mm', value: '203.2 × 254.0 mm' },
      { label: 'Tamaño foto 8x10 en pulgadas', value: '8.00 × 10.00 in' },
    ],
    cropWhyHeading: 'POR QUÉ SE RECORTAN LAS FOTOS DE CÁMARA EN 8X10',
    cropWhyP1Html:
      'Las cámaras digitales estándar usan una <strong>proporción 3:2</strong>, mientras que el papel 8x10 usa una <strong>proporción 4:5</strong> (5:4 en horizontal). Al encajar una toma 3:2 en 8x10, se recorta alrededor del 16,7 % del ancho, cortando a menudo paisajes o los bordes de retratos grupales.',
    cropWhyP2Html:
      'Usar un <strong>conversor de tamaño foto 8x10</strong> dedicado te permite controlar el recorte manualmente o elegir "Ajustar con borde" para conservar cada píxel con un margen blanco o negro limpio.',
    vsHeading: 'TAMAÑO FOTO 8X10 VS OTRAS IMPRESIONES POPULARES',
    vsHeaders: { printSize: 'TAMAÑO', inches: 'PULGADAS', cm: 'CM', pixels300: 'PÍXELES @ 300 DPI', bestFor: 'IDEAL PARA' },
    vsRows: [
      { name: 'Foto 4x6', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'Álbumes, postales, recuerdos' },
      { name: 'Foto 5x7', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: 'Marcos de mesa, tarjetas' },
      { name: 'Foto 8x10', inches: '8 × 10 in', cm: '20.32 × 25.40 cm', pixels: '2400 × 3000 px', bestFor: 'Cuadros de pared, diplomas, retratos', highlight: true },
    ],
    faqHeading: 'PREGUNTAS FRECUENTES SOBRE EL TAMAÑO FOTO 8X10',
    faqs: [
      {
        q: 'P: ¿Cuál es el tamaño de foto 8x10 en píxeles?',
        a: 'R: A la resolución estándar de 300 DPI, el tamaño 8x10 en píxeles es 2400 × 3000 px. Con sangrado de 0,125″ para impresión sin bordes, es 2475 × 3075 px.',
      },
      {
        q: 'P: ¿Cuánto mide una foto 8x10 en cm?',
        a: 'R: El tamaño 8x10 en cm es 20,32 × 25,40 cm (comercialmente conocido como 20x25 cm). En milímetros son 203,2 × 254,0 mm.',
      },
      {
        q: 'P: ¿Hay algún conversor gratuito de tamaño foto 8x10 online?',
        a: 'R: Sí. 4x6photosize ofrece un conversor 8x10 gratuito que funciona 100 % en el navegador. No se sube ninguna imagen a servidores externos.',
      },
      {
        q: 'P: ¿Cuál es la relación de aspecto de una foto 8x10?',
        a: 'R: Una foto 8x10 tiene una relación de aspecto 4:5 (1 : 1,25), o 5:4 en horizontal. Las cámaras suelen disparar en 3:2, por lo que requieren recorte si no se ajustan antes.',
      },
      {
        q: 'P: ¿Qué DPI debo usar para copias 8x10?',
        a: 'R: Usa 300 DPI para copias estándar de laboratorio (2400 × 3000 px) y 600 DPI (4800 × 6000 px) para bellas artes o galería.',
      },
    ],
    labsHeading: 'COMPATIBILIDAD CON LABORATORIOS Y MARCOS 8X10',
    labsIntroHtml:
      'El formato 8x10 es estándar en prácticamente cualquier quiosco y laboratorio fotográfico. Al preparar tu archivo con nuestro <strong>conversor de tamaño foto 8x10</strong>, obtienes un archivo compatible de forma nativa con:',
    labsList: [
      { name: 'Walgreens', desc: 'copias 8x10 a 300 DPI, con o sin bordes.' },
      { name: 'CVS', desc: 'impresiones de retrato 8x10 en el mismo día.' },
      { name: 'Shutterfly / Snapfish', desc: 'pedidos online de copias 8x10.' },
      { name: 'Tiendas de marcos', desc: 'marcos y paspartús estándar de 8x10 pulgadas (20x25 cm).' },
    ],
    labsOutro:
      'Llevar un archivo ya preparado a 2400 × 3000 px evita que el quiosco reescale o recorte automáticamente tu foto, logrando mayor nitidez y encuadre exacto.',
    calcHeading: 'CÓMO CALCULAR PÍXELES 8X10 A CUALQUIER DPI',
    calcIntro: 'Para hallar las dimensiones en píxeles de una foto 8x10 a cualquier resolución, multiplica cada pulgada por los DPI:',
    calcWidth: 'Ancho: 8 pulgadas × DPI',
    calcHeight: 'Alto: 10 pulgadas × DPI',
    calcExamplesHtml: [
      'Ejemplo @ 300 DPI: 8 × 300 = 2400 px, 10 × 300 = 3000 px &rarr; <strong>2400 × 3000 px</strong>',
      'Ejemplo @ 600 DPI: 8 × 600 = 4800 px, 10 × 600 = 6000 px &rarr; <strong>4800 × 6000 px</strong>',
      'Ejemplo @ 200 DPI: 8 × 200 = 1600 px, 10 × 200 = 2000 px &rarr; <strong>1600 × 2000 px</strong> (solo borrador)',
    ],
    calcOutroHtml:
      'Usa esta fórmula cuando necesites una resolución personalizada. Nuestro conversor <strong>8x10 online</strong> hace el cálculo automáticamente y exporta el lienzo exacto.',
    bestHeading: 'BUENAS PRÁCTICAS PARA COPIAS 8X10 NÍTIDAS',
    bestItems: [
      { title: '1. Parte de alta resolución', desc: 'Usa el archivo original más grande que tengas. Nunca amplíes una imagen pequeña a 2400 × 3000 px.' },
      { title: '2. Controla el recorte', desc: 'Las fotos 3:2 no coinciden con el formato 8x10 (4:5). Elige tú el encuadre para no cortar sujetos.' },
      { title: '3. Exporta a 300 DPI', desc: '2400 × 3000 px es el punto óptimo para cuadros, diplomas y retratos.' },
      { title: '4. Usa JPG máxima calidad', desc: 'Exporta al 100 % de calidad JPEG para laboratorio o PNG sin pérdidas.' },
      { title: '5. Mantén la privacidad', desc: 'Nuestro conversor funciona 100 % en el navegador; tus fotos nunca salen de tu equipo.' },
      { title: '6. Añade sangrado sin bordes', desc: 'Para copias a sangre en laboratorio, usa 2475 × 3075 px con 0,125″ de sangrado.' },
    ],
    ctaEyebrow: '¿LISTO PARA REDIMENSIONAR?',
    ctaHeadingPrefix: 'CONVIERTE TU IMAGEN A ',
    ctaHeadingHighlight: 'TAMAÑO FOTO 8X10',
    ctaButton: 'USAR CONVERSOR FOTO 8X10',
  },

  ja: {
    seo: {
      title: '8x10 写真サイズ変換ツール — 2400x3000 px @ 300 DPI (六切サイズ・ピクセル換算) | 4x6photosize',
      description:
        '無料の8x10（六切）写真サイズ変換・リサイズツール。8x10インチの正確なcm（20.32 × 25.40 cm）、mm（203.2 × 254.0 mm）、ピクセル数（2400 × 3000 px @ 300 DPI）に対応。ブラウザ完結・サーバー送信なしで安全。額縁、壁掛け、賞状、ポートレートに最適。',
      ogTitle: '8x10 写真サイズ変換ツール — 2400x3000 px @ 300 DPI | 4x6photosize',
      ogDescription:
        '無料のオンライン8x10写真サイズ変換。cm・mm・ピクセル（2400 × 3000 px @ 300 DPI）に即座にリサイズ。100%ブラウザ内処理でプライバシー保護。',
      twitterTitle: '8x10 写真サイズ変換ツール — 2400x3000 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        '無料のオンライン8x10写真サイズ変換。cm・mm・ピクセル（2400 × 3000 px @ 300 DPI）に即座にリサイズ。100%ブラウザ内処理。',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (商業ラボ標準品質)', px: '2400 × 3000 px', quality: '額縁・写真店・オンラインプリント標準の高精細仕様' },
      { ppi: '300 DPI + 0.125" 塗り足し', px: '2475 × 3075 px', quality: '白フチなし全面断裁用ラボ仕様 (8.25 × 10.25")' },
      { ppi: '600 DPI (ファインアート / ジークレー)', px: '4800 × 6000 px', quality: 'ギャラリー・美術館アーカイブ向けの超高精細プリント' },
      { ppi: '200 DPI (家庭用インクジェット)', px: '1600 × 2000 px', quality: '自宅の大判インクジェット印刷で実用的な鮮明さ' },
      { ppi: '150 DPI (最小許容解像度)', px: '1200 × 1500 px', quality: '壁掛け鑑賞における最低限の推奨解像度' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0.67)', area: '24.0 sq in', comp: '8x10は4x6の3.33倍の面積' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0.71)', area: '35.0 sq in', comp: '8x10は5x7の2.28倍の面積' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0.80)', area: '80.0 sq in', comp: '現在の選択（壁掛け・六切標準）' },
    ],
    specEyebrow: '寸法仕様リファレンス',
    specHeading: '8X10 写真サイズのピクセル数は？',
    specIntroHtml:
      '標準的な8x10（六切相当）写真プリントの寸法は <strong>8.0 &times; 10.0 インチ</strong>（<strong>203.2 &times; 254.0 mm</strong> / <strong>20.32 &times; 25.4 cm</strong>）です。商業印刷の標準解像度（<strong>300 DPI</strong>）では、横向き10x8は <strong>3000 &times; 2400 ピクセル</strong>、縦向き8x10は <strong>2400 &times; 3000 ピクセル</strong> が必要です。',
    matrix: {
      inchesLabel: 'インチ:',
      inchesVal: '8.00 × 10.00 in',
      mmLabel: 'ミリメートル:',
      mmVal: '203.2 × 254.0 mm',
      cmLabel: 'センチメートル:',
      cmVal: '20.32 × 25.40 cm',
      ratioLabel: 'アスペクト比:',
      ratioVal: '4:5 (1 : 1.25)',
      areaLabel: '面積:',
      areaVal: '80.00 sq in (516.1 cm²)',
    },
    cropTrapHeading: '8X10 トリミングの罠：なぜ写真が切れてしまうのか',
    cropTrapP1Html:
      '一般的なデジタルカメラは <strong>3:2 のアスペクト比</strong>（1.50:1）で撮影しますが、8x10はより正方形に近い <strong>4:5 のアスペクト比</strong>（1:1.25、横位置は5:4）です。3:2の写真を8x10枠に収めると、<strong>画像幅の 16.7% が切り落とされます</strong>。',
    cropTrapP2Html:
      '店頭キオスク端末の自動トリミングに任せると、人物の頭や腕、背景の端が切れてしまうことがよくあります。当サイトの <strong>8x10 スタジオ</strong> を使えば、トリミング位置を視覚的に調整して大切な被写体を残したり、<em>「余白付きで収める」</em> を選んで写真全体をフレーム内に収められます。',
    resEyebrow: '解像度ベンチマーク',
    resHeading: 'DPI別 8X10 ピクセル解像度一覧',
    scaleHeading: 'サイズ比較: 4X6 vs 5X7 vs 8X10',
    comparePrompt: '各サイズの寸法と面積の違いを並べて確認しますか？',
    compareCta: 'サイズを比較 →',
    guideBadge: '8X10 写真サイズ完全ガイド',
    guideHeadingPrefix: '',
    guideHeadingHighlight: '8X10 写真サイズ',
    guideP1:
      '8x10写真サイズは、ギャラリーの壁掛けアート、フォーマルなポートレート、賞状、額装プリントの世界標準です。8x10のcm・mm寸法から300 DPIでの正確なピクセル数まで、印刷に必要な全仕様とオンライン変換ツールの使い方を分かりやすく解説します。',
    guideP2:
      '4x6（KGサイズ）や5x7（2Lサイズ）より大きく存在感のある8x10は、壁やデスクで主役になります。面積が広いため解像度とトリミングの精度がより重要になり、画素数が不足していると額装時にぼやけてしまいます。あらかじめ 2400 × 3000 px に整えておくことで、どの写真ラボでも鮮明で安定した仕上がりが得られます。',
    whatIsHeading: '8X10 写真サイズとは？',
    whatIsP1Html:
      '標準の <strong>8x10 写真</strong> は正確に <strong>8.0 × 10.0 インチ</strong> です。メートル法では <strong>20.32 × 25.40 cm</strong>、または <strong>203.2 × 254.0 mm</strong> となります。縦横比は <strong>4:5（1:1.25）</strong> で、高さは幅の1.25倍です。',
    whatIsP2:
      'ギャラリーフレームや賞状額、記念写真で最も定番の大型プリント規格であり、世界中のほぼすべての写真店・額縁店で標準対応しています。',
    whatIsTable: [
      { label: 'ヤード・ポンド法 (インチ)', value: '8.00 × 10.00 in', colorClass: 'text-[#FFC000]' },
      { label: 'メートル法 (センチ)', value: '20.32 × 25.40 cm', colorClass: 'text-[#29ABE2]' },
      { label: 'メートル法 (ミリ)', value: '203.2 × 254.0 mm', colorClass: 'text-[#29ABE2]' },
      { label: 'ピクセル @ 300 DPI', value: '2400 × 3000 px', colorClass: 'text-white' },
      { label: 'アスペクト比', value: '4:5 (1 : 1.25)', colorClass: 'text-white' },
    ],
    pixelsHeading: '8X10 インチ写真サイズのピクセル数',
    pixelsIntroHtml:
      'デジタル写真の必要ピクセル数は印刷解像度（DPI/PPI）によって決まります。ラボ品質の300 DPIにおける標準的な <strong>8x10 ピクセル数</strong> は以下の通りです：',
    pixelsList: [
      { label: '300 DPI (標準プリント品質)', value: '2400 × 3000 px', colorClass: 'text-[#FFC000]' },
      { label: '300 DPI + 0.125″ 塗り足し (フチなし)', value: '2475 × 3075 px', colorClass: 'text-[#29ABE2]' },
      { label: '600 DPI (ファインアート / ジークレー)', value: '4800 × 6000 px', colorClass: 'text-white' },
      { label: '200 DPI (家庭用インクジェット)', value: '1600 × 2000 px', colorClass: 'text-[#7D7D7D]' },
      { label: '150 DPI (最小許容ライン)', value: '1200 × 1500 px', colorClass: 'text-[#7D7D7D]' },
    ],
    pixelsOutroHtml:
      '画素数が不足した写真をアップロードすると自動拡大されて粗くなります。当サイトの <strong>8x10 写真サイズ変換ツール</strong> で事前に正確なピクセル数へリサイズ・トリミングしておけば安心です。',
    howToHeading: 'オンライン 8X10 写真サイズ変換ツールの使い方',
    howToSub: '無料 • ブラウザ完結 • サーバー送信なし • 登録不要',
    howToSteps: [
      { title: '8x10 写真サイズ変換ツールを開きます。', desc: '処理はすべてブラウザ内で完結するため、画像が外部サーバーに送信されることはありません。' },
      { title: '写真をアップロード', desc: '（JPEG、PNG、WEBP対応）するか、ドロップゾーンにドラッグ＆ドロップします。' },
      { title: 'フィットモードを選択。', desc: 'フチなし全面印刷には「切り抜きフィット」、写真全体を残したい場合は「余白付きフィット」を選びます。' },
      { title: '解像度を設定。', desc: 'ラボ品質の 300 DPI（2400 × 3000 px）またはファインアート用の 600 DPI（4800 × 6000 px）を指定します。' },
      { title: 'トリミング位置を調整。', desc: '3:2 のカメラ写真は4:5に収めるため左右がカットされます。顔や重要な被写体が枠内に収まるよう調整してください。' },
      { title: 'ダウンロード。', desc: '最高画質JPG（100%）または可逆PNGで保存すれば、額装やラボ注文にすぐ使えます。' },
    ],
    cmMmHeading: '8X10 写真サイズの CM・MM 換算',
    cmMmIntroHtml:
      '日本や欧州のフレーム規格に合わせる際、<strong>8x10 の cm 表記</strong> や <strong>mm 表記</strong> が必要になります。1インチ＝25.4 mm のため、正確な換算値は次の通りです：',
    cmMmRows: [
      { label: '8x10 写真サイズ (cm)', value: '20.32 × 25.40 cm' },
      { label: '8x10 写真サイズ (mm)', value: '203.2 × 254.0 mm' },
      { label: '8x10 写真サイズ (インチ)', value: '8.00 × 10.00 in' },
    ],
    cropWhyHeading: 'なぜカメラの写真は 8X10 で切れてしまうのか',
    cropWhyP1Html:
      '一眼レフやミラーレスカメラの標準比率は <strong>3:2</strong> ですが、8x10印画紙は <strong>4:5</strong>（横は5:4）です。そのまま印刷すると横幅の約16.7%が切り落とされ、集合写真の端や人物の腕が欠ける原因になります。',
    cropWhyP2Html:
      '専用の <strong>8x10 写真サイズ変換ツール</strong> を使えば、自動トリミング任せにせず自分で構図を決められます。全画素を残したい場合は白または黒のマット余白を付けることも可能です。',
    vsHeading: '8X10 写真サイズと他の人気サイズの比較',
    vsHeaders: { printSize: 'プリントサイズ', inches: 'インチ', cm: 'CM', pixels300: 'ピクセル @ 300 DPI', bestFor: '主な用途' },
    vsRows: [
      { name: '4x6 写真 (KG)', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'スナップ写真、アルバム、ポストカード' },
      { name: '5x7 写真 (2L)', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: '卓上フレーム、グリーティングカード' },
      { name: '8x10 写真 (六切)', inches: '8 × 10 in', cm: '20.32 × 25.40 cm', pixels: '2400 × 3000 px', bestFor: '壁掛けアート、賞状、フォーマル写真', highlight: true },
    ],
    faqHeading: '8X10 写真サイズに関するよくある質問',
    faqs: [
      {
        q: 'Q: 8x10 写真サイズのピクセル数はいくつですか？',
        a: 'A: 標準の300 DPI印刷では 2400 × 3000 px です。フチなし印刷用の0.125インチ塗り足しを含めると 2475 × 3075 px になります。',
      },
      {
        q: 'Q: 8x10 写真サイズは何センチ（cm）ですか？',
        a: 'A: 正確には 20.32 × 25.40 cm（203.2 × 254.0 mm）です。日本の写真規格では六切（203 × 254 mm）とほぼ同サイズです。',
      },
      {
        q: 'Q: 無料でオンライン変換できる 8x10 ツールはありますか？',
        a: 'A: はい。4x6photosizeの8x10変換ツールは完全無料・ブラウザ完結で、画像をサーバーにアップロードしないため安全です。',
      },
      {
        q: 'Q: 8x10 写真のアスペクト比は？',
        a: 'A: 縦位置で 4:5（1 : 1.25）、横位置で 5:4 です。カメラの3:2写真とは比率が異なるため、事前のリサイズ・トリミングが推奨されます。',
      },
      {
        q: 'Q: 8x10 プリントに推奨される DPI は？',
        a: 'A: 店頭やネットプリントは 300 DPI（2400 × 3000 px）、展示用やファインアート印刷は 600 DPI（4800 × 6000 px）が最適です。',
      },
    ],
    labsHeading: '8X10 の写真ラボ・額縁互換性',
    labsIntroHtml:
      '8x10は世界中の写真ラボや額縁店で標準採用されているサイズです。当サイトの <strong>8x10 写真サイズ変換ツール</strong> で作成したデータは以下でそのまま使えます：',
    labsList: [
      { name: 'Walgreens / CVS', desc: '300 DPIでのフチなし・フチあり8x10プリント。' },
      { name: '写真専門店・ネットプリント', desc: '六切 / 8x10サイズの高品質ポートレート出力。' },
      { name: 'Shutterfly / Snapfish', desc: 'オンラインでの8x10プリント注文。' },
      { name: '額縁店・画材店', desc: '標準8x10インチ（203×254mm）の額縁およびマット台紙。' },
    ],
    labsOutro:
      'あらかじめ 2400 × 3000 px に調整したデータを持ち込むことで、ラボ側の自動リサイズによる画質低下や意図しないトリミングを防げます。',
    calcHeading: '任意の DPI での 8X10 ピクセル計算方法',
    calcIntro: '任意の解像度（DPI）における8x10のピクセル数は、各辺のインチ数にDPIを掛けて求めます：',
    calcWidth: '幅: 8 インチ × DPI',
    calcHeight: '高さ: 10 インチ × DPI',
    calcExamplesHtml: [
      '300 DPI の例: 8 × 300 = 2400 px、10 × 300 = 3000 px &rarr; <strong>2400 × 3000 px</strong>',
      '600 DPI の例: 8 × 600 = 4800 px、10 × 600 = 6000 px &rarr; <strong>4800 × 6000 px</strong>',
      '200 DPI の例: 8 × 200 = 1600 px、10 × 200 = 2000 px &rarr; <strong>1600 × 2000 px</strong>（下書き用）',
    ],
    calcOutroHtml:
      'カスタム解像度が必要な場合はこの計算式を使えます。当サイトの <strong>8x10 オンライン変換ツール</strong> なら計算不要で正確なキャンバスを書き出せます。',
    bestHeading: '鮮明な 8X10 プリントを作るベストプラクティス',
    bestItems: [
      { title: '1. 高解像度の元画像を使う', desc: 'できるだけ大きいオリジナル画像を使用してください。小さい画像を2400×3000 pxに拡大しても鮮明にはなりません。' },
      { title: '2. トリミングを自分で管理', desc: 'カメラの3:2比率と8x10（4:5）は異なります。被写体が切れないよう手動で調整しましょう。' },
      { title: '3. 300 DPI で書き出す', desc: '2400 × 3000 px が額縁・壁掛け・ポートレート印刷の最適解です。' },
      { title: '4. 最高品質の JPG を使用', desc: 'ラボ入稿には100%品質のJPEG、または可逆圧縮のPNGで書き出してください。' },
      { title: '5. プライバシーを守る', desc: 'ブラウザ内で100%処理されるため、家族写真が端末の外に出ることはありません。' },
      { title: '6. フチなしには塗り足しを', desc: '全面フチなしラボ印刷には、0.125″の塗り足しを含む 2475 × 3075 px を使用します。' },
    ],
    ctaEyebrow: 'リサイズの準備はできましたか？',
    ctaHeadingPrefix: '画像を ',
    ctaHeadingHighlight: '8X10 写真サイズに変換',
    ctaButton: '8X10 変換ツールを使う',
  },

  zh: {
    seo: {
      title: '8x10 照片尺寸转换器 — 2400x3000 px @ 300 DPI (8x10英寸照片像素与厘米换算) | 4x6photosize',
      description:
        '免费在线 8x10 照片尺寸（10寸）转换与裁剪工具。获取精确的 8x10 英寸厘米尺寸（20.32 × 25.40 cm）、毫米（203.2 × 254.0 mm）及像素尺寸（2400 × 3000 px @ 300 DPI）。100% 浏览器本地处理，无需上传服务器，适合相框、墙面挂画、证书与正式人像。',
      ogTitle: '8x10 照片尺寸转换器 — 2400x3000 px @ 300 DPI | 4x6photosize',
      ogDescription:
        '免费在线 8x10 照片尺寸转换器。支持厘米、毫米与像素换算，一键调整为 2400 × 3000 px @ 300 DPI。100% 本地处理，保护隐私。',
      twitterTitle: '8x10 照片尺寸转换器 — 2400x3000 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        '免费在线 8x10 照片尺寸转换器。支持厘米、毫米与像素换算，一键调整为 2400 × 3000 px @ 300 DPI。100% 本地处理。',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (商业冲印店标准)', px: '2400 × 3000 px', quality: '相框、Walgreens、CVS、Shutterfly 标准高清规格' },
      { ppi: '300 DPI + 0.125" 出血', px: '2475 × 3075 px', quality: '无白边满版冲印裁切规格 (8.25 × 10.25")' },
      { ppi: '600 DPI (艺术微喷 Giclée)', px: '4800 × 6000 px', quality: '画廊与博物馆级超高清收藏输出' },
      { ppi: '200 DPI (家用喷墨良好)', px: '1600 × 2000 px', quality: '家用大幅面喷墨打印机可接受的清晰度' },
      { ppi: '150 DPI (最低清晰度门槛)', px: '1200 × 1500 px', quality: '墙面悬挂观看的最低可接受分辨率' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0.67)', area: '24.0 sq in', comp: '8x10 面积是 4x6 的 3.33 倍' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0.71)', area: '35.0 sq in', comp: '8x10 面积是 5x7 的 2.28 倍' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0.80)', area: '80.0 sq in', comp: '当前选择（画廊挂画标准）' },
    ],
    specEyebrow: '尺寸规格参数',
    specHeading: '8X10 照片尺寸是多少像素？',
    specIntroHtml:
      '标准 8x10 冲印照片的物理尺寸为 <strong>8.0 &times; 10.0 英寸</strong>（即 <strong>203.2 &times; 254.0 毫米</strong> / <strong>20.32 &times; 25.4 厘米</strong>）。在标准商业印刷分辨率（<strong>300 DPI</strong>）下，横向 10x8 照片需要 <strong>3000 &times; 2400 像素</strong>，竖向 8x10 人像需要 <strong>2400 &times; 3000 像素</strong>。',
    matrix: {
      inchesLabel: '英寸:',
      inchesVal: '8.00 × 10.00 in',
      mmLabel: '毫米:',
      mmVal: '203.2 × 254.0 mm',
      cmLabel: '厘米:',
      cmVal: '20.32 × 25.40 cm',
      ratioLabel: '宽高比:',
      ratioVal: '4:5 (1 : 1.25)',
      areaLabel: '表面积:',
      areaVal: '80.00 平方英寸 (516.1 cm²)',
    },
    cropTrapHeading: '8X10 裁剪陷阱：为什么相机照片会被切掉',
    cropTrapP1Html:
      '标准数码相机拍摄的照片比例为 <strong>3:2</strong>（1.50:1），而 8x10 纸张使用的是更接近正方形的 <strong>4:5 比例</strong>（1:1.25；横向为 5:4）。将 3:2 相机照片放入 8x10 相框时，<strong>必须裁掉 16.7% 的画面宽度</strong>！',
    cropTrapP2Html:
      '如果交给冲印店自助机自动裁剪，往往会把人物头部、手臂或风景边缘切掉。使用我们的 <strong>8x10 工作室</strong>，您可以手动拖动裁剪框保留重要主体，或选择 <em>“适应并加白边”</em> 将完整照片装入 8x10 相框中。',
    resEyebrow: '分辨率基准',
    resHeading: '不同 DPI 下的 8X10 像素分辨率',
    scaleHeading: '尺寸面积对比: 4X6 vs 5X7 vs 8X10',
    comparePrompt: '想并排查看各尺寸的物理尺寸与面积差异吗？',
    compareCta: '对比尺寸 →',
    guideBadge: '8X10 照片尺寸指南',
    guideHeadingPrefix: '全面了解 ',
    guideHeadingHighlight: '8X10 照片尺寸',
    guideP1:
      '8x10 照片尺寸是画廊挂画、正式人像、毕业证书和装裱照片的通用标准。无论您是在查询 8x10 厘米尺寸、毫米尺寸，还是 300 DPI 下的精确像素尺寸，本指南都将为您详细介绍所有规格与换算方法，以及如何免费在线转换 8x10 照片。',
    guideP2:
      '相比 4x6（6寸）和 5x7（7寸），8x10 照片面积更大，挂在墙上更具视觉冲击力，因此对分辨率和构图裁剪的要求也更高——像素不足的照片放大装裱后会显得模糊。提前准备好 2400 × 3000 px 的文件，即可在各大冲印店和相框店获得清晰稳定的成品。',
    whatIsHeading: '什么是 8X10 照片尺寸？',
    whatIsP1Html:
      '标准 <strong>8x10 照片</strong> 精确尺寸为 <strong>8.0 × 10.0 英寸</strong>，换算为公制单位是 <strong>20.32 × 25.40 厘米</strong> 或 <strong>203.2 × 254.0 毫米</strong>。其宽高比为 <strong>4:5（1:1.25）</strong>，即高度是宽度的 1.25 倍。',
    whatIsP2:
      '这是画廊相框、证书框、墙面装饰和正式人像最经典的冲印规格，几乎所有冲印实验室和相框店均将其列为标准尺寸。',
    whatIsTable: [
      { label: '英制 (英寸)', value: '8.00 × 10.00 in', colorClass: 'text-[#FFC000]' },
      { label: '公制 (厘米)', value: '20.32 × 25.40 cm', colorClass: 'text-[#29ABE2]' },
      { label: '公制 (毫米)', value: '203.2 × 254.0 mm', colorClass: 'text-[#29ABE2]' },
      { label: '像素 @ 300 DPI', value: '2400 × 3000 px', colorClass: 'text-white' },
      { label: '宽高比', value: '4:5 (1 : 1.25)', colorClass: 'text-white' },
    ],
    pixelsHeading: '8X10 英寸照片的像素尺寸',
    pixelsIntroHtml:
      '数字照片的像素要求取决于打印分辨率（DPI/PPI）。在冲印店标准的 300 DPI 下，<strong>8x10 英寸照片像素</strong>的标准答案如下：',
    pixelsList: [
      { label: '300 DPI (标准冲印品质)', value: '2400 × 3000 px', colorClass: 'text-[#FFC000]' },
      { label: '300 DPI + 0.125″ 出血 (无边框冲印)', value: '2475 × 3075 px', colorClass: 'text-[#29ABE2]' },
      { label: '600 DPI (艺术微喷 / 展览)', value: '4800 × 6000 px', colorClass: 'text-white' },
      { label: '200 DPI (家用喷墨草稿)', value: '1600 × 2000 px', colorClass: 'text-[#7D7D7D]' },
      { label: '150 DPI (最低分辨率门槛)', value: '1200 × 1500 px', colorClass: 'text-[#7D7D7D]' },
    ],
    pixelsOutroHtml:
      '如果上传像素过低的照片，冲印机强制放大后会导致画面发虚。使用我们的 <strong>8x10 照片尺寸转换器</strong> 预先裁切到精确像素，每次都能印出清晰锐利的照片。',
    howToHeading: '如何在线使用 8X10 照片尺寸转换器',
    howToSub: '免费 • 浏览器内处理 • 无需上传 • 无需注册',
    howToSteps: [
      { title: '打开在线 8x10 照片尺寸工具。', desc: '转换器完全在本地浏览器中运行，您的照片不会离开设备。' },
      { title: '上传照片', desc: '支持 JPEG、PNG 或 WEBP，或直接将图片拖入上传区。' },
      { title: '选择适配模式。', desc: '无边框满版冲印选“裁剪填充”，保留完整画面加白边选“适应并加边”。' },
      { title: '设置分辨率。', desc: '冲印店标准选 300 DPI（2400 × 3000 px），艺术微喷选 600 DPI（4800 × 6000 px）。' },
      { title: '调整裁剪位置。', desc: '由于相机 3:2 照片放入 4:5 会裁去部分宽度，请滑动裁剪框确保人脸和主体完整。' },
      { title: '下载导出。', desc: '导出 100% 最高画质 JPG 或无损 PNG，直接用于冲印和装裱。' },
    ],
    cmMmHeading: '8X10 照片尺寸的厘米与毫米换算',
    cmMmIntroHtml:
      '许多用户需要 <strong>8x10 的厘米或毫米尺寸</strong> 以匹配公制相框与纸张。由于 1 英寸精确等于 25.4 毫米，换算结果如下：',
    cmMmRows: [
      { label: '8x10 照片尺寸 (厘米)', value: '20.32 × 25.40 cm' },
      { label: '8x10 照片尺寸 (毫米)', value: '203.2 × 254.0 mm' },
      { label: '8x10 照片尺寸 (英寸)', value: '8.00 × 10.00 in' },
    ],
    cropWhyHeading: '为什么相机照片印成 8X10 会被裁剪',
    cropWhyP1Html:
      '数码相机默认比例是 <strong>3:2</strong>，而 8x10 相纸是 <strong>4:5</strong>（横向 5:4）。直接冲印会裁掉约 16.7% 的画面宽度，容易切掉风景或合影边缘人物。',
    cropWhyP2Html:
      '使用专门的 <strong>8x10 照片尺寸转换器</strong> 可以由您亲自控制裁剪区域，或使用“适应并加边”模式保留 100% 原始像素。',
    vsHeading: '8X10 照片尺寸与其他常见冲印尺寸对比',
    vsHeaders: { printSize: '冲印尺寸', inches: '英寸', cm: '厘米', pixels300: '像素 @ 300 DPI', bestFor: '最适合用途' },
    vsRows: [
      { name: '4x6 照片 (6寸)', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: '日常快照、相册、明信片' },
      { name: '5x7 照片 (7寸)', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: '桌面相框、贺卡' },
      { name: '8x10 照片 (10寸)', inches: '8 × 10 in', cm: '20.32 × 25.40 cm', pixels: '2400 × 3000 px', bestFor: '墙面挂画、证书、正式人像', highlight: true },
    ],
    faqHeading: '关于 8X10 照片尺寸的常见问题',
    faqs: [
      {
        q: '问：8x10 照片尺寸是多少像素？',
        a: '答：在标准 300 DPI 下为 2400 × 3000 px；若包含 0.125 英寸满版出血边，则为 2475 × 3075 px。',
      },
      {
        q: '问：8x10 照片尺寸是多少厘米？',
        a: '答：精确尺寸为 20.32 × 25.40 厘米（即 203.2 × 254.0 毫米）。',
      },
      {
        q: '问：有免费在线的 8x10 照片尺寸转换器吗？',
        a: '答：有的。4x6photosize提供完全免费的在线 8x10 转换器，100% 在浏览器本地运行，不上传服务器。',
      },
      {
        q: '问：8x10 照片的宽高比是多少？',
        a: '答：竖向为 4:5（1 : 1.25），横向为 5:4。相机常见的 3:2 照片需要适当裁剪才能完美匹配。',
      },
      {
        q: '问：冲印 8x10 照片应该用多少 DPI？',
        a: '答：普通冲印店推荐使用 300 DPI（2400 × 3000 px），专业画廊或艺术微喷可使用 600 DPI（4800 × 6000 px）。',
      },
    ],
    labsHeading: '8X10 冲印店与相框兼容性',
    labsIntroHtml:
      '8x10 是几乎所有线下冲印店和在线打印平台的标准规格。使用我们的 <strong>8x10 照片尺寸转换器</strong> 生成的文件可直接用于：',
    labsList: [
      { name: 'Walgreens', desc: '300 DPI 的无边框或有边框 8x10 冲印。' },
      { name: 'CVS', desc: '当日取件的 8x10 人像冲印。' },
      { name: 'Shutterfly / Snapfish', desc: '在线订购 8x10 冲印照片。' },
      { name: '本地相框店', desc: '标准 8x10 英寸相框及卡纸内框开口。' },
    ],
    labsOutro:
      '直接提交预先调整为 2400 × 3000 px 的文件，冲印机无需再次缩放或自动裁剪，可避免画面模糊和白边不均。',
    calcHeading: '如何计算任意 DPI 下的 8X10 像素',
    calcIntro: '要计算任意分辨率下 8x10 照片的像素尺寸，只需将英寸边长乘以 DPI：',
    calcWidth: '宽度: 8 英寸 × DPI',
    calcHeight: '高度: 10 インチ × DPI',
    calcExamplesHtml: [
      '300 DPI 示例: 8 × 300 = 2400 px，10 × 300 = 3000 px &rarr; <strong>2400 × 3000 px</strong>',
      '600 DPI 示例: 8 × 600 = 4800 px，10 × 600 = 6000 px &rarr; <strong>4800 × 6000 px</strong>',
      '200 DPI 示例: 8 × 200 = 1600 px，10 × 200 = 2000 px &rarr; <strong>1600 × 2000 px</strong>（仅限草稿）',
    ],
    calcOutroHtml:
      '需要自定义分辨率时可使用此公式。我们的 <strong>在线 8x10 转换器</strong> 会自动完成计算并导出精确画布。',
    bestHeading: '获得清晰 8X10 冲印效果的最佳实践',
    bestItems: [
      { title: '1. 使用高分辨率原图', desc: '尽量选用手头最大的原图，切勿将小图强行放大到 2400 × 3000 px。' },
      { title: '2. 自主控制裁剪', desc: '3:2 相机照片与 8x10 (4:5) 比例不同，手动调整裁剪框以确保主体完整。' },
      { title: '3. 以 300 DPI 导出', desc: '2400 × 3000 px 是相框、挂画、证书与人像冲印的黄金标准。' },
      { title: '4. 使用最高画质 JPG', desc: '导出 100% 品质的 JPEG 或无损 PNG 以获得最佳冲印画质。' },
      { title: '5. 保护照片隐私', desc: '100% 浏览器本地处理，您的家庭照片绝不会离开您的设备。' },
      { title: '6. 无边框冲印加出血', desc: '满版无白边冲印请使用含 0.125″ 出血的 2475 × 3075 px。' },
    ],
    ctaEyebrow: '准备好调整尺寸了吗？',
    ctaHeadingPrefix: '将您的图片转换为 ',
    ctaHeadingHighlight: '8X10 照片尺寸',
    ctaButton: '使用 8X10 照片尺寸转换器',
  },

  fr: {
    seo: {
      title: 'Convertisseur Format Photo 8x10 — 2400x3000 px @ 300 DPI (20x25 cm en pixels) | 4x6photosize',
      description:
        'Convertisseur et outil de recadrage gratuit au format photo 8x10 (20x25 cm). Obtenez les dimensions exactes en cm (20,32 × 25,40 cm), mm (203,2 × 254,0 mm) et pixels (2400 × 3000 px à 300 DPI). 100% privé dans votre navigateur, sans envoi serveur. Idéal pour cadres, diplômes et portraits.',
      ogTitle: 'Convertisseur Format Photo 8x10 — 2400x3000 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Convertisseur en ligne gratuit pour format photo 8x10. Dimensions exactes en cm, mm et pixels (2400 × 3000 px @ 300 DPI). 100% local dans votre navigateur.',
      twitterTitle: 'Convertisseur Format Photo 8x10 — 2400x3000 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Convertisseur en ligne gratuit pour format photo 8x10. Dimensions exactes en cm, mm et pixels (2400 × 3000 px @ 300 DPI). 100% local.',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (Qualité Labo Commercial)', px: '2400 × 3000 px', quality: 'Haute résolution standard pour cadres, bornes photo et labos' },
      { ppi: '300 DPI + 0,125" Fond perdu', px: '2475 × 3075 px', quality: 'Coupe labo plein bord sans marge blanche (8,25 × 10,25")' },
      { ppi: '600 DPI (Beaux-Arts Giclée)', px: '4800 × 6000 px', quality: 'Tirages d’exposition et archives de musée ultra-définis' },
      { ppi: '200 DPI (Brouillon Correct)', px: '1600 × 2000 px', quality: 'Netteté acceptable pour imprimantes jet d’encre grand format' },
      { ppi: '150 DPI (Seuil Minimum)', px: '1200 × 1500 px', quality: 'Résolution minimale acceptable pour accrochage mural' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0.67)', area: '24.0 sq in', comp: '8x10 a une surface 3,33× plus grande que 4x6' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0.71)', area: '35.0 sq in', comp: '8x10 a une surface 2,28× plus grande que 5x7' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0.80)', area: '80.0 sq in', comp: 'Sélection actuelle (standard tableau mural)' },
    ],
    specEyebrow: 'SPÉCIFICATIONS DIMENSIONNELLES',
    specHeading: 'QUEL EST LE FORMAT PHOTO 8X10 EN PIXELS ?',
    specIntroHtml:
      'Un tirage photo standard 8x10 mesure <strong>8,0 &times; 10,0 pouces</strong> (soit <strong>203,2 &times; 254,0 mm</strong> / <strong>20,32 &times; 25,4 cm</strong>). À la résolution d’impression commerciale standard (<strong>300 DPI</strong>), une photo horizontale 10x8 nécessite <strong>3000 &times; 2400 pixels</strong> et un portrait vertical 8x10 nécessite <strong>2400 &times; 3000 pixels</strong>.',
    matrix: {
      inchesLabel: 'POUCES :',
      inchesVal: '8.00 × 10.00 in',
      mmLabel: 'MILLIMÈTRES :',
      mmVal: '203.2 × 254.0 mm',
      cmLabel: 'CENTIMÈTRES :',
      cmVal: '20.32 × 25.40 cm',
      ratioLabel: 'RATIO D’ASPECT :',
      ratioVal: '4:5 (1 : 1.25)',
      areaLabel: 'SURFACE :',
      areaVal: '80.00 po² (516.1 cm²)',
    },
    cropTrapHeading: 'LE PIÈGE DU RECADRAGE 8X10 : POURQUOI VOS PHOTOS SONT COUPÉES',
    cropTrapP1Html:
      'Les appareils photo numériques standard utilisent un <strong>ratio 3:2</strong> (1,50:1). Mais le 8x10 a un <strong>ratio 4:5</strong> beaucoup plus carré (1:1,25 ; 5:4 en paysage). Pour faire entrer une photo 3:2 dans un cadre 8x10, <strong>16,7 % de la largeur de l’image doit être rognée</strong> !',
    cropTrapP2Html:
      'Si vous laissez une borne photo automatique recadrer votre cliché, têtes, bras ou paysages risquent d’être coupés. Avec notre <strong>Studio 8x10</strong>, déplacez visuellement le cadre de recadrage ou choisissez <em>« Adapter avec bordure »</em> pour conserver toute l’image.',
    resEyebrow: 'REPÈRES DE RÉSOLUTION',
    resHeading: 'RÉSOLUTIONS 8X10 SELON LE DPI',
    scaleHeading: 'COMPARAISON D’ÉCHELLE : 4X6 vs 5X7 vs 8X10',
    comparePrompt: 'Comparer les dimensions et les différences de surface côte à côte ?',
    compareCta: 'COMPARER LES TAILLES →',
    guideBadge: 'RESSOURCE FORMAT PHOTO 8X10',
    guideHeadingPrefix: 'TOUT SAVOIR SUR LE ',
    guideHeadingHighlight: 'FORMAT PHOTO 8X10',
    guideP1:
      'Le format photo 8x10 (20x25 cm) est la référence pour la décoration murale, les portraits officiels, les diplômes et les tirages encadrés. Que vous cherchiez les mesures en cm, en mm ou le format exact en pixels, ce guide complet détaille chaque norme ainsi que l’utilisation de notre convertisseur 8x10 en ligne.',
    guideP2:
      'Plus imposant que les tirages 4x6 et 5x7, le 8x10 attire immédiatement le regard. En raison de sa grande surface, la résolution et le recadrage sont cruciaux : un fichier sous-dimensionné paraîtra flou une fois encadré. Préparer un fichier exact à 2400 × 3000 px garantit un rendu net dans tous les laboratoires et encadreurs.',
    whatIsHeading: 'QU’EST-CE QUE LE FORMAT PHOTO 8X10 ?',
    whatIsP1Html:
      'Une <strong>photo 8x10</strong> standard mesure exactement <strong>8,0 × 10,0 pouces</strong>, soit <strong>20,32 × 25,40 cm</strong> ou <strong>203,2 × 254,0 mm</strong>. Son ratio d’aspect est de <strong>4:5 (1:1,25)</strong> (ou 5:4 en paysage).',
    whatIsP2:
      'C’est le format classique des cadres muraux, porte-diplômes et portraits de studio, proposé par la quasi-totalité des laboratoires photo.',
    whatIsTable: [
      { label: 'Impérial (pouces)', value: '8.00 × 10.00 in', colorClass: 'text-[#FFC000]' },
      { label: 'Métrique (centimètres)', value: '20.32 × 25.40 cm', colorClass: 'text-[#29ABE2]' },
      { label: 'Métrique (millimètres)', value: '203.2 × 254.0 mm', colorClass: 'text-[#29ABE2]' },
      { label: 'Pixels @ 300 DPI', value: '2400 × 3000 px', colorClass: 'text-white' },
      { label: 'Ratio d’aspect', value: '4:5 (1 : 1.25)', colorClass: 'text-white' },
    ],
    pixelsHeading: 'FORMAT PHOTO 8X10 POUCES EN PIXELS',
    pixelsIntroHtml:
      'Les dimensions numériques dépendent de la résolution d’impression (DPI/PPI). À la norme labo de 300 DPI, la taille exacte d’une <strong>photo 8x10 en pixels</strong> est :',
    pixelsList: [
      { label: '300 DPI (Qualité d’impression standard)', value: '2400 × 3000 px', colorClass: 'text-[#FFC000]' },
      { label: '300 DPI + 0,125″ Fond perdu (Sans bordure)', value: '2475 × 3075 px', colorClass: 'text-[#29ABE2]' },
      { label: '600 DPI (Beaux-Arts / Giclée)', value: '4800 × 6000 px', colorClass: 'text-white' },
      { label: '200 DPI (Jet d’encre domestique)', value: '1600 × 2000 px', colorClass: 'text-[#7D7D7D]' },
      { label: '150 DPI (Seuil minimum)', value: '1200 × 1500 px', colorClass: 'text-[#7D7D7D]' },
    ],
    pixelsOutroHtml:
      'Si vous envoyez trop peu de pixels, la borne agrandira l’image et le tirage sera flou. Notre <strong>convertisseur photo 8x10</strong> vous permet de préparer le fichier exact avant impression.',
    howToHeading: 'COMMENT UTILISER LE CONVERTISSEUR PHOTO 8X10 EN LIGNE',
    howToSub: 'Gratuit • Dans le navigateur • Sans envoi serveur • Sans compte',
    howToSteps: [
      { title: 'Ouvrez l’outil format photo 8x10 en ligne.', desc: 'Tout s’exécute localement dans votre navigateur : vos images restent sur votre appareil.' },
      { title: 'Importez votre photo', desc: '(JPEG, PNG ou WEBP) ou glissez-déposez l’image dans la zone dédiée.' },
      { title: 'Choisissez le mode d’ajustement.', desc: 'Sélectionnez « Recadrer pour remplir » pour un tirage sans bordure, ou « Adapter avec bordure » pour garder toute l’image.' },
      { title: 'Réglez la résolution.', desc: 'Choisissez 300 DPI (2400 × 3000 px) pour un labo ou 600 DPI (4800 × 6000 px) pour les beaux-arts.' },
      { title: 'Ajustez le cadrage.', desc: 'Déplacez le cadre pour garder les visages et détails essentiels dans le ratio 4:5.' },
      { title: 'Téléchargez.', desc: 'Exportez en JPG qualité max (100 %) ou PNG sans perte, prêt pour l’encadrement.' },
    ],
    cmMmHeading: 'FORMAT PHOTO 8X10 EN CM ET MM',
    cmMmIntroHtml:
      'Pour correspondre aux cadres métriques, il faut souvent connaître le <strong>format 8x10 en cm</strong> ou <strong>en mm</strong>. Un pouce vaut exactement 25,4 mm :',
    cmMmRows: [
      { label: 'Format photo 8x10 en cm', value: '20.32 × 25.40 cm' },
      { label: 'Format photo 8x10 en mm', value: '203.2 × 254.0 mm' },
      { label: 'Format photo 8x10 en pouces', value: '8.00 × 10.00 in' },
    ],
    cropWhyHeading: 'POURQUOI LES PHOTOS D’APPAREIL SONT ROGNÉES EN 8X10',
    cropWhyP1Html:
      'Les appareils photo capturent en <strong>ratio 3:2</strong>, tandis que le papier 8x10 utilise un <strong>ratio 4:5</strong> (5:4 en paysage). Environ 16,7 % de la largeur est donc rognée lors d’une impression directe.',
    cropWhyP2Html:
      'Un <strong>convertisseur photo 8x10</strong> dédié vous redonne le contrôle total du recadrage, ou vous permet d’ajouter un passe-partout blanc ou noir.',
    vsHeading: 'FORMAT PHOTO 8X10 VS AUTRES TIRAGES POPULAIRES',
    vsHeaders: { printSize: 'FORMAT', inches: 'POUCES', cm: 'CM', pixels300: 'PIXELS @ 300 DPI', bestFor: 'IDÉAL POUR' },
    vsRows: [
      { name: 'Photo 4x6', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'Albums, cartes postales, instantanés' },
      { name: 'Photo 5x7', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: 'Cadres de bureau, cartes de vœux' },
      { name: 'Photo 8x10', inches: '8 × 10 in', cm: '20.32 × 25.40 cm', pixels: '2400 × 3000 px', bestFor: 'Décoration murale, diplômes, portraits', highlight: true },
    ],
    faqHeading: 'FOIRE AUX QUESTIONS SUR LE FORMAT PHOTO 8X10',
    faqs: [
      {
        q: 'Q : Quelle est la taille d’une photo 8x10 en pixels ?',
        a: 'R : À 300 DPI standard, une photo 8x10 mesure 2400 × 3000 px. Avec un fond perdu de 0,125″ sans bordure, elle mesure 2475 × 3075 px.',
      },
      {
        q: 'Q : Quelle est la taille d’une photo 8x10 en cm ?',
        a: 'R : Le format 8x10 en cm est de 20,32 × 25,40 cm (souvent appelé 20x25 cm), soit 203,2 × 254,0 mm.',
      },
      {
        q: 'Q : Existe-t-il un convertisseur photo 8x10 gratuit en ligne ?',
        a: 'R : Oui. 4x6photosize propose un convertisseur 8x10 gratuit 100 % dans le navigateur, sans aucun envoi vers un serveur.',
      },
      {
        q: 'Q : Quel est le ratio d’aspect d’une photo 8x10 ?',
        a: 'R : Une photo 8x10 a un ratio 4:5 (1 : 1,25), ou 5:4 en paysage, contrairement aux photos d’appareil en 3:2.',
      },
      {
        q: 'Q : Quel DPI choisir pour imprimer en 8x10 ?',
        a: 'R : Utilisez 300 DPI (2400 × 3000 px) pour les tirages labo standard, et 600 DPI (4800 × 6000 px) pour les tirages d’art.',
      },
    ],
    labsHeading: 'COMPATIBILITÉ LABOS ET CADRES 8X10',
    labsIntroHtml:
      'Le 8x10 est un format standard dans presque tous les laboratoires photo. Les fichiers préparés avec notre <strong>convertisseur photo 8x10</strong> fonctionnent nativement chez :',
    labsList: [
      { name: 'Walgreens / CVS', desc: 'tirages 8x10 à 300 DPI avec ou sans bordure.' },
      { name: 'Bornes photo & labos', desc: 'tirages portrait 20x25 cm / 8x10 haute netteté.' },
      { name: 'Shutterfly / Snapfish', desc: 'commande en ligne de tirages 8x10.' },
      { name: 'Encadreurs locaux', desc: 'cadres et passe-partout standard 8x10 pouces.' },
    ],
    labsOutro:
      'Fournir un fichier déjà dimensionné à 2400 × 3000 px évite tout rééchantillonnage automatique par la borne.',
    calcHeading: 'CALCULER LES PIXELS 8X10 À N’IMPORTE QUEL DPI',
    calcIntro: 'Multipliez simplement chaque dimension en pouces par le DPI souhaité :',
    calcWidth: 'Largeur : 8 pouces × DPI',
    calcHeight: 'Hauteur : 10 pouces × DPI',
    calcExamplesHtml: [
      'Exemple @ 300 DPI : 8 × 300 = 2400 px, 10 × 300 = 3000 px &rarr; <strong>2400 × 3000 px</strong>',
      'Exemple @ 600 DPI : 8 × 600 = 4800 px, 10 × 600 = 6000 px &rarr; <strong>4800 × 6000 px</strong>',
      'Exemple @ 200 DPI : 8 × 200 = 1600 px, 10 × 200 = 2000 px &rarr; <strong>1600 × 2000 px</strong> (brouillon)',
    ],
    calcOutroHtml:
      'Notre convertisseur <strong>8x10 en ligne</strong> effectue ce calcul pour vous et exporte le canevas exact.',
    bestHeading: 'BONNES PRATIQUES POUR DES TIRAGES 8X10 NETS',
    bestItems: [
      { title: '1. Partez d’une haute résolution', desc: 'Utilisez le plus grand fichier original possible sans agrandir une petite image.' },
      { title: '2. Maîtrisez le recadrage', desc: 'Adaptez manuellement vos photos 3:2 au format 4:5 pour ne couper aucun sujet.' },
      { title: '3. Exportez à 300 DPI', desc: '2400 × 3000 px est l’idéal pour cadres, diplômes et portraits.' },
      { title: '4. Qualité JPG maximale', desc: 'Exportez en JPEG 100 % pour le labo ou en PNG sans perte.' },
      { title: '5. Confidentialité garantie', desc: 'Traitement 100 % local : vos photos ne quittent jamais votre appareil.' },
      { title: '6. Fond perdu sans bordure', desc: 'Pour un tirage plein bord, utilisez 2475 × 3075 px avec 0,125″ de marge.' },
    ],
    ctaEyebrow: 'PRÊT À REDIMENSIONNER ?',
    ctaHeadingPrefix: 'CONVERTISSEZ VOTRE IMAGE AU ',
    ctaHeadingHighlight: 'FORMAT PHOTO 8X10',
    ctaButton: 'UTILISER LE CONVERTISSEUR 8X10',
  },

  de: {
    seo: {
      title: '8x10 Fotoformat Konverter — 2400x3000 px @ 300 DPI (20x25 cm in Pixeln) | 4x6photosize',
      description:
        'Kostenloser 8x10 Fotoformat Konverter (20x25 cm). Exakte Maße in cm (20,32 × 25,40 cm), mm (203,2 × 254,0 mm) und Pixeln (2400 × 3000 px @ 300 DPI). 100% privat im Browser ohne Server-Upload. Ideal für Bilderrahmen, Wandkunst, Urkunden und Porträts.',
      ogTitle: '8x10 Fotoformat Konverter — 2400x3000 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Kostenloser Online-Konverter für 8x10 Fotoformate. Maße in cm, mm und Pixeln (2400 × 3000 px @ 300 DPI). 100% lokal im Browser.',
      twitterTitle: '8x10 Fotoformat Konverter — 2400x3000 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Kostenloser Online-Konverter für 8x10 Fotoformate. Maße in cm, mm und Pixeln (2400 × 3000 px @ 300 DPI). 100% lokal.',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (Labor-Standardqualität)', px: '2400 × 3000 px', quality: 'Standard-Hochauflösung für Rahmen, Fotolabore & Online-Dienste' },
      { ppi: '300 DPI + 0,125" Beschnitt', px: '2475 × 3075 px', quality: 'Randloser Laborschnitt ohne weiße Ränder (8,25 × 10,25")' },
      { ppi: '600 DPI (Fine-Art Giclée)', px: '4800 × 6000 px', quality: 'Ultrahochauflösende Galerie- und Museumsdrucke' },
      { ppi: '200 DPI (Guter Entwurf)', px: '1600 × 2000 px', quality: 'Akzeptable Schärfe für Großformat-Tintenstrahldrucker zu Hause' },
      { ppi: '150 DPI (Untergrenze)', px: '1200 × 1500 px', quality: 'Minimal akzeptable Auflösung für Wandbilder' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0.67)', area: '24.0 sq in', comp: '8x10 hat 3,33× mehr Fläche als 4x6' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0.71)', area: '35.0 sq in', comp: '8x10 hat 2,28× mehr Fläche als 5x7' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0.80)', area: '80.0 sq in', comp: 'Aktuelle Auswahl (Wandbild-Standard)' },
    ],
    specEyebrow: 'DIMENSIONALE SPEZIFIKATIONEN',
    specHeading: 'WAS IST DAS 8X10 FOTOFORMAT IN PIXELN?',
    specIntroHtml:
      'Ein Standard-8x10-Fotoabzug misst <strong>8,0 &times; 10,0 Zoll</strong> (bzw. <strong>203,2 &times; 254,0 mm</strong> / <strong>20,32 &times; 25,4 cm</strong>). Bei kommerzieller Standardauflösung (<strong>300 DPI</strong>) benötigt ein Querformat 10x8 <strong>3000 &times; 2400 Pixel</strong> und ein Hochformat 8x10 <strong>2400 &times; 3000 Pixel</strong>.',
    matrix: {
      inchesLabel: 'ZOLL:',
      inchesVal: '8.00 × 10.00 in',
      mmLabel: 'MILLIMETER:',
      mmVal: '203.2 × 254.0 mm',
      cmLabel: 'ZENTIMETER:',
      cmVal: '20.32 × 25.40 cm',
      ratioLabel: 'SEITENVERHÄLTNIS:',
      ratioVal: '4:5 (1 : 1.25)',
      areaLabel: 'FLÄCHE:',
      areaVal: '80.00 sq in (516.1 cm²)',
    },
    cropTrapHeading: 'DIE 8X10 ZUSCHNITT-FALLE: WARUM KAMERAFOTOS BESCHNITTEN WERDEN',
    cropTrapP1Html:
      'Standard-Digitalkameras fotografieren im <strong>3:2-Seitenverhältnis</strong> (1,50:1). 8x10 besitzt jedoch ein deutlich quadratischeres <strong>4:5-Verhältnis</strong> (1:1,25; 5:4 im Querformat). Passt man ein 3:2-Foto in einen 8x10-Rahmen ein, <strong>müssen 16,7 % der Bildbreite weggeschnitten werden</strong>!',
    cropTrapP2Html:
      'Überlässt man den Zuschnitt einem automatischen Fotokiosk, werden oft Köpfe, Arme oder Landschaftsränder abgeschnitten. Mit unserem <strong>8x10 Studio</strong> verschieben Sie den Zuschnittrahmen manuell oder wählen <em>„Einpassen & Rand“</em>, um das gesamte Bild zu erhalten.',
    resEyebrow: 'AUFLÖSUNGS-BENCHMARKS',
    resHeading: '8X10 AUFLÖSUNGEN BEI VERSCHIEDENEN DPI',
    scaleHeading: 'GRÖSSENVERGLEICH: 4X6 vs 5X7 vs 8X10',
    comparePrompt: 'Maße und Flächenunterschiede direkt nebeneinander vergleichen?',
    compareCta: 'FORMATE VERGLEICHEN →',
    guideBadge: '8X10 FOTOFORMAT RATGEBER',
    guideHeadingPrefix: 'ALLES WICHTIGE ÜBER DAS ',
    guideHeadingHighlight: '8X10 FOTOFORMAT',
    guideP1:
      'Das 8x10-Fotoformat (ca. 20x25 cm) ist der Standard für Wandkunst, formelle Porträts, Urkunden und gerahmte Abzüge. Ob Sie das Maß in cm, mm oder Pixeln bei 300 DPI suchen — dieser Leitfaden erklärt alle Dimensionen und die Nutzung unseres kostenlosen Online-Konverters.',
    guideP2:
      'Größer als 4x6-Schnappschüsse und 5x7-Tischrahmen zieht ein 8x10-Foto an der Wand alle Blicke auf sich. Wegen der größeren Fläche fallen Auflösung und Zuschnitt sofort auf. Eine vorbereitete Datei mit 2400 × 3000 px liefert in jedem Fotolabor und Rahmenfachgeschäft gestochen scharfe Ergebnisse.',
    whatIsHeading: 'WAS IST DAS 8X10 FOTOFORMAT?',
    whatIsP1Html:
      'Ein Standard-<strong>8x10-Foto</strong> misst exakt <strong>8,0 × 10,0 Zoll</strong>. Metrisch entspricht das <strong>20,32 × 25,40 cm</strong> oder <strong>203,2 × 254,0 mm</strong>. Das Seitenverhältnis beträgt <strong>4:5 (1:1,25)</strong>.',
    whatIsP2:
      'Es ist die klassische Größe für Galerierahmen, Urkundenrahmen, Wandbilder und Studio-Porträts und wird von nahezu jedem Fotolabor unterstützt.',
    whatIsTable: [
      { label: 'Imperial (Zoll)', value: '8.00 × 10.00 in', colorClass: 'text-[#FFC000]' },
      { label: 'Metrisch (Zentimeter)', value: '20.32 × 25.40 cm', colorClass: 'text-[#29ABE2]' },
      { label: 'Metrisch (Millimeter)', value: '203.2 × 254.0 mm', colorClass: 'text-[#29ABE2]' },
      { label: 'Pixel @ 300 DPI', value: '2400 × 3000 px', colorClass: 'text-white' },
      { label: 'Seitenverhältnis', value: '4:5 (1 : 1.25)', colorClass: 'text-white' },
    ],
    pixelsHeading: '8X10 ZOLL FOTOFORMAT IN PIXELN',
    pixelsIntroHtml:
      'Die digitalen Maße hängen von der Druckauflösung (DPI/PPI) ab. Bei Laborqualität mit 300 DPI lautet das Standardmaß für <strong>8x10 in Pixeln</strong>:',
    pixelsList: [
      { label: '300 DPI (Standard-Druckqualität)', value: '2400 × 3000 px', colorClass: 'text-[#FFC000]' },
      { label: '300 DPI + 0,125″ Beschnitt (Randlos)', value: '2475 × 3075 px', colorClass: 'text-[#29ABE2]' },
      { label: '600 DPI (Fine-Art / Giclée)', value: '4800 × 6000 px', colorClass: 'text-white' },
      { label: '200 DPI (Heim-Tintenstrahl Entwurf)', value: '1600 × 2000 px', colorClass: 'text-[#7D7D7D]' },
      { label: '150 DPI (Mindestschwelle)', value: '1200 × 1500 px', colorClass: 'text-[#7D7D7D]' },
    ],
    pixelsOutroHtml:
      'Laden Sie zu wenige Pixel hoch, skaliert der Kiosk das Bild hoch und der 8x10-Abzug wirkt unscharf. Unser <strong>8x10 Konverter</strong> skaliert vorab exakt auf das Zielmaß.',
    howToHeading: 'SO NUTZEN SIE DEN 8X10 FOTOFORMAT KONVERTER ONLINE',
    howToSub: 'Kostenlos • Im Browser • Kein Upload • Keine Registrierung',
    howToSteps: [
      { title: 'Öffnen Sie das 8x10 Online-Tool.', desc: 'Unser Konverter läuft vollständig im Browser — Ihre Bilder verlassen Ihr Gerät nicht.' },
      { title: 'Foto hochladen', desc: '(JPEG, PNG oder WEBP) oder per Drag-and-Drop in das Feld ziehen.' },
      { title: 'Anpassungsmodus wählen.', desc: 'Wählen Sie „Zuschneiden & Füllen“ für randlosen Druck oder „Einpassen & Rand“ für das komplette Foto mit Passepartout-Rand.' },
      { title: 'Auflösung festlegen.', desc: '300 DPI für Laborabzüge (2400 × 3000 px) oder 600 DPI für Fine-Art (4800 × 6000 px).' },
      { title: 'Zuschnitt anpassen.', desc: 'Verschieben Sie den Ausschnitt, damit Gesichter und wichtige Details im 4:5-Rahmen bleiben.' },
      { title: 'Herunterladen.', desc: 'Als JPG (100 % Maximalqualität) oder verlustfreies PNG exportieren.' },
    ],
    cmMmHeading: '8X10 FOTOFORMAT IN CM UND MM',
    cmMmIntroHtml:
      'Für metrische Rahmen benötigen Sie das <strong>8x10 Maß in cm</strong> oder <strong>mm</strong>. Ein Zoll entspricht exakt 25,4 mm:',
    cmMmRows: [
      { label: '8x10 Fotoformat in cm', value: '20.32 × 25.40 cm' },
      { label: '8x10 Fotoformat in mm', value: '203.2 × 254.0 mm' },
      { label: '8x10 Fotoformat in Zoll', value: '8.00 × 10.00 in' },
    ],
    cropWhyHeading: 'WARUM KAMERAFOTOS BEI 8X10 BESCHNITTEN WERDEN',
    cropWhyP1Html:
      'Digitalkameras nehmen meist in <strong>3:2</strong> auf, während 8x10-Fotopapier das <strong>4:5-Verhältnis</strong> (5:4 quer) nutzt. Etwa 16,7 % der Breite müssen daher beschnitten werden.',
    cropWhyP2Html:
      'Mit einem dedizierten <strong>8x10 Konverter</strong> steuern Sie den Zuschnitt selbst oder nutzen „Einpassen & Rand“ für 100 % Bildinhalt.',
    vsHeading: '8X10 FOTOFORMAT IM VERGLEICH',
    vsHeaders: { printSize: 'DRUCKFORMAT', inches: 'ZOLL', cm: 'CM', pixels300: 'PIXEL @ 300 DPI', bestFor: 'GEEIGNET FÜR' },
    vsRows: [
      { name: '4x6 Foto', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'Schnappschüsse, Alben, Postkarten' },
      { name: '5x7 Foto', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: 'Tischrahmen, Grußkarten' },
      { name: '8x10 Foto', inches: '8 × 10 in', cm: '20.32 × 25.40 cm', pixels: '2400 × 3000 px', bestFor: 'Wandkunst, Urkunden, Porträts', highlight: true },
    ],
    faqHeading: 'HÄUFIGE FRAGEN ZUM 8X10 FOTOFORMAT',
    faqs: [
      {
        q: 'F: Wie groß ist 8x10 in Pixeln?',
        a: 'A: Bei 300 DPI Standardauflösung beträgt das Maß 2400 × 3000 px. Mit 0,125″ Beschnitt für randlosen Druck sind es 2475 × 3075 px.',
      },
      {
        q: 'F: Wie groß ist 8x10 in cm?',
        a: 'A: 20,32 × 25,40 cm (in Millimetern 203,2 × 254,0 mm).',
      },
      {
        q: 'F: Gibt es einen kostenlosen Online-Konverter für 8x10?',
        a: 'A: Ja. 4x6photosize bietet einen kostenlosen 8x10-Konverter, der 100 % lokal im Browser ohne Server-Upload arbeitet.',
      },
      {
        q: 'F: Welches Seitenverhältnis hat ein 8x10-Foto?',
        a: 'A: 4:5 (1 : 1,25) bzw. 5:4 im Querformat. Normale Kameras nutzen 3:2.',
      },
      {
        q: 'F: Welche DPI sollte ich für 8x10-Abzüge wählen?',
        a: 'A: 300 DPI (2400 × 3000 px) für Standardabzüge und 600 DPI (4800 × 6000 px) für Fine-Art-Drucke.',
      },
    ],
    labsHeading: 'FOTOLABOR- & RAHMENKOMPATIBILITÄT FÜR 8X10',
    labsIntroHtml:
      '8x10 ist ein weltweiter Standard für Wandbilder und Porträts. Dateien aus unserem <strong>8x10 Konverter</strong> funktionieren nativ bei:',
    labsList: [
      { name: 'Walgreens / CVS', desc: '8x10 Abzüge mit 300 DPI, mit oder ohne Rand.' },
      { name: 'Fotokiosks & Labore', desc: '20x25 cm / 8x10 Porträtabzüge.' },
      { name: 'Shutterfly / Snapfish', desc: 'Online-Bestellung von 8x10 Abzügen.' },
      { name: 'Rahmenfachgeschäfte', desc: 'Standard-8x10-Rahmen und Passepartouts.' },
    ],
    labsOutro:
      'Eine vorab auf 2400 × 3000 px skalierte Datei verhindert automatisches Nachskalieren und ungenaue Ränder am Kiosk.',
    calcHeading: '8X10 PIXEL BEI BELIEBIGER DPI BERECHNEN',
    calcIntro: 'Multiplizieren Sie die Zollmaße einfach mit der gewünschten DPI-Zahl:',
    calcWidth: 'Breite: 8 Zoll × DPI',
    calcHeight: 'Höhe: 10 Zoll × DPI',
    calcExamplesHtml: [
      'Beispiel @ 300 DPI: 8 × 300 = 2400 px, 10 × 300 = 3000 px &rarr; <strong>2400 × 3000 px</strong>',
      'Beispiel @ 600 DPI: 8 × 600 = 4800 px, 10 × 600 = 6000 px &rarr; <strong>4800 × 6000 px</strong>',
      'Beispiel @ 200 DPI: 8 × 200 = 1600 px, 10 × 200 = 2000 px &rarr; <strong>1600 × 2000 px</strong> (nur Entwurf)',
    ],
    calcOutroHtml:
      'Unser <strong>8x10 Online-Konverter</strong> übernimmt die Berechnung automatisch und exportiert die exakte Leinwand.',
    bestHeading: 'BEST PRACTICES FÜR SCHARFE 8X10 ABZÜGE',
    bestItems: [
      { title: '1. Hochauflösend starten', desc: 'Nutzen Sie das größte Originalbild. Kleine Bilder nicht auf 2400 × 3000 px hochrechnen.' },
      { title: '2. Zuschnitt kontrollieren', desc: '3:2-Fotos passen nicht exakt auf 4:5 — wählen Sie den Ausschnitt selbst.' },
      { title: '3. Mit 300 DPI exportieren', desc: '2400 × 3000 px ist ideal für Rahmen, Urkunden und Porträts.' },
      { title: '4. JPG Maximalqualität', desc: '100 % JPEG-Qualität für Labore oder verlustfreies PNG wählen.' },
      { title: '5. Privatsphäre wahren', desc: '100 % Browser-Verarbeitung — Ihre Fotos verlassen Ihr Gerät nie.' },
      { title: '6. Beschnitt für randlos', desc: 'Für randlosen Labordruck 2475 × 3075 px mit 0,125″ Beschnitt nutzen.' },
    ],
    ctaEyebrow: 'BEREIT ZUM SKALIEREN?',
    ctaHeadingPrefix: 'BILD KONVERTIEREN IN ',
    ctaHeadingHighlight: '8X10 FOTOFORMAT',
    ctaButton: '8X10 KONVERTER STARTEN',
  },

  pt: {
    seo: {
      title: 'Conversor de Tamanho Foto 8x10 — 2400x3000 px @ 300 DPI (20x25 cm em pixels) | 4x6photosize',
      description:
        'Conversor gratuito de tamanho de foto 8x10 (20x25 cm). Obtenha medidas exatas de 8x10 polegadas em cm (20,32 × 25,40 cm), mm (203,2 × 254,0 mm) e pixels (2400 × 3000 px @ 300 DPI). 100% privado no navegador, sem envio ao servidor. Ideal para quadros, diplomas e retratos.',
      ogTitle: 'Conversor de Tamanho Foto 8x10 — 2400x3000 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Conversor online gratuito de tamanho de foto 8x10. Medidas em cm, mm e pixels (2400 × 3000 px @ 300 DPI). 100% privado no navegador.',
      twitterTitle: 'Conversor de Tamanho Foto 8x10 — 2400x3000 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Conversor online gratuito de tamanho de foto 8x10. Medidas em cm, mm e pixels (2400 × 3000 px @ 300 DPI). 100% privado no navegador.',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (Qualidade de Laboratório)', px: '2400 × 3000 px', quality: 'Alta resolução padrão para molduras, Walgreens, CVS, Shutterfly' },
      { ppi: '300 DPI + 0,125" Sangria', px: '2475 × 3075 px', quality: 'Corte sem bordas brancas em laboratório (8,25 × 10,25")' },
      { ppi: '600 DPI (Fine Art Giclée)', px: '4800 × 6000 px', quality: 'Impressões de galeria e museu em ultra-alta definição' },
      { ppi: '200 DPI (Rascunho Bom)', px: '1600 × 2000 px', quality: 'Nitidez aceitável para impressoras jato de tinta domésticas' },
      { ppi: '150 DPI (Limite Mínimo)', px: '1200 × 1500 px', quality: 'Resolução mínima aceitável para quadros de parede' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0.67)', area: '24.0 sq in', comp: '8x10 é 3,33× maior em área que 4x6' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0.71)', area: '35.0 sq in', comp: '8x10 é 2,28× maior em área que 5x7' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0.80)', area: '80.0 sq in', comp: 'Seleção atual (padrão de quadros de parede)' },
    ],
    specEyebrow: 'ESPECIFICAÇÕES DIMENSIONAIS',
    specHeading: 'QUAL É O TAMANHO DE FOTO 8X10 EM PIXELS?',
    specIntroHtml:
      'Uma cópia fotográfica padrão 8x10 mede <strong>8,0 &times; 10,0 polegadas</strong> (ou <strong>203,2 &times; 254,0 mm</strong> / <strong>20,32 &times; 25,4 cm</strong>). Na resolução comercial padrão (<strong>300 DPI</strong>), uma foto horizontal 10x8 exige <strong>3000 &times; 2400 pixels</strong> e um retrato vertical 8x10 exige <strong>2400 &times; 3000 pixels</strong>.',
    matrix: {
      inchesLabel: 'POLEGADAS:',
      inchesVal: '8.00 × 10.00 in',
      mmLabel: 'MILÍMETROS:',
      mmVal: '203.2 × 254.0 mm',
      cmLabel: 'CENTÍMETROS:',
      cmVal: '20.32 × 25.40 cm',
      ratioLabel: 'PROPORÇÃO:',
      ratioVal: '4:5 (1 : 1.25)',
      areaLabel: 'ÁREA:',
      areaVal: '80.00 pol² (516.1 cm²)',
    },
    cropTrapHeading: 'A ARMADILHA DO CORTE 8X10: POR QUE FOTOS DE CÂMERA SÃO CORTADAS',
    cropTrapP1Html:
      'Câmeras digitais padrão fotografam na <strong>proporção 3:2</strong> (1,50:1). Mas o formato 8x10 tem uma <strong>proporção 4:5</strong> bem mais quadrada (1:1,25; 5:4 na horizontal). Ao encaixar uma foto 3:2 em 8x10, <strong>16,7% da largura da imagem precisa ser cortada</strong>!',
    cropTrapP2Html:
      'Se você deixar um quiosque automático cortar a foto, cabeças, braços ou paisagens podem ser cortados. Com o nosso <strong>Estúdio 8x10</strong>, você arrasta a caixa de corte visualmente ou escolhe <em>"Ajustar com Borda"</em> para manter a foto inteira.',
    resEyebrow: 'REFERÊNCIAS DE RESOLUÇÃO',
    resHeading: 'RESOLUÇÕES 8X10 EM VÁRIOS DPIS',
    scaleHeading: 'COMPARAÇÃO DE ESCALA: 4X6 vs 5X7 vs 8X10',
    comparePrompt: 'Quer ver dimensões e diferença de área lado a lado?',
    compareCta: 'COMPARAR TAMANHOS →',
    guideBadge: 'GUIA DE TAMANHO FOTO 8X10',
    guideHeadingPrefix: 'TUDO O QUE VOCÊ PRECISA SABER SOBRE ',
    guideHeadingHighlight: 'TAMANHO FOTO 8X10',
    guideP1:
      'O tamanho de foto 8x10 (20x25 cm) é o padrão para quadros de parede, retratos formais, diplomas e impressões emolduradas. Este guia completo traz todas as medidas em cm, mm e pixels, além de explicar como usar nosso conversor gratuito de tamanho foto 8x10 online.',
    guideP2:
      'Maior que fotos 4x6 e 5x7, o formato 8x10 chama atenção na parede. Por sua área maior, resolução e enquadramento fazem toda a diferença: uma imagem com poucos pixels fica borrada ao ser emoldurada. Preparar o arquivo em 2400 × 3000 px garante resultados nítidos em qualquer laboratório.',
    whatIsHeading: 'O QUE É O TAMANHO DE FOTO 8X10?',
    whatIsP1Html:
      'Uma <strong>foto 8x10</strong> padrão mede exatamente <strong>8,0 × 10,0 polegadas</strong>, equivalente a <strong>20,32 × 25,40 cm</strong> ou <strong>203,2 × 254,0 mm</strong>. Sua proporção é <strong>4:5 (1:1,25)</strong>.',
    whatIsP2:
      'É o formato clássico para molduras de galeria, porta-diplomas, quadros decorativos e retratos de estúdio.',
    whatIsTable: [
      { label: 'Imperial (polegadas)', value: '8.00 × 10.00 in', colorClass: 'text-[#FFC000]' },
      { label: 'Métrico (centímetros)', value: '20.32 × 25.40 cm', colorClass: 'text-[#29ABE2]' },
      { label: 'Métrico (milímetros)', value: '203.2 × 254.0 mm', colorClass: 'text-[#29ABE2]' },
      { label: 'Pixels @ 300 DPI', value: '2400 × 3000 px', colorClass: 'text-white' },
      { label: 'Proporção', value: '4:5 (1 : 1.25)', colorClass: 'text-white' },
    ],
    pixelsHeading: 'TAMANHO DE FOTO 8X10 POLEGADAS EM PIXELS',
    pixelsIntroHtml:
      'As dimensões digitais dependem da resolução de impressão (DPI/PPI). A 300 DPI de laboratório, o padrão para <strong>foto 8x10 em pixels</strong> é:',
    pixelsList: [
      { label: '300 DPI (Qualidade padrão)', value: '2400 × 3000 px', colorClass: 'text-[#FFC000]' },
      { label: '300 DPI + 0,125″ Sangria (Sem bordas)', value: '2475 × 3075 px', colorClass: 'text-[#29ABE2]' },
      { label: '600 DPI (Fine-Art / Giclée)', value: '4800 × 6000 px', colorClass: 'text-white' },
      { label: '200 DPI (Rascunho jato de tinta)', value: '1600 × 2000 px', colorClass: 'text-[#7D7D7D]' },
      { label: '150 DPI (Limite mínimo)', value: '1200 × 1500 px', colorClass: 'text-[#7D7D7D]' },
    ],
    pixelsOutroHtml:
      'Se enviar poucos pixels, o quiosque ampliará a imagem e a cópia sairá pixelada. Nosso <strong>conversor de tamanho foto 8x10</strong> ajusta e recorta no tamanho exato antes de imprimir.',
    howToHeading: 'COMO USAR O CONVERSOR DE TAMANHO FOTO 8X10 ONLINE',
    howToSub: 'Grátis • No navegador • Sem envio • Sem cadastro',
    howToSteps: [
      { title: 'Abra a ferramenta online 8x10.', desc: 'Nosso conversor roda 100% no seu navegador — suas fotos nunca saem do dispositivo.' },
      { title: 'Envie sua foto', desc: '(JPEG, PNG ou WEBP) ou arraste e solte na área indicada.' },
      { title: 'Escolha o modo de ajuste.', desc: 'Use "Cortar para Preencher" para impressão sem bordas ou "Ajustar com Borda" para preservar a foto inteira.' },
      { title: 'Defina a resolução.', desc: 'Use 300 DPI (2400 × 3000 px) para laboratório ou 600 DPI (4800 × 6000 px) para fine-art.' },
      { title: 'Ajuste o recorte.', desc: 'Mova a área de corte para manter rostos e detalhes importantes dentro do quadro 4:5.' },
      { title: 'Baixe.', desc: 'Exporte em JPG qualidade máxima (100%) ou PNG sem perdas.' },
    ],
    cmMmHeading: 'TAMANHO FOTO 8X10 EM CM E MM',
    cmMmIntroHtml:
      'Para molduras métricas, é comum precisar do <strong>tamanho 8x10 em cm</strong> ou <strong>mm</strong>. Uma polegada equivale a 25,4 mm:',
    cmMmRows: [
      { label: 'Tamanho foto 8x10 em cm', value: '20.32 × 25.40 cm' },
      { label: 'Tamanho foto 8x10 em mm', value: '203.2 × 254.0 mm' },
      { label: 'Tamanho foto 8x10 em polegadas', value: '8.00 × 10.00 in' },
    ],
    cropWhyHeading: 'POR QUE FOTOS DE CÂMERA SÃO CORTADAS NO 8X10',
    cropWhyP1Html:
      'Câmeras usam <strong>proporção 3:2</strong>, enquanto o papel 8x10 usa <strong>4:5</strong> (5:4 na horizontal). Cerca de 16,7% da largura precisa ser removida no corte direto.',
    cropWhyP2Html:
      'Um <strong>conversor de foto 8x10</strong> dedicado permite controlar o corte ou adicionar borda branca/preta limpa.',
    vsHeading: 'TAMANHO FOTO 8X10 VS OUTRAS CÓPIAS POPULARES',
    vsHeaders: { printSize: 'TAMANHO', inches: 'POLEGADAS', cm: 'CM', pixels300: 'PIXELS @ 300 DPI', bestFor: 'IDEAL PARA' },
    vsRows: [
      { name: 'Foto 4x6', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'Álbuns, cartões-postais, lembranças' },
      { name: 'Foto 5x7', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: 'Porta-retratos, cartões' },
      { name: 'Foto 8x10', inches: '8 × 10 in', cm: '20.32 × 25.40 cm', pixels: '2400 × 3000 px', bestFor: 'Quadros de parede, diplomas, retratos', highlight: true },
    ],
    faqHeading: 'PERGUNTAS FREQUENTES SOBRE TAMANHO FOTO 8X10',
    faqs: [
      {
        q: 'P: Qual é o tamanho de foto 8x10 em pixels?',
        a: 'R: A 300 DPI padrão, é 2400 × 3000 px. Com sangria de 0,125″ sem bordas, é 2475 × 3075 px.',
      },
      {
        q: 'P: Qual é o tamanho de foto 8x10 em cm?',
        a: 'R: 20,32 × 25,40 cm (203,2 × 254,0 mm).',
      },
      {
        q: 'P: Existe um conversor de foto 8x10 online gratuito?',
        a: 'R: Sim. A 4x6photosize oferece um conversor 8x10 gratuito que roda 100% no navegador, sem envio ao servidor.',
      },
      {
        q: 'P: Qual é a proporção de uma foto 8x10?',
        a: 'R: 4:5 (1 : 1,25), ou 5:4 na horizontal.',
      },
      {
        q: 'P: Qual DPI usar para cópias 8x10?',
        a: 'R: Use 300 DPI (2400 × 3000 px) para impressão padrão e 600 DPI (4800 × 6000 px) para fine-art.',
      },
    ],
    labsHeading: 'COMPATIBILIDADE COM LABORATÓRIOS E MOLDURAS 8X10',
    labsIntroHtml:
      'O tamanho 8x10 é padrão em praticamente todos os laboratórios e lojas de molduras. Os arquivos gerados pelo nosso <strong>conversor 8x10</strong> funcionam nativamente em:',
    labsList: [
      { name: 'Walgreens / CVS', desc: 'cópias 8x10 a 300 DPI com ou sem borda.' },
      { name: 'Laboratórios fotográficos', desc: 'retratos 20x25 cm / 8x10 de alta nitidez.' },
      { name: 'Shutterfly / Snapfish', desc: 'pedidos online de cópias 8x10.' },
      { name: 'Lojas de molduras', desc: 'molduras e paspatús padrão 8x10 polegadas.' },
    ],
    labsOutro:
      'Levar um arquivo já pronto em 2400 × 3000 px evita que o quiosque redimensione ou corte sua imagem automaticamente.',
    calcHeading: 'COMO CALCULAR PIXELS 8X10 EM QUALQUER DPI',
    calcIntro: 'Multiplique cada medida em polegadas pelo DPI desejado:',
    calcWidth: 'Largura: 8 polegadas × DPI',
    calcHeight: 'Altura: 10 polegadas × DPI',
    calcExamplesHtml: [
      'Exemplo @ 300 DPI: 8 × 300 = 2400 px, 10 × 300 = 3000 px &rarr; <strong>2400 × 3000 px</strong>',
      'Exemplo @ 600 DPI: 8 × 600 = 4800 px, 10 × 600 = 6000 px &rarr; <strong>4800 × 6000 px</strong>',
      'Exemplo @ 200 DPI: 8 × 200 = 1600 px, 10 × 200 = 2000 px &rarr; <strong>1600 × 2000 px</strong> (rascunho)',
    ],
    calcOutroHtml:
      'Nosso conversor <strong>8x10 online</strong> faz a conta automaticamente e exporta o arquivo exato.',
    bestHeading: 'BOAS PRÁTICAS PARA CÓPIAS 8X10 NÍTIDAS',
    bestItems: [
      { title: '1. Comece em alta resolução', desc: 'Use a maior foto original disponível. Nunca amplie imagens pequenas.' },
      { title: '2. Controle o recorte', desc: 'Fotos 3:2 não batem com 4:5. Escolha o enquadramento manualmente.' },
      { title: '3. Exporte a 300 DPI', desc: '2400 × 3000 px é o ideal para quadros, diplomas e retratos.' },
      { title: '4. JPG qualidade máxima', desc: 'Exporte em JPEG 100% ou PNG sem perdas.' },
      { title: '5. Mantenha a privacidade', desc: '100% no navegador — suas fotos nunca saem do dispositivo.' },
      { title: '6. Adicione sangria sem bordas', desc: 'Para impressão sem bordas, use 2475 × 3075 px com 0,125″ de sangria.' },
    ],
    ctaEyebrow: 'PRONTO PARA REDIMENSIONAR?',
    ctaHeadingPrefix: 'CONVERTA SUA IMAGEM PARA ',
    ctaHeadingHighlight: 'TAMANHO FOTO 8X10',
    ctaButton: 'USAR CONVERSOR 8X10',
  },

  ko: {
    seo: {
      title: '8x10 사진 크기 변환기 — 2400x3000 px @ 300 DPI (8x10 인치 픽셀·cm 변환) | 4x6photosize',
      description:
        '무료 온라인 8x10 사진 크기 변환 및 자르기 도구. 정확한 8x10인치 cm(20.32 × 25.40 cm), mm(203.2 × 254.0 mm), 픽셀(2400 × 3000 px @ 300 DPI) 지원. 서버 업로드 없이 브라우저에서 100% 안전하게 처리됩니다. 액자, 벽걸이, 상장, 인물 사진에 최적화.',
      ogTitle: '8x10 사진 크기 변환기 — 2400x3000 px @ 300 DPI | 4x6photosize',
      ogDescription:
        '무료 온라인 8x10 사진 크기 변환기. cm, mm, 픽셀(2400 × 3000 px @ 300 DPI)로 즉시 변환. 100% 브라우저 로컬 처리.',
      twitterTitle: '8x10 사진 크기 변환기 — 2400x3000 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        '무료 온라인 8x10 사진 크기 변환기. cm, mm, 픽셀(2400 × 3000 px @ 300 DPI)로 즉시 변환. 100% 브라우저 로컬 처리.',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (상업 현상소 표준)', px: '2400 × 3000 px', quality: '액자, Walgreens, CVS, Shutterfly 표준 고화질' },
      { ppi: '300 DPI + 0.125" 재단 여백', px: '2475 × 3075 px', quality: '흰 테두리 없는 전면 무테 인화 규격 (8.25 × 10.25")' },
      { ppi: '600 DPI (파인아트 Giclée)', px: '4800 × 6000 px', quality: '갤러리 및 박물관 아카이브용 초고해상도 인화' },
      { ppi: '200 DPI (가정용 양호)', px: '1600 × 2000 px', quality: '가정용 대형 잉크젯 프린터에서 무난한 선명도' },
      { ppi: '150 DPI (최소 기준)', px: '1200 × 1500 px', quality: '벽걸이 감상용 최소 권장 해상도' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0.67)', area: '24.0 sq in', comp: '8x10은 4x6보다 면적이 3.33배 큼' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0.71)', area: '35.0 sq in', comp: '8x10은 5x7보다 면적이 2.28배 큼' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0.80)', area: '80.0 sq in', comp: '현재 선택 (갤러리 벽걸이 표준)' },
    ],
    specEyebrow: '규격 및 치수 사양',
    specHeading: '8X10 사진 크기는 몇 픽셀인가요?',
    specIntroHtml:
      '표준 8x10 사진 인화의 물리적 크기는 <strong>8.0 &times; 10.0 인치</strong>(<strong>203.2 &times; 254.0 mm</strong> / <strong>20.32 &times; 25.4 cm</strong>)입니다. 상업 인화 표준 해상도(<strong>300 DPI</strong>) 기준으로 가로형 10x8 사진은 <strong>3000 &times; 2400 픽셀</strong>, 세로형 8x10 인물 사진은 <strong>2400 &times; 3000 픽셀</strong>이 필요합니다.',
    matrix: {
      inchesLabel: '인치:',
      inchesVal: '8.00 × 10.00 in',
      mmLabel: '밀리미터:',
      mmVal: '203.2 × 254.0 mm',
      cmLabel: '센티미터:',
      cmVal: '20.32 × 25.40 cm',
      ratioLabel: '종횡비:',
      ratioVal: '4:5 (1 : 1.25)',
      areaLabel: '면적:',
      areaVal: '80.00 sq in (516.1 cm²)',
    },
    cropTrapHeading: '8X10 크롭 함정: 카메라 사진이 잘리는 이유',
    cropTrapP1Html:
      '일반 디지털 카메라는 <strong>3:2 비율</strong>(1.50:1)로 촬영하지만, 8x10은 훨씬 정사각형에 가까운 <strong>4:5 비율</strong>(1:1.25, 가로는 5:4)을 사용합니다. 3:2 사진을 8x10 액자에 맞추려면 <strong>이미지 가로 폭의 16.7%가 잘려 나가야 합니다</strong>!',
    cropTrapP2Html:
      '무인 사진 키오스크의 자동 자르기에 맡기면 머리, 팔 또는 배경이 잘리는 경우가 많습니다. <strong>8x10 스튜디오</strong>를 사용하면 자르기 영역을 직접 드래그해 원하는 부분을 보존하거나, <em>"테두리 맞춤"</em>으로 전체 사진을 깔끔한 여백과 함께 넣을 수 있습니다.',
    resEyebrow: '해상도 기준표',
    resHeading: 'DPI별 8X10 해상도 안내',
    scaleHeading: '크기 비교: 4X6 vs 5X7 vs 8X10',
    comparePrompt: '치수와 면적 차이를 나란히 비교해 보시겠어요?',
    compareCta: '크기 비교하기 →',
    guideBadge: '8X10 사진 크기 가이드',
    guideHeadingPrefix: '',
    guideHeadingHighlight: '8X10 사진 크기',
    guideP1:
      '8x10 사진 크기는 갤러리 벽걸이 액자, 공식 인물 사진, 상장 및 액자 인화의 표준입니다. cm, mm 치수부터 300 DPI 기준 정확한 픽셀 수까지 모든 인쇄 사양과 무료 온라인 변환기 사용법을 한눈에 확인하세요.',
    guideP2:
      '4x6이나 5x7보다 훨씬 큰 8x10 사진은 벽이나 책상에서 시선을 사로잡습니다. 면적이 넓은 만큼 해상도와 크롭이 더욱 중요하며, 픽셀이 부족하면 액자에 넣었을 때 흐릿하게 보입니다. 미리 2400 × 3000 px로 준비하면 어느 현상소에서도 선명하고 일정한 결과물을 얻을 수 있습니다.',
    whatIsHeading: '8X10 사진 크기란?',
    whatIsP1Html:
      '표준 <strong>8x10 사진</strong>은 정확히 <strong>8.0 × 10.0 인치</strong>입니다. 미터법으로는 <strong>20.32 × 25.40 cm</strong> 또는 <strong>203.2 × 254.0 mm</strong>이며, 비율은 <strong>4:5(1:1.25)</strong>입니다.',
    whatIsP2:
      '갤러리 액자, 상장 액자, 벽면 아트 및 인물 사진의 대표 규격으로 거의 모든 사진관과 액자점에서 표준 지원합니다.',
    whatIsTable: [
      { label: '인치 (Imperial)', value: '8.00 × 10.00 in', colorClass: 'text-[#FFC000]' },
      { label: '센티미터 (cm)', value: '20.32 × 25.40 cm', colorClass: 'text-[#29ABE2]' },
      { label: '밀리미터 (mm)', value: '203.2 × 254.0 mm', colorClass: 'text-[#29ABE2]' },
      { label: '픽셀 @ 300 DPI', value: '2400 × 3000 px', colorClass: 'text-white' },
      { label: '종횡비', value: '4:5 (1 : 1.25)', colorClass: 'text-white' },
    ],
    pixelsHeading: '8X10 인치 사진의 픽셀 크기',
    pixelsIntroHtml:
      '디지털 사진의 픽셀 수는 인쇄 해상도(DPI/PPI)에 따라 달라집니다. 현상소 품질인 300 DPI 기준 <strong>8x10 픽셀 크기</strong>는 다음과 같습니다:',
    pixelsList: [
      { label: '300 DPI (표준 인쇄 품질)', value: '2400 × 3000 px', colorClass: 'text-[#FFC000]' },
      { label: '300 DPI + 0.125″ 여백 (무테 인화)', value: '2475 × 3075 px', colorClass: 'text-[#29ABE2]' },
      { label: '600 DPI (파인아트 / Giclée)', value: '4800 × 6000 px', colorClass: 'text-white' },
      { label: '200 DPI (가정용 잉크젯)', value: '1600 × 2000 px', colorClass: 'text-[#7D7D7D]' },
      { label: '150 DPI (최소 기준선)', value: '1200 × 1500 px', colorClass: 'text-[#7D7D7D]' },
    ],
    pixelsOutroHtml:
      '픽셀이 부족한 사진을 올리면 키오스크가 강제로 확대해 흐려집니다. <strong>8x10 사진 크기 변환기</strong>로 인화 전에 정확한 픽셀로 맞춰보세요.',
    howToHeading: '온라인 8X10 사진 크기 변환기 사용 방법',
    howToSub: '무료 • 브라우저 실행 • 서버 업로드 없음 • 가입 불필요',
    howToSteps: [
      { title: '온라인 8x10 사진 크기 도구를 엽니다.', desc: '100% 브라우저 내에서 실행되므로 이미지가 기기 밖으로 전송되지 않습니다.' },
      { title: '사진 업로드', desc: '(JPEG, PNG, WEBP) 또는 드래그 앤 드롭으로 이미지를 넣습니다.' },
      { title: '맞춤 모드 선택.', desc: '무테 인화는 "채우기 자르기", 전체 사진 보존은 "테두리 맞춤"을 선택하세요.' },
      { title: '해상도 설정.', desc: '일반 현상소는 300 DPI(2400 × 3000 px), 전시용은 600 DPI(4800 × 6000 px)를 선택합니다.' },
      { title: '자르기 위치 조정.', desc: '3:2 카메라 사진을 4:5에 맞출 때 얼굴이나 주요 피사체가 잘리지 않도록 위치를 조정하세요.' },
      { title: '다운로드.', desc: '최고 화질 JPG(100%) 또는 무손실 PNG로 저장하여 바로 인화하세요.' },
    ],
    cmMmHeading: '8X10 사진 크기 CM 및 MM 변환',
    cmMmIntroHtml:
      '미터법 액자에 맞추려면 <strong>8x10 cm</strong> 또는 <strong>mm</strong> 치수가 필요합니다. 1인치는 정확히 25.4 mm입니다:',
    cmMmRows: [
      { label: '8x10 사진 크기 (cm)', value: '20.32 × 25.40 cm' },
      { label: '8x10 사진 크기 (mm)', value: '203.2 × 254.0 mm' },
      { label: '8x10 사진 크기 (인치)', value: '8.00 × 10.00 in' },
    ],
    cropWhyHeading: '카메라 사진이 8X10에서 잘리는 이유',
    cropWhyP1Html:
      '카메라는 <strong>3:2 비율</strong>로 촬영하지만 8x10 인화지는 <strong>4:5 비율</strong>(가로 5:4)입니다. 그대로 인화하면 가로 약 16.7%가 잘리게 됩니다.',
    cropWhyP2Html:
      '전용 <strong>8x10 변환기</strong>를 사용하면 직접 구도를 정하거나 깔끔한 여백을 추가해 원본 픽셀을 모두 지킬 수 있습니다.',
    vsHeading: '8X10 사진 크기 vs 기타 인기 인화 규격',
    vsHeaders: { printSize: '인화 크기', inches: '인치', cm: 'CM', pixels300: '픽셀 @ 300 DPI', bestFor: '추천 용도' },
    vsRows: [
      { name: '4x6 사진', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: '스냅 사진, 앨범, 엽서' },
      { name: '5x7 사진', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: '탁상 액자, 인사 카드' },
      { name: '8x10 사진', inches: '8 × 10 in', cm: '20.32 × 25.40 cm', pixels: '2400 × 3000 px', bestFor: '벽걸이 아트, 상장, 인물 사진', highlight: true },
    ],
    faqHeading: '8X10 사진 크기 자주 묻는 질문',
    faqs: [
      {
        q: 'Q: 8x10 사진 크기는 몇 픽셀인가요?',
        a: 'A: 표준 300 DPI 기준 2400 × 3000 px입니다. 무테 인화용 0.125″ 여백 포함 시 2475 × 3075 px입니다.',
      },
      {
        q: 'Q: 8x10 사진 크기는 몇 cm인가요?',
        a: 'A: 20.32 × 25.40 cm(203.2 × 254.0 mm)입니다.',
      },
      {
        q: 'Q: 무료 온라인 8x10 사진 크기 변환기가 있나요?',
        a: 'A: 네, 4x6photosize에서 서버 업로드 없이 브라우저에서 100% 동작하는 무료 8x10 변환기를 제공합니다.',
      },
      {
        q: 'Q: 8x10 사진의 종횡비는 얼마인가요?',
        a: 'A: 세로 4:5(1 : 1.25), 가로 5:4입니다.',
      },
      {
        q: 'Q: 8x10 인화에는 몇 DPI를 사용해야 하나요?',
        a: 'A: 일반 현상소는 300 DPI(2400 × 3000 px), 파인아트 출력은 600 DPI(4800 × 6000 px)를 권장합니다.',
      },
    ],
    labsHeading: '8X10 현상소 및 액자 호환성',
    labsIntroHtml:
      '8x10은 거의 모든 사진 현상소와 액자점의 표준 규격입니다. <strong>8x10 변환기</strong>로 만든 파일은 다음에서 바로 사용할 수 있습니다:',
    labsList: [
      { name: 'Walgreens / CVS', desc: '300 DPI 무테/유테 8x10 인화.' },
      { name: '사진 현상소', desc: '고화질 8x10 인물 및 기념 사진.' },
      { name: 'Shutterfly / Snapfish', desc: '온라인 8x10 사진 주문.' },
      { name: '액자 전문점', desc: '표준 8x10인치(20x25cm) 액자 및 매트.' },
    ],
    labsOutro:
      '미리 2400 × 3000 px로 맞춘 파일을 가져가면 키오스크의 임의 리사이징으로 인한 화질 저하를 방지할 수 있습니다.',
    calcHeading: '원하는 DPI의 8X10 픽셀 계산법',
    calcIntro: '각 인치 치수에 원하는 DPI를 곱하면 픽셀 크기를 구할 수 있습니다:',
    calcWidth: '가로: 8 인치 × DPI',
    calcHeight: '세로: 10 인치 × DPI',
    calcExamplesHtml: [
      '300 DPI 예시: 8 × 300 = 2400 px, 10 × 300 = 3000 px &rarr; <strong>2400 × 3000 px</strong>',
      '600 DPI 예시: 8 × 600 = 4800 px, 10 × 600 = 6000 px &rarr; <strong>4800 × 6000 px</strong>',
      '200 DPI 예시: 8 × 200 = 1600 px, 10 × 200 = 2000 px &rarr; <strong>1600 × 2000 px</strong> (초안용)',
    ],
    calcOutroHtml:
      '<strong>온라인 8x10 변환기</strong>가 자동으로 계산하여 정확한 캔버스를 내보내 드립니다.',
    bestHeading: '선명한 8X10 인화를 위한 모범 사례',
    bestItems: [
      { title: '1. 고해상도 원본 사용', desc: '가장 큰 원본 이미지를 사용하세요. 작은 이미지를 2400 × 3000 px로 강제 확대하지 마세요.' },
      { title: '2. 크롭 직접 제어', desc: '3:2 카메라 사진은 4:5와 다르므로 피사체가 잘리지 않게 직접 맞추세요.' },
      { title: '3. 300 DPI로 내보내기', desc: '2400 × 3000 px는 액자, 상장, 인물 사진의 최적 규격입니다.' },
      { title: '4. 최고 화질 JPG 사용', desc: '100% JPEG 품질 또는 무손실 PNG로 저장하세요.' },
      { title: '5. 개인정보 보호', desc: '100% 브라우저 처리로 가족 사진이 기기 외부로 나가지 않습니다.' },
      { title: '6. 무테 인화 시 여백 추가', desc: '전면 무테 인화에는 0.125″ 재단 여백이 포함된 2475 × 3075 px를 사용하세요.' },
    ],
    ctaEyebrow: '크기 변환을 시작할까요?',
    ctaHeadingPrefix: '이미지를 ',
    ctaHeadingHighlight: '8X10 사진 크기로 변환',
    ctaButton: '8X10 사진 크기 변환기 사용',
  },

  it: {
    seo: {
      title: 'Convertitore Formato Foto 8x10 — 2400x3000 px @ 300 DPI (20x25 cm in pixel) | 4x6photosize',
      description:
        'Convertitore gratuito di formato foto 8x10 (20x25 cm). Ottieni le dimensioni esatte di 8x10 pollici in cm (20,32 × 25,40 cm), mm (203,2 × 254,0 mm) e pixel (2400 × 3000 px a 300 DPI). 100% privato nel browser, senza caricamento su server. Ideale per cornici, diplomi e ritratti.',
      ogTitle: 'Convertitore Formato Foto 8x10 — 2400x3000 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Convertitore online gratuito per formato foto 8x10. Misure in cm, mm e pixel (2400 × 3000 px @ 300 DPI). 100% privato nel browser.',
      twitterTitle: 'Convertitore Formato Foto 8x10 — 2400x3000 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Convertitore online gratuito per formato foto 8x10. Misure in cm, mm e pixel (2400 × 3000 px @ 300 DPI). 100% privato nel browser.',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (Qualità Laboratorio)', px: '2400 × 3000 px', quality: 'Alta risoluzione standard per cornici, Walgreens, CVS, Shutterfly' },
      { ppi: '300 DPI + 0,125" Abbondanza', px: '2475 × 3075 px', quality: 'Taglio al vivo senza bordi bianchi (8,25 × 10,25")' },
      { ppi: '600 DPI (Fine Art Giclée)', px: '4800 × 6000 px', quality: 'Stampe da galleria e museo ad altissima definizione' },
      { ppi: '200 DPI (Bozza Buona)', px: '1600 × 2000 px', quality: 'Nitidezza accettabile per stampanti inkjet domestiche' },
      { ppi: '150 DPI (Soglia Minima)', px: '1200 × 1500 px', quality: 'Risoluzione minima accettabile per quadri da parete' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0.67)', area: '24.0 sq in', comp: '8x10 ha una superficie 3,33× maggiore del 4x6' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0.71)', area: '35.0 sq in', comp: '8x10 ha una superficie 2,28× maggiore del 5x7' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0.80)', area: '80.0 sq in', comp: 'Selezione attuale (standard quadri da parete)' },
    ],
    specEyebrow: 'SPECIFICHE DIMENSIONALI',
    specHeading: 'QUANTO MISURA IL FORMATO FOTO 8X10 IN PIXEL?',
    specIntroHtml:
      'Una stampa fotografica standard 8x10 misura <strong>8,0 &times; 10,0 pollici</strong> (ovvero <strong>203,2 &times; 254,0 mm</strong> / <strong>20,32 &times; 25,4 cm</strong>). Alla risoluzione di stampa commerciale standard (<strong>300 DPI</strong>), una foto orizzontale 10x8 richiede <strong>3000 &times; 2400 pixel</strong> e un ritratto verticale 8x10 richiede <strong>2400 &times; 3000 pixel</strong>.',
    matrix: {
      inchesLabel: 'POLLICI:',
      inchesVal: '8.00 × 10.00 in',
      mmLabel: 'MILLIMETRI:',
      mmVal: '203.2 × 254.0 mm',
      cmLabel: 'CENTIMETRI:',
      cmVal: '20.32 × 25.40 cm',
      ratioLabel: 'PROPORZIONI:',
      ratioVal: '4:5 (1 : 1.25)',
      areaLabel: 'SUPERFICIE:',
      areaVal: '80.00 poll² (516.1 cm²)',
    },
    cropTrapHeading: 'LA TRAPPOLA DEL RITAGLIO 8X10: PERCHÉ LE FOTO VENGONO TAGLIATE',
    cropTrapP1Html:
      'Le fotocamere digitali standard scattano in <strong>rapporto 3:2</strong> (1,50:1). Ma l’8x10 ha un <strong>rapporto 4:5</strong> molto più quadrato (1:1,25; 5:4 in orizzontale). Adattando uno scatto 3:2 a una cornice 8x10, <strong>il 16,7% della larghezza dell’immagine viene tagliato</strong>!',
    cropTrapP2Html:
      'Se lasci che un chiosco automatico ritagli la foto, teste, braccia o paesaggi rischiano di essere tagliati. Con il nostro <strong>Studio 8x10</strong> puoi trascinare visivamente il riquadro di ritaglio o scegliere <em>"Adatta con Bordo"</em> per conservare l’intera immagine.',
    resEyebrow: 'RIFERIMENTI DI RISOLUZIONE',
    resHeading: 'RISOLUZIONI 8X10 A VARI DPI',
    scaleHeading: 'CONFRONTO DI SCALA: 4X6 vs 5X7 vs 8X10',
    comparePrompt: 'Vuoi vedere dimensioni e differenza di area fianco a fianco?',
    compareCta: 'CONFRONTA FORMATI →',
    guideBadge: 'RISORSA FORMATO FOTO 8X10',
    guideHeadingPrefix: 'TUTTO QUELLO CHE C’È DA SAPERE SUL ',
    guideHeadingHighlight: 'FORMATO FOTO 8X10',
    guideP1:
      'Il formato foto 8x10 (20x25 cm) è lo standard per quadri da parete, ritratti formali, diplomi e stampe incorniciate. Questa guida completa illustra tutte le misure in cm, mm e pixel e spiega come usare il nostro convertitore gratuito online.',
    guideP2:
      'Più grande dei formati 4x6 e 5x7, l’8x10 attira subito l’attenzione sulla parete. Data l’ampia superficie, risoluzione e ritaglio sono fondamentali: un’immagine con pochi pixel apparirà sfocata una volta incorniciata. Preparare un file a 2400 × 3000 px assicura risultati nitidi in ogni laboratorio.',
    whatIsHeading: 'COS’È IL FORMATO FOTO 8X10?',
    whatIsP1Html:
      'Una <strong>foto 8x10</strong> standard misura esattamente <strong>8,0 × 10,0 pollici</strong>, cioè <strong>20,32 × 25,40 cm</strong> o <strong>203,2 × 254,0 mm</strong>. Il rapporto d’aspetto è <strong>4:5 (1:1,25)</strong>.',
    whatIsP2:
      'È il formato classico per cornici da galleria, portadiplomi e ritratti da studio, disponibile in quasi tutti i laboratori fotografici.',
    whatIsTable: [
      { label: 'Imperiale (pollici)', value: '8.00 × 10.00 in', colorClass: 'text-[#FFC000]' },
      { label: 'Metrico (centimetri)', value: '20.32 × 25.40 cm', colorClass: 'text-[#29ABE2]' },
      { label: 'Metrico (millimetri)', value: '203.2 × 254.0 mm', colorClass: 'text-[#29ABE2]' },
      { label: 'Pixel @ 300 DPI', value: '2400 × 3000 px', colorClass: 'text-white' },
      { label: 'Rapporto d’aspetto', value: '4:5 (1 : 1.25)', colorClass: 'text-white' },
    ],
    pixelsHeading: 'FORMATO FOTO 8X10 POLLICI IN PIXEL',
    pixelsIntroHtml:
      'Le dimensioni digitali dipendono dalla risoluzione di stampa (DPI/PPI). A 300 DPI da laboratorio, il formato <strong>8x10 in pixel</strong> è:',
    pixelsList: [
      { label: '300 DPI (Qualità di stampa standard)', value: '2400 × 3000 px', colorClass: 'text-[#FFC000]' },
      { label: '300 DPI + 0,125″ Abbondanza (Senza bordi)', value: '2475 × 3075 px', colorClass: 'text-[#29ABE2]' },
      { label: '600 DPI (Fine-Art / Giclée)', value: '4800 × 6000 px', colorClass: 'text-white' },
      { label: '200 DPI (Bozza Inkjet domestica)', value: '1600 × 2000 px', colorClass: 'text-[#7D7D7D]' },
      { label: '150 DPI (Soglia minima)', value: '1200 × 1500 px', colorClass: 'text-[#7D7D7D]' },
    ],
    pixelsOutroHtml:
      'Se carichi pochi pixel, il chiosco ingrandirà la foto rendendola sgranata. Il nostro <strong>convertitore formato foto 8x10</strong> ridimensiona e ritaglia al valore esatto prima della stampa.',
    howToHeading: 'COME USARE IL CONVERTITORE FORMATO FOTO 8X10 ONLINE',
    howToSub: 'Gratuito • Nel browser • Nessun caricamento • Nessun account',
    howToSteps: [
      { title: 'Apri lo strumento online 8x10.', desc: 'Il convertitore funziona interamente nel browser: le immagini non lasciano mai il dispositivo.' },
      { title: 'Carica la tua foto', desc: '(JPEG, PNG o WEBP) oppure trascinala nell’area dedicata.' },
      { title: 'Scegli la modalità di adattamento.', desc: 'Seleziona "Ritaglia per Riempire" senza bordi o "Adatta con Bordo" per conservare tutta la foto.' },
      { title: 'Imposta la risoluzione.', desc: 'Usa 300 DPI (2400 × 3000 px) per stampe da laboratorio o 600 DPI (4800 × 6000 px) per fine-art.' },
      { title: 'Regola il ritaglio.', desc: 'Sposta il riquadro per mantenere volti e dettagli dentro la cornice 4:5.' },
      { title: 'Scarica.', desc: 'Esporta in JPG massima qualità (100%) o PNG senza perdita.' },
    ],
    cmMmHeading: 'FORMATO FOTO 8X10 IN CM E MM',
    cmMmIntroHtml:
      'Per le cornici metriche serve il <strong>formato 8x10 in cm</strong> o <strong>mm</strong>. Un pollice equivale esattamente a 25,4 mm:',
    cmMmRows: [
      { label: 'Formato foto 8x10 in cm', value: '20.32 × 25.40 cm' },
      { label: 'Formato foto 8x10 in mm', value: '203.2 × 254.0 mm' },
      { label: 'Formato foto 8x10 in pollici', value: '8.00 × 10.00 in' },
    ],
    cropWhyHeading: 'PERCHÉ LE FOTO DELLA FOTOCAMERA VENGONO TAGLIATE SU 8X10',
    cropWhyP1Html:
      'Le fotocamere scattano in <strong>3:2</strong>, mentre la carta 8x10 usa il <strong>rapporto 4:5</strong> (5:4 orizzontale). Circa il 16,7% della larghezza viene tagliato.',
    cropWhyP2Html:
      'Un <strong>convertitore 8x10</strong> dedicato ti permette di controllare il taglio o aggiungere un bordo bianco o nero pulito.',
    vsHeading: 'FORMATO FOTO 8X10 VS ALTRE STAMPE POPOLARI',
    vsHeaders: { printSize: 'FORMATO', inches: 'POLLICI', cm: 'CM', pixels300: 'PIXEL @ 300 DPI', bestFor: 'IDEALE PER' },
    vsRows: [
      { name: 'Foto 4x6', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'Album, cartoline, istantanee' },
      { name: 'Foto 5x7', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: 'Cornici da tavolo, biglietti' },
      { name: 'Foto 8x10', inches: '8 × 10 in', cm: '20.32 × 25.40 cm', pixels: '2400 × 3000 px', bestFor: 'Quadri da parete, diplomi, ritratti', highlight: true },
    ],
    faqHeading: 'DOMANDE FREQUENTI SUL FORMATO FOTO 8X10',
    faqs: [
      {
        q: 'D: Quanto misura una foto 8x10 in pixel?',
        a: 'R: A 300 DPI standard misura 2400 × 3000 px. Con abbondanza di 0,125″ senza bordi è 2475 × 3075 px.',
      },
      {
        q: 'D: Quanto misura una foto 8x10 in cm?',
        a: 'R: 20,32 × 25,40 cm (203,2 × 254,0 mm).',
      },
      {
        q: 'D: Esiste un convertitore foto 8x10 gratuito online?',
        a: 'R: Sì. 4x6photosize offre un convertitore 8x10 gratuito che funziona al 100% nel browser senza caricamenti su server.',
      },
      {
        q: 'D: Qual è il rapporto d’aspetto di una foto 8x10?',
        a: 'R: 4:5 (1 : 1,25), oppure 5:4 in orizzontale.',
      },
      {
        q: 'D: Quali DPI usare per le stampe 8x10?',
        a: 'R: Usa 300 DPI (2400 × 3000 px) per stampe standard e 600 DPI (4800 × 6000 px) per fine-art.',
      },
    ],
    labsHeading: 'COMPATIBILITÀ LABORATORI E CORNICI 8X10',
    labsIntroHtml:
      'Il formato 8x10 è uno standard in quasi tutti i laboratori fotografici. I file preparati con il nostro <strong>convertitore 8x10</strong> funzionano nativamente su:',
    labsList: [
      { name: 'Walgreens / CVS', desc: 'stampe 8x10 a 300 DPI, con o senza bordi.' },
      { name: 'Laboratori fotografici', desc: 'ritratti 20x25 cm / 8x10 ad alta nitidezza.' },
      { name: 'Shutterfly / Snapfish', desc: 'ordine online di stampe 8x10.' },
      { name: 'Corniciai locali', desc: 'cornici e passepartout standard 8x10 pollici.' },
    ],
    labsOutro:
      'Portare un file già dimensionato a 2400 × 3000 px evita il ricampionamento automatico del chiosco.',
    calcHeading: 'COME CALCOLARE I PIXEL 8X10 A QUALSIASI DPI',
    calcIntro: 'Moltiplica ogni dimensione in pollici per i DPI desiderati:',
    calcWidth: 'Larghezza: 8 pollici × DPI',
    calcHeight: 'Altezza: 10 pollici × DPI',
    calcExamplesHtml: [
      'Esempio @ 300 DPI: 8 × 300 = 2400 px, 10 × 300 = 3000 px &rarr; <strong>2400 × 3000 px</strong>',
      'Esempio @ 600 DPI: 8 × 600 = 4800 px, 10 × 600 = 6000 px &rarr; <strong>4800 × 6000 px</strong>',
      'Esempio @ 200 DPI: 8 × 200 = 1600 px, 10 × 200 = 2000 px &rarr; <strong>1600 × 2000 px</strong> (solo bozza)',
    ],
    calcOutroHtml:
      'Il nostro convertitore <strong>8x10 online</strong> esegue il calcolo automaticamente ed esporta la tela esatta.',
    bestHeading: 'BUONE PRATICHE PER STAMPE 8X10 NITIDE',
    bestItems: [
      { title: '1. Parti in alta risoluzione', desc: 'Usa il file originale più grande disponibile. Non ingrandire immagini piccole.' },
      { title: '2. Controlla il ritaglio', desc: 'Le foto 3:2 non combaciano con 4:5. Scegli tu l’inquadratura.' },
      { title: '3. Esporta a 300 DPI', desc: '2400 × 3000 px è l’ideale per cornici, diplomi e ritratti.' },
      { title: '4. Usa JPG qualità massima', desc: 'Esporta in JPEG 100% o PNG senza perdita.' },
      { title: '5. Mantieni la privacy', desc: '100% nel browser — le tue foto non lasciano mai il dispositivo.' },
      { title: '6. Aggiungi abbondanza', desc: 'Per stampe al vivo senza bordi usa 2475 × 3075 px con 0,125″ di abbondanza.' },
    ],
    ctaEyebrow: 'PRONTO A RIDIMENSIONARE?',
    ctaHeadingPrefix: 'CONVERTI LA TUA IMMAGINE IN ',
    ctaHeadingHighlight: 'FORMATO FOTO 8X10',
    ctaButton: 'USA CONVERTITORE 8X10',
  },
};
