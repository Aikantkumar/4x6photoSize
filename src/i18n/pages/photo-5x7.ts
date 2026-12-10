import type { Lang } from '../ui';

export interface Photo5x7Copy {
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
  specs: {
    eyebrow: string;
    heading: string;
    introHtml: string;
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
    whyCroppedHeading: string;
    whyCroppedP1Html: string;
    whyCroppedP2Html: string;
    resEyebrow: string;
    resHeading: string;
    compareHeading: string;
    rulerPrompt: string;
    rulerCta: string;
  };
  guide: {
    badge: string;
    headingPrefix: string;
    headingAccent: string;
    intro1: string;
    intro2: string;
    whatIsHeading: string;
    whatIsP1Html: string;
    whatIsP2: string;
    whatIsTable: {
      imperialLabel: string;
      imperialVal: string;
      cmLabel: string;
      cmVal: string;
      mmLabel: string;
      mmVal: string;
      pxLabel: string;
      pxVal: string;
      ratioLabel: string;
      ratioVal: string;
    };
    pixelsHeading: string;
    pixelsIntroHtml: string;
    pixelsList: { label: string; value: string }[];
    pixelsOutroHtml: string;
    howToHeading: string;
    howToSub: string;
    howToSteps: { title: string; body: string }[];
    cmMmHeading: string;
    cmMmIntroHtml: string;
    cmMmRows: { label: string; value: string }[];
    whyCrop2Heading: string;
    whyCrop2P1Html: string;
    whyCrop2P2Html: string;
    tableHeading: string;
    tableHeaders: {
      size: string;
      inches: string;
      cm: string;
      pixels: string;
      bestFor: string;
    };
    tableRows: {
      name: string;
      inches: string;
      cm: string;
      pixels: string;
      bestFor: string;
      highlight?: boolean;
    }[];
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
    bestItems: { title: string; body: string }[];
    ctaEyebrow: string;
    ctaHeadingPrefix: string;
    ctaHeadingAccent: string;
    ctaButton: string;
  };
}

export const dict: Record<Lang, Photo5x7Copy> = {
  en: {
    seo: {
      title: '5x7 Photo Size Converter — 1500x2100 px @ 300 DPI (5x7 inch photo size in pixels) | 4x6photosize',
      description:
        'Free 5x7 photo size converter and resizer. Get exact 5x7 inch photo size in cm (12.70 × 17.78 cm), mm (127.0 × 177.8 mm), and pixels (1500 × 2100 px @ 300 DPI). Online 5x7 photo size converter — private, in-browser, no server upload. Formatted for Walgreens, CVS, Shutterfly frames.',
      ogTitle: '5x7 Photo Size Converter — 1500x2100 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Free online 5x7 photo size converter. 5x7 inch photo size in cm, mm, and pixels. Resize to exact 5x7 print dimensions (1500 × 2100 px @ 300 DPI). 100% private in-browser — no server upload.',
      twitterTitle: '5x7 Photo Size Converter — 1500x2100 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Free online 5x7 photo size converter. 5x7 inch photo size in cm, mm, and pixels. Resize to exact 5x7 print dimensions (1500 × 2100 px @ 300 DPI). 100% private in-browser.',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (Commercial Lab)', px: '1500 × 2100 px', quality: 'Standard high quality for Walgreens, CVS, Shutterfly' },
      { ppi: '300 DPI + 0.125" Bleed', px: '1575 × 2175 px', quality: 'Full-bleed lab cut without white borders (5.25 × 7.25")' },
      { ppi: '600 DPI (Fine Art Giclée)', px: '3000 × 4200 px', quality: 'Ultra high-definition museum archival prints' },
      { ppi: '200 DPI (Good Draft)', px: '1000 × 1400 px', quality: 'Acceptable sharpness for home inkjets' },
      { ppi: '150 DPI (Minimum Threshold)', px: '750 × 1050 px', quality: 'Minimum acceptable viewing resolution' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0.67)', area: '24.0 sq in', comp: '5x7 has 45.8% more surface area' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0.71)', area: '35.0 sq in', comp: 'Current selection (Desk & Portrait standard)' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0.80)', area: '80.0 sq in', comp: '8x10 is 2.28× larger in area than 5x7' },
    ],
    specs: {
      eyebrow: 'DIMENSIONAL SPECIFICATIONS',
      heading: 'WHAT IS 5X7 PHOTO SIZE IN PIXELS?',
      introHtml:
        'A standard 5x7 photographic print measures <strong>5.0 &times; 7.0 inches</strong> (or <strong>127.0 &times; 177.8 mm</strong> / <strong>12.7 &times; 17.78 cm</strong>). At standard commercial print resolution (<strong>300 DPI</strong>), a horizontal 7x5 photo is <strong>2100 &times; 1500 pixels</strong>, and a vertical 5x7 portrait is <strong>1500 &times; 2100 pixels</strong>.',
      matrix: {
        inchesLabel: 'INCHES:',
        inchesVal: '5.00 × 7.00 in',
        mmLabel: 'MILLIMETERS:',
        mmVal: '127.0 × 177.8 mm',
        cmLabel: 'CENTIMETERS:',
        cmVal: '12.70 × 17.78 cm',
        ratioLabel: 'ASPECT RATIO:',
        ratioVal: '5:7 (1 : 1.40)',
        areaLabel: 'SURFACE AREA:',
        areaVal: '35.00 sq inches (225.8 cm²)',
      },
      whyCroppedHeading: 'WHY DO PHONE AND DSLR PHOTOS GET CROPPED ON 5X7?',
      whyCroppedP1Html:
        'Neither smartphone cameras (which shoot at <strong>4:3</strong> or 1.33:1) nor standard DSLR/mirrorless cameras (which shoot at <strong>3:2</strong> or 1.50:1) match the <strong>5:7 (1:1.40)</strong> aspect ratio of 5x7 prints (7:5 when rotated to landscape).',
      whyCroppedP2Html:
        'When you send unadjusted camera photos to print at Walgreens or CVS, the automated kiosk software either cuts off parts of your subject or arbitrarily inserts uneven borders. Our studio lets you choose: use <em>"Crop to Fill"</em> with an interactive draggable crop, or use <em>"Fit & Border"</em> to keep 100% of your photo framed in elegant white or black matte.',
      resEyebrow: 'RESOLUTION BENCHMARKS',
      resHeading: '5X7 RESOLUTIONS AT VARIOUS DPIS',
      compareHeading: 'HOW 5X7 COMPARES TO 4X6 & 8X10',
      rulerPrompt: 'Need to measure image dimensions or bounding boxes?',
      rulerCta: 'PIXEL RULER →',
    },
    guide: {
      badge: '5X7 PHOTO SIZE RESOURCE',
      headingPrefix: 'EVERYTHING YOU NEED TO KNOW ABOUT ',
      headingAccent: '5X7 PHOTO SIZE',
      intro1:
        'The 5x7 photo size is one of the most popular portrait print dimensions, widely used for desk frames, greeting cards, and formal portraits. Whether you are searching for 5x7 photo size in cm, 5x7 photo size in mm, or the exact 5x7 inch photo size in pixels, this complete reference guide walks you through every dimension, conversion, and printing specification you need — plus how to use our free 5x7 photo size converter online to resize your images in seconds.',
      intro2:
        'Larger than the standard 4x6 snapshot but more compact than 8x10 wall art, the 5x7 photo strikes an ideal balance between presence and practicality. Retail photo labs and online print services have standardized around the 5x7 photo size for portrait-oriented prints, which means a properly prepared 5x7 file produces consistent, predictable results at Walgreens, CVS, Shutterfly, and local frame shops. Understanding the exact dimensions — in inches, centimeters, millimeters, and pixels — is the first step to making sure your 5x7 prints come out sharp, correctly framed, and ready to display.',
      whatIsHeading: 'WHAT IS 5X7 PHOTO SIZE?',
      whatIsP1Html:
        'A standard <strong>5x7 photo</strong> measures exactly <strong>5.0 × 7.0 inches</strong>. In metric terms, that is <strong>12.70 × 17.78 cm</strong> (<strong>5x7 photo size in cm</strong>) or <strong>127.0 × 177.8 mm</strong> (<strong>5x7 photo size in mm</strong>). The aspect ratio is <strong>5:7 (1:1.40)</strong>, meaning the height is approximately 1.4 times the width.',
      whatIsP2:
        'This is the go-to size for 5x7 photo prints used in desk frames, greeting cards, portraits, and greeting-card-style photo gifts. Because the 5x7 photo size is a standard offering at nearly every photo lab, it remains one of the most requested portrait print formats for family photography and formal sittings.',
      whatIsTable: {
        imperialLabel: 'Imperial (inches)',
        imperialVal: '5.00 × 7.00 in',
        cmLabel: 'Metric (centimeters)',
        cmVal: '12.70 × 17.78 cm',
        mmLabel: 'Metric (millimeters)',
        mmVal: '127.0 × 177.8 mm',
        pxLabel: 'Pixels @ 300 DPI',
        pxVal: '1500 × 2100 px',
        ratioLabel: 'Aspect Ratio',
        ratioVal: '5:7 (1 : 1.40)',
      },
      pixelsHeading: '5X7 INCH PHOTO SIZE IN PIXELS',
      pixelsIntroHtml:
        'Digital photo dimensions depend on print resolution (DPI/PPI). The most common question — <strong>5x7 inch photo size in pixels</strong> — has a standard answer at lab-quality 300 DPI:',
      pixelsList: [
        { label: '300 DPI (Standard Print Quality)', value: '1500 × 2100 px' },
        { label: '300 DPI + 0.125″ Bleed (Borderless Lab)', value: '1575 × 2175 px' },
        { label: '600 DPI (Fine-Art / Giclée)', value: '3000 × 4200 px' },
        { label: '200 DPI (Home Inkjet Draft)', value: '1000 × 1400 px' },
        { label: '150 DPI (Minimum Threshold)', value: '750 × 1050 px' },
      ],
      pixelsOutroHtml:
        'If you upload a photo with too few pixels, the kiosk will upscale it and the 5x7 print will look soft or pixelated. Our <strong>5x7 photo size converter</strong> helps you resize and crop to the exact pixel target before you print, so your 5x7 photo comes out sharp every time.',
      howToHeading: 'HOW TO USE THE 5X7 PHOTO SIZE CONVERTER ONLINE',
      howToSub: 'Free • In-browser • No upload • No account required',
      howToSteps: [
        { title: 'Open the 5x7 photo size online tool.', body: 'Our converter runs entirely in your browser — your images never leave your device.' },
        { title: 'Upload your photo', body: '(JPEG, PNG, or WEBP) or drag and drop an image into the drop zone.' },
        { title: 'Choose your fit mode.', body: 'Select "Crop to Fill" for a borderless 5x7 print, or "Fit & Border" to keep the whole photo with a white letterbox.' },
        { title: 'Set resolution.', body: 'Use 300 DPI for lab-quality prints (1500 × 2100 px), or 600 DPI for fine-art output (3000 × 4200 px).' },
        { title: 'Adjust the crop.', body: 'Slide the crop position so faces and important details stay inside the frame — especially important when converting camera photos to 5x7 (5:7 ratio).' },
        { title: 'Download.', body: 'Export as high-quality JPG (100% max) or lossless PNG, ready for Walgreens, CVS, Shutterfly, or local frames.' },
      ],
      cmMmHeading: '5X7 PHOTO SIZE IN CM AND MM',
      cmMmIntroHtml:
        'Many international users need the <strong>5x7 photo size in cm</strong> or <strong>5x7 photo size in mm</strong> to match metric paper and frame standards. One inch equals exactly 25.4 mm, so:',
      cmMmRows: [
        { label: '5x7 photo size in cm', value: '12.70 × 17.78 cm' },
        { label: '5x7 photo size in mm', value: '127.0 × 177.8 mm' },
        { label: '5x7 photo size in inches', value: '5.00 × 7.00 in' },
      ],
      whyCrop2Heading: 'WHY CAMERA PHOTOS GET CROPPED ON 5X7',
      whyCrop2P1Html:
        'Smartphones capture photos in a <strong>4:3 aspect ratio</strong>, and most DSLR/mirrorless cameras shoot at <strong>3:2</strong>, but 5x7 photo paper uses a <strong>5:7 ratio</strong> (7:5 in landscape). When you send an unadjusted camera photo to a kiosk, the machine either cuts off parts of your subject or inserts uneven borders.',
      whyCrop2P2Html:
        'Using a dedicated <strong>5x7 photo size converter</strong> lets you control the crop yourself instead of letting an automated kiosk decide what gets removed. You can also choose "Fit & Border" to preserve every pixel with a clean white or black matte border around the image.',
      tableHeading: '5X7 PHOTO SIZE VS OTHER POPULAR PRINTS',
      tableHeaders: {
        size: 'PRINT SIZE',
        inches: 'INCHES',
        cm: 'CM',
        pixels: 'PIXELS @ 300 DPI',
        bestFor: 'BEST FOR',
      },
      tableRows: [
        { name: '4x6 Photo', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'Snapshots, albums, postcards' },
        { name: '5x7 Photo', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: 'Desk frames, greeting cards, portraits', highlight: true },
        { name: '8x10 Photo', inches: '8 × 10 in', cm: '20.32 × 25.4 cm', pixels: '2400 × 3000 px', bestFor: 'Wall art, diplomas' },
      ],
      faqHeading: 'FREQUENTLY ASKED QUESTIONS ABOUT 5X7 PHOTO SIZE',
      faqs: [
        {
          q: 'Q: What is 5x7 photo size in pixels?',
          a: 'A: At the standard 300 DPI print resolution, 5x7 photo size in pixels is 1500 × 2100 px. With a 0.125″ bleed for borderless lab printing, it is 1575 × 2175 px.',
        },
        {
          q: 'Q: What is 5x7 photo size in cm?',
          a: 'A: 5x7 photo size in cm is 12.70 × 17.78 cm. In millimeters, that is 127.0 × 177.8 mm.',
        },
        {
          q: 'Q: Is there a free 5x7 photo size converter online?',
          a: 'A: Yes. 4x6photosize offers a free 5x7 photo size online converter that runs 100% in-browser. No images are uploaded to a server, so your photos stay private.',
        },
        {
          q: 'Q: What is the aspect ratio of a 5x7 photo?',
          a: 'A: A 5x7 photo has a 5:7 aspect ratio (1 : 1.40). Phone photos are usually 4:3 and DSLR photos are usually 3:2, which is why they get cropped or bordered when printed at 5x7 unless you resize them first.',
        },
        {
          q: 'Q: What DPI should I use for 5x7 prints?',
          a: 'A: Use 300 DPI for standard retail kiosk prints (1500 × 2100 px). Use 600 DPI (3000 × 4200 px) for fine-art or professional lab output.',
        },
      ],
      labsHeading: 'PRINT LABS & FRAME COMPATIBILITY FOR 5X7',
      labsIntroHtml:
        'The 5x7 photo size is a standard portrait format at virtually every retail photo kiosk and minilab. When you prepare your image with our <strong>5x7 photo size converter</strong>, you are producing output that works natively at:',
      labsList: [
        { name: 'Walgreens', desc: '5x7 prints at 300 DPI, borderless or bordered.' },
        { name: 'CVS', desc: 'same-day 5x7 portrait prints.' },
        { name: 'Shutterfly / Snapfish', desc: 'online 5x7 print ordering.' },
        { name: 'Local frame shops', desc: 'standard 5x7 frame and mat openings.' },
      ],
      labsOutro:
        'Bringing a pre-sized 1500 × 2100 px file means the kiosk does not need to resample or crop your image, which avoids the softness and uneven borders common with on-the-spot kiosk processing.',
      calcHeading: 'HOW TO CALCULATE 5X7 PIXELS AT ANY DPI',
      calcIntro: 'To find the pixel dimensions of a 5x7 photo at any resolution, multiply each inch dimension by the DPI:',
      calcWidth: 'Width: 5 inches × DPI',
      calcHeight: 'Height: 7 inches × DPI',
      calcExamplesHtml: [
        'Example @ 300 DPI: 5 × 300 = 1500 px, 7 × 300 = 2100 px &rarr; <strong>1500 × 2100 px</strong>',
        'Example @ 600 DPI: 5 × 600 = 3000 px, 7 × 600 = 4200 px &rarr; <strong>3000 × 4200 px</strong>',
        'Example @ 200 DPI: 5 × 200 = 1000 px, 7 × 200 = 1400 px &rarr; <strong>1000 × 1400 px</strong> (draft only)',
      ],
      calcOutroHtml:
        'Use this formula whenever you need a custom resolution. Our <strong>5x7 photo size online</strong> converter handles the math for you and exports the exact canvas you need.',
      bestHeading: 'BEST PRACTICES FOR SHARP 5X7 PRINTS',
      bestItems: [
        { title: '1. Start high resolution', body: 'Use the largest original photo you have. Never upscale a tiny image to 1500 × 2100 px and expect lab quality.' },
        { title: '2. Control the crop', body: "Phone (4:3) and DSLR (3:2) photos don't match 5x7 (5:7). Choose your crop so subjects stay inside the frame." },
        { title: '3. Export at 300 DPI', body: '1500 × 2100 px is the sweet spot for Walgreens, CVS, Shutterfly, and frame shops.' },
        { title: '4. Use JPG max quality', body: 'Export at 100% JPEG quality for the cleanest lab-ready file, or PNG for lossless output.' },
        { title: '5. Keep it private', body: 'Our converter runs 100% in-browser — your family photos never leave your device.' },
        { title: '6. Add bleed for borderless', body: 'For full-bleed lab prints, use 1575 × 2175 px with a 0.125″ bleed margin.' },
      ],
      ctaEyebrow: 'READY TO RESIZE?',
      ctaHeadingPrefix: 'CONVERT YOUR IMAGE TO ',
      ctaHeadingAccent: '5X7 PHOTO SIZE',
      ctaButton: 'USE 5X7 PHOTO SIZE CONVERTER',
    },
  },

  es: {
    seo: {
      title: 'Conversor de Tamaño Foto 5x7 — 1500x2100 px @ 300 DPI (5x7 pulgadas en píxeles y cm) | 4x6photosize',
      description:
        'Conversor y redimensionador gratuito de tamaño de foto 5x7 (13x18 cm). Obtén el tamaño exacto de foto 5x7 en cm (12,70 × 17,78 cm), mm (127,0 × 177,8 mm) y píxeles (1500 × 2100 px @ 300 DPI). 100% privado en tu navegador, sin subir archivos.',
      ogTitle: 'Conversor de Tamaño Foto 5x7 — 1500x2100 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Conversor online gratuito de tamaño foto 5x7. Dimensiones exactas en cm, mm y píxeles (1500 × 2100 px @ 300 DPI). 100% privado en el navegador.',
      twitterTitle: 'Conversor de Tamaño Foto 5x7 — 1500x2100 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Conversor online gratuito de tamaño foto 5x7. Dimensiones exactas en cm, mm y píxeles (1500 × 2100 px @ 300 DPI). 100% privado en el navegador.',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (Laboratorio Comercial)', px: '1500 × 2100 px', quality: 'Alta calidad estándar para Walgreens, CVS, Shutterfly' },
      { ppi: '300 DPI + Sangrado 0,125"', px: '1575 × 2175 px', quality: 'Corte sin bordes blancos a sangre completa (5,25 × 7,25")' },
      { ppi: '600 DPI (Bellas Artes Giclée)', px: '3000 × 4200 px', quality: 'Copias de archivo de museo en ultra alta definición' },
      { ppi: '200 DPI (Borrador Bueno)', px: '1000 × 1400 px', quality: 'Nitidez aceptable para impresoras de inyección domésticas' },
      { ppi: '150 DPI (Umbral Mínimo)', px: '750 × 1050 px', quality: 'Resolución mínima aceptable para visualización' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0,67)', area: '24,0 sq in', comp: '5x7 tiene un 45,8% más de área' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0,71)', area: '35,0 sq in', comp: 'Selección actual (Estándar escritorio y retrato)' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0,80)', area: '80,0 sq in', comp: '8x10 es 2,28× más grande en área que 5x7' },
    ],
    specs: {
      eyebrow: 'ESPECIFICACIONES DIMENSIONALES',
      heading: '¿CUÁL ES EL TAMAÑO DE FOTO 5X7 EN PÍXELES?',
      introHtml:
        'Una copia fotográfica estándar de 5x7 mide <strong>5,0 &times; 7,0 pulgadas</strong> (o <strong>127,0 &times; 177,8 mm</strong> / <strong>12,70 &times; 17,78 cm</strong>). A resolución comercial estándar (<strong>300 DPI</strong>), una foto horizontal 7x5 tiene <strong>2100 &times; 1500 píxeles</strong> y un retrato vertical 5x7 tiene <strong>1500 &times; 2100 píxeles</strong>.',
      matrix: {
        inchesLabel: 'PULGADAS:',
        inchesVal: '5.00 × 7.00 in',
        mmLabel: 'MILÍMETROS:',
        mmVal: '127.0 × 177.8 mm',
        cmLabel: 'CENTÍMETROS:',
        cmVal: '12.70 × 17.78 cm',
        ratioLabel: 'PROPORCIÓN:',
        ratioVal: '5:7 (1 : 1.40)',
        areaLabel: 'SUPERFICIE:',
        areaVal: '35,00 sq in (225,8 cm²)',
      },
      whyCroppedHeading: '¿POR QUÉ SE RECORTAN LAS FOTOS DE MÓVIL Y DSLR EN 5X7?',
      whyCroppedP1Html:
        'Ni las cámaras de smartphone (que disparan en <strong>4:3</strong> o 1,33:1) ni las cámaras DSLR/sin espejo estándar (que disparan en <strong>3:2</strong> o 1,50:1) coinciden con la relación de aspecto <strong>5:7 (1:1,40)</strong> de las copias 5x7 (7:5 en horizontal).',
      whyCroppedP2Html:
        'Cuando envías fotos sin ajustar a imprimir en un quiosco, el software automático recorta partes del sujeto o añade bordes desiguales. Nuestro estudio te deja elegir: usa <em>"Recortar para rellenar"</em> con encuadre interactivo, o <em>"Ajustar con borde"</em> para conservar el 100% de tu foto en un elegante marco blanco o negro.',
      resEyebrow: 'REFERENCIAS DE RESOLUCIÓN',
      resHeading: 'RESOLUCIONES 5X7 A DISTINTOS DPI',
      compareHeading: 'CÓMO SE COMPARA 5X7 CON 4X6 Y 8X10',
      rulerPrompt: '¿Necesitas medir dimensiones de imagen o recuadros?',
      rulerCta: 'REGLA DE PÍXELES →',
    },
    guide: {
      badge: 'GUÍA DE TAMAÑO FOTO 5X7',
      headingPrefix: 'TODO LO QUE NECESITAS SABER SOBRE EL ',
      headingAccent: 'TAMAÑO FOTO 5X7',
      intro1:
        'El tamaño de foto 5x7 (conocido en países métricos como 13x18 cm) es una de las dimensiones de retrato más populares para marcos de escritorio, tarjetas de felicitación y retratos formales. Ya sea que busques el tamaño de foto 5x7 en cm, en mm o el tamaño exacto en píxeles, esta guía te explica cada medida y cómo usar nuestro conversor gratuito en segundos.',
      intro2:
        'Más grande que la copia estándar 4x6 pero más compacta que un cuadro 8x10, la foto 5x7 logra el equilibrio ideal entre presencia y practicidad. Los laboratorios fotográficos y servicios online han estandarizado el formato 5x7 para retratos, garantizando resultados uniformes y nítidos en marcos estándar.',
      whatIsHeading: '¿QUÉ ES EL TAMAÑO DE FOTO 5X7?',
      whatIsP1Html:
        'Una <strong>foto 5x7</strong> estándar mide exactamente <strong>5,0 × 7,0 pulgadas</strong>. En sistema métrico equivale a <strong>12,70 × 17,78 cm</strong> (<strong>tamaño foto 5x7 en cm</strong>) o <strong>127,0 × 177,8 mm</strong> (<strong>tamaño foto 5x7 en mm</strong>). Su relación de aspecto es <strong>5:7 (1:1,40)</strong>, es decir, el alto es aproximadamente 1,4 veces el ancho.',
      whatIsP2:
        'Es el formato predilecto para portarretratos de escritorio, tarjetas de felicitación, retratos familiares y regalos fotográficos. Al ser una medida estándar en prácticamente cualquier laboratorio, sigue siendo uno de los formatos más solicitados.',
      whatIsTable: {
        imperialLabel: 'Imperial (pulgadas)',
        imperialVal: '5.00 × 7.00 in',
        cmLabel: 'Métrico (centímetros)',
        cmVal: '12.70 × 17.78 cm',
        mmLabel: 'Métrico (milímetros)',
        mmVal: '127.0 × 177.8 mm',
        pxLabel: 'Píxeles @ 300 DPI',
        pxVal: '1500 × 2100 px',
        ratioLabel: 'Relación de aspecto',
        ratioVal: '5:7 (1 : 1.40)',
      },
      pixelsHeading: 'TAMAÑO DE FOTO 5X7 PULGADAS EN PÍXELES',
      pixelsIntroHtml:
        'Las dimensiones digitales dependen de la resolución de impresión (DPI/PPI). La pregunta más habitual —<strong>tamaño de foto 5x7 en píxeles</strong>— tiene una respuesta estándar a calidad de laboratorio de 300 DPI:',
      pixelsList: [
        { label: '300 DPI (Calidad de Impresión Estándar)', value: '1500 × 2100 px' },
        { label: '300 DPI + Sangrado 0,125″ (Sin bordes)', value: '1575 × 2175 px' },
        { label: '600 DPI (Bellas Artes / Giclée)', value: '3000 × 4200 px' },
        { label: '200 DPI (Borrador Inyección Doméstica)', value: '1000 × 1400 px' },
        { label: '150 DPI (Umbral Mínimo)', value: '750 × 1050 px' },
      ],
      pixelsOutroHtml:
        'Si subes una foto con pocos píxeles, el quiosco la ampliará y la copia 5x7 se verá borrosa o pixelada. Nuestro <strong>conversor de tamaño foto 5x7</strong> te permite redimensionar y recortar al tamaño exacto antes de imprimir.',
      howToHeading: 'CÓMO USAR EL CONVERSOR DE TAMAÑO FOTO 5X7 ONLINE',
      howToSub: 'Gratis • En tu navegador • Sin subidas • Sin registro',
      howToSteps: [
        { title: 'Abre la herramienta online de tamaño foto 5x7.', body: 'Nuestro conversor funciona íntegramente en tu navegador: tus imágenes nunca salen de tu dispositivo.' },
        { title: 'Sube tu foto', body: '(JPEG, PNG o WEBP) o arrastra y suelta la imagen en la zona de carga.' },
        { title: 'Elige el modo de ajuste.', body: 'Selecciona "Recortar para rellenar" para una copia 5x7 sin bordes, o "Ajustar con borde" para conservar toda la foto con marco.' },
        { title: 'Configura la resolución.', body: 'Usa 300 DPI para copias de laboratorio (1500 × 2100 px) o 600 DPI para bellas artes (3000 × 4200 px).' },
        { title: 'Ajusta el encuadre.', body: 'Desliza el recorte para que los rostros y detalles clave queden dentro del marco, especialmente al adaptar fotos de cámara a 5:7.' },
        { title: 'Descarga.', body: 'Exporta en JPG de máxima calidad (100%) o PNG sin pérdida, listo para imprimir o enmarcar.' },
      ],
      cmMmHeading: 'TAMAÑO FOTO 5X7 EN CM Y MM',
      cmMmIntroHtml:
        'Muchos usuarios necesitan el <strong>tamaño foto 5x7 en cm</strong> o en <strong>mm</strong> para coincidir con marcos y papeles métricos. Una pulgada equivale exactamente a 25,4 mm:',
      cmMmRows: [
        { label: 'Tamaño foto 5x7 en cm', value: '12.70 × 17.78 cm' },
        { label: 'Tamaño foto 5x7 en mm', value: '127.0 × 177.8 mm' },
        { label: 'Tamaño foto 5x7 en pulgadas', value: '5.00 × 7.00 in' },
      ],
      whyCrop2Heading: 'POR QUÉ SE RECORTAN LAS FOTOS DE CÁMARA EN 5X7',
      whyCrop2P1Html:
        'Los teléfonos capturan en proporción <strong>4:3</strong> y la mayoría de cámaras DSLR en <strong>3:2</strong>, pero el papel 5x7 usa una proporción <strong>5:7</strong> (7:5 en horizontal). Sin ajuste previo, la máquina recorta el sujeto o añade márgenes desiguales.',
      whyCrop2P2Html:
        'Usar un <strong>conversor de tamaño foto 5x7</strong> dedicado te da control total del recorte en lugar de dejarlo al azar del quiosco, o te permite elegir "Ajustar con borde" para conservar cada píxel.',
      tableHeading: 'TAMAÑO FOTO 5X7 VS OTROS FORMATOS POPULARES',
      tableHeaders: {
        size: 'TAMAÑO',
        inches: 'PULGADAS',
        cm: 'CM',
        pixels: 'PÍXELES @ 300 DPI',
        bestFor: 'IDEAL PARA',
      },
      tableRows: [
        { name: 'Foto 4x6', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'Instantáneas, álbumes, postales' },
        { name: 'Foto 5x7', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: 'Marcos de escritorio, tarjetas, retratos', highlight: true },
        { name: 'Foto 8x10', inches: '8 × 10 in', cm: '20.32 × 25.4 cm', pixels: '2400 × 3000 px', bestFor: 'Cuadros de pared, diplomas' },
      ],
      faqHeading: 'PREGUNTAS FRECUENTES SOBRE EL TAMAÑO FOTO 5X7',
      faqs: [
        {
          q: 'P: ¿Cuál es el tamaño de foto 5x7 en píxeles?',
          a: 'R: A la resolución estándar de impresión de 300 DPI, una foto 5x7 mide 1500 × 2100 px. Con sangrado de 0,125″ para impresión sin bordes, mide 1575 × 2175 px.',
        },
        {
          q: 'P: ¿Cuál es el tamaño de foto 5x7 en cm?',
          a: 'R: El tamaño de foto 5x7 en cm es 12,70 × 17,78 cm (comercialmente redondeado a 13 × 18 cm). En milímetros es 127,0 × 177,8 mm.',
        },
        {
          q: 'P: ¿Existe un conversor online gratuito de tamaño foto 5x7?',
          a: 'R: Sí. 4x6photosize ofrece un conversor online gratuito de tamaño foto 5x7 que funciona 100% en tu navegador. No se sube ninguna imagen a servidores.',
        },
        {
          q: 'P: ¿Cuál es la relación de aspecto de una foto 5x7?',
          a: 'R: Una foto 5x7 tiene una relación de aspecto de 5:7 (1 : 1,40). Las fotos de móvil suelen ser 4:3 y las de DSLR 3:2, por lo que requieren recorte o borde al imprimirse en 5x7.',
        },
        {
          q: 'P: ¿Qué DPI debo usar para copias 5x7?',
          a: 'R: Usa 300 DPI para copias estándar de laboratorio (1500 × 2100 px) y 600 DPI (3000 × 4200 px) para bellas artes o impresión profesional.',
        },
      ],
      labsHeading: 'COMPATIBILIDAD CON LABORATORIOS Y MARCOS 5X7',
      labsIntroHtml:
        'El tamaño 5x7 es un formato estándar de retrato en prácticamente cualquier laboratorio fotográfico. Al preparar tu imagen con nuestro <strong>conversor de tamaño foto 5x7</strong>, obtienes archivos listos para:',
      labsList: [
        { name: 'Walgreens', desc: 'copias 5x7 a 300 DPI, con o sin bordes.' },
        { name: 'CVS', desc: 'copias de retrato 5x7 en el mismo día.' },
        { name: 'Shutterfly / Snapfish', desc: 'pedidos online de impresión 5x7.' },
        { name: 'Tiendas de marcos locales', desc: 'marcos y paspartús estándar 5x7 (13×18 cm).' },
      ],
      labsOutro:
        'Llevar un archivo ya preparado a 1500 × 2100 px evita que el quiosco remuestree o recorte tu foto automáticamente, eliminando la pérdida de nitidez.',
      calcHeading: 'CÓMO CALCULAR PÍXELES DE 5X7 A CUALQUIER DPI',
      calcIntro: 'Para calcular las dimensiones en píxeles de una foto 5x7 a cualquier resolución, multiplica cada pulgada por los DPI:',
      calcWidth: 'Ancho: 5 pulgadas × DPI',
      calcHeight: 'Alto: 7 pulgadas × DPI',
      calcExamplesHtml: [
        'Ejemplo @ 300 DPI: 5 × 300 = 1500 px, 7 × 300 = 2100 px &rarr; <strong>1500 × 2100 px</strong>',
        'Ejemplo @ 600 DPI: 5 × 600 = 3000 px, 7 × 600 = 4200 px &rarr; <strong>3000 × 4200 px</strong>',
        'Ejemplo @ 200 DPI: 5 × 200 = 1000 px, 7 × 200 = 1400 px &rarr; <strong>1000 × 1400 px</strong> (solo borrador)',
      ],
      calcOutroHtml:
        'Usa esta fórmula siempre que necesites una resolución personalizada. Nuestro conversor <strong>5x7 online</strong> hace el cálculo automáticamente y exporta el lienzo exacto.',
      bestHeading: 'BUENAS PRÁCTICAS PARA COPIAS 5X7 NÍTIDAS',
      bestItems: [
        { title: '1. Parte de alta resolución', body: 'Usa la foto original más grande que tengas. Nunca amplíes una imagen pequeña a 1500 × 2100 px esperando calidad de laboratorio.' },
        { title: '2. Controla el recorte', body: 'Las fotos de móvil (4:3) y DSLR (3:2) no coinciden con 5:7. Ajusta el encuadre para no cortar sujetos.' },
        { title: '3. Exporta a 300 DPI', body: '1500 × 2100 px es el punto óptimo para Walgreens, CVS, Shutterfly y tiendas de marcos.' },
        { title: '4. Usa JPG calidad máxima', body: 'Exporta al 100% de calidad JPEG para obtener el archivo más limpio, o en PNG sin pérdida.' },
        { title: '5. Mantén la privacidad', body: 'Nuestro conversor funciona 100% en tu navegador: tus fotos familiares nunca salen de tu dispositivo.' },
        { title: '6. Añade sangrado sin bordes', body: 'Para copias a sangre completa, usa 1575 × 2175 px con margen de sangrado de 0,125″.' },
      ],
      ctaEyebrow: '¿LISTO PARA REDIMENSIONAR?',
      ctaHeadingPrefix: 'CONVIERTE TU IMAGEN A ',
      ctaHeadingAccent: 'TAMAÑO FOTO 5X7',
      ctaButton: 'USAR CONVERSOR DE FOTO 5X7',
    },
  },

  ja: {
    seo: {
      title: '5x7 写真サイズ変換ツール — 1500x2100 px @ 300 DPI (2L判・cm・mm・ピクセル) | 4x6photosize',
      description:
        '無料の5x7写真サイズ変換・リサイズツール。5x7インチの正確なcm (12.70 × 17.78 cm)、mm (127.0 × 177.8 mm)、ピクセル数 (1500 × 2100 px @ 300 DPI) に対応。サーバー送信なしの100%ブラウザ処理でプライバシーも安心。',
      ogTitle: '5x7 写真サイズ変換ツール — 1500x2100 px @ 300 DPI | 4x6photosize',
      ogDescription:
        '無料のオンライン5x7写真サイズ変換。cm・mm・ピクセル単位で正確な5x7プリント寸法 (1500 × 2100 px @ 300 DPI) にリサイズ。100%ローカル処理。',
      twitterTitle: '5x7 写真サイズ変換ツール — 1500x2100 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        '無料のオンライン5x7写真サイズ変換。cm・mm・ピクセル単位で正確な5x7プリント寸法 (1500 × 2100 px @ 300 DPI) にリサイズ。100%ローカル処理。',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (商業ラボ標準)', px: '1500 × 2100 px', quality: '写真店・ネットプリント標準の高画質出力' },
      { ppi: '300 DPI + 0.125" 塗り足し', px: '1575 × 2175 px', quality: '白フチなし全面プリント用断裁サイズ (5.25 × 7.25")' },
      { ppi: '600 DPI (ファインアート / ジクレー)', px: '3000 × 4200 px', quality: '美術館・長期保存向けの超高精細プリント' },
      { ppi: '200 DPI (家庭用インクジェット目安)', px: '1000 × 1400 px', quality: '家庭用プリンターで実用的な鮮明さ' },
      { ppi: '150 DPI (最低許容ライン)', px: '750 × 1050 px', quality: '鑑賞に耐えうる最小限の解像度' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0.67)', area: '24.0 sq in', comp: '5x7は面積が45.8%広い' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0.71)', area: '35.0 sq in', comp: '現在の選択（卓上フレーム・ポートレート標準）' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0.80)', area: '80.0 sq in', comp: '8x10は5x7の2.28倍の面積' },
    ],
    specs: {
      eyebrow: '寸法仕様リファレンス',
      heading: '5X7 写真サイズのピクセル数は？',
      introHtml:
        '標準的な5x7写真プリントのサイズは <strong>5.0 &times; 7.0 インチ</strong>（<strong>127.0 &times; 177.8 mm</strong> / <strong>12.70 &times; 17.78 cm</strong>、日本の2L判にほぼ相当）です。商業印刷標準の <strong>300 DPI</strong> では、横向き（7x5）が <strong>2100 &times; 1500 ピクセル</strong>、縦向き（5x7）が <strong>1500 &times; 2100 ピクセル</strong> になります。',
      matrix: {
        inchesLabel: 'インチ (INCHES):',
        inchesVal: '5.00 × 7.00 in',
        mmLabel: 'ミリメートル (MM):',
        mmVal: '127.0 × 177.8 mm',
        cmLabel: 'センチメートル (CM):',
        cmVal: '12.70 × 17.78 cm',
        ratioLabel: 'アスペクト比:',
        ratioVal: '5:7 (1 : 1.40)',
        areaLabel: '表面積:',
        areaVal: '35.00 sq in (225.8 cm²)',
      },
      whyCroppedHeading: 'スマホや一眼レフの写真が5X7で切れてしまう理由は？',
      whyCroppedP1Html:
        'スマートフォンのカメラ（<strong>4:3</strong> / 1.33:1）も、一般的な一眼レフ・ミラーレスカメラ（<strong>3:2</strong> / 1.50:1）も、5x7プリントのアスペクト比 <strong>5:7 (1:1.40)</strong> とは一致しません。',
      whyCroppedP2Html:
        '比率を調整せずにそのままプリント注文すると、自動トリミングで被写体の端が切れたり、不自然な余白が入ったりします。当スタジオでは、ドラッグで構図を決められる<em>「Crop to Fill（全面切り抜き）」</em>と、写真全体を白・黒マット枠で収める<em>「Fit & Border（余白付き全体表示）」</em>を自由に選べます。',
      resEyebrow: '解像度ベンチマーク',
      resHeading: 'DPI別 5X7 ピクセル解像度一覧',
      compareHeading: '5X7 と 4X6・8X10 の比較',
      rulerPrompt: '画像寸法やバウンディングボックスを計測しますか？',
      rulerCta: 'ピクセル定規 →',
    },
    guide: {
      badge: '5X7 写真サイズガイド',
      headingPrefix: '知っておきたい ',
      headingAccent: '5X7 写真サイズ のすべて',
      intro1:
        '5x7写真サイズは、卓上フォトフレーム、グリーティングカード、フォーマルなポートレートで広く使われる定番のプリント規格です。cm・mm単位の実寸から300 DPIでの正確なピクセル数、さらに無料の5x7写真サイズ変換ツールの使い方までを網羅しています。',
      intro2:
        '標準の4x6（KG判）より一回り大きく、8x10（六切）より扱いやすい5x7サイズは、存在感と飾りやすさのバランスに優れています。世界中の写真ラボやオンラインプリントサービスで標準対応しているため、正確な寸法データを用意すれば安定した仕上がりを得られます。',
      whatIsHeading: '5X7 写真サイズとは？',
      whatIsP1Html:
        '標準の <strong>5x7写真</strong> は正確に <strong>5.0 × 7.0 インチ</strong> です。メートル法では <strong>12.70 × 17.78 cm</strong>（<strong>127.0 × 177.8 mm</strong>）となり、アスペクト比は <strong>5:7 (1:1.40)</strong> です。',
      whatIsP2:
        '卓上フレームやポストカード風ギフト、家族写真や記念撮影のプリントとして最も需要の高いサイズの一つです。',
      whatIsTable: {
        imperialLabel: 'ヤード・ポンド法 (インチ)',
        imperialVal: '5.00 × 7.00 in',
        cmLabel: 'メートル法 (cm)',
        cmVal: '12.70 × 17.78 cm',
        mmLabel: 'メートル法 (mm)',
        mmVal: '127.0 × 177.8 mm',
        pxLabel: 'ピクセル @ 300 DPI',
        pxVal: '1500 × 2100 px',
        ratioLabel: 'アスペクト比',
        ratioVal: '5:7 (1 : 1.40)',
      },
      pixelsHeading: '5X7 インチ写真サイズのピクセル数',
      pixelsIntroHtml:
        'デジタル画像の必要ピクセル数は印刷解像度（DPI/PPI）によって決まります。ラボ品質の <strong>300 DPI</strong> における標準ピクセル数は以下の通りです：',
      pixelsList: [
        { label: '300 DPI (標準プリント品質)', value: '1500 × 2100 px' },
        { label: '300 DPI + 0.125″ 塗り足し (フチなし)', value: '1575 × 2175 px' },
        { label: '600 DPI (ファインアート / ジクレー)', value: '3000 × 4200 px' },
        { label: '200 DPI (家庭用インクジェット目安)', value: '1000 × 1400 px' },
        { label: '150 DPI (最低許容ライン)', value: '750 × 1050 px' },
      ],
      pixelsOutroHtml:
        '画素数が不足した写真をアップロードすると、店舗側で拡大処理がかかりぼやけた仕上がりになります。当サイトの <strong>5x7 写真サイズ変換ツール</strong> を使えば、印刷前に正確なピクセル数へリサイズできます。',
      howToHeading: '5X7 写真サイズ変換ツールの使い方',
      howToSub: '無料 • ブラウザ完結 • サーバー送信なし • 登録不要',
      howToSteps: [
        { title: '5x7 写真サイズ変換ツールを開きます。', body: '処理はすべてお使いのブラウザ内で行われ、画像が外部サーバーに送信されることはありません。' },
        { title: '写真をアップロード', body: 'JPEG、PNG、WEBP画像をドロップゾーンにドラッグ＆ドロップまたは選択します。' },
        { title: 'フィットモードを選択します。', body: 'フチなし全面印刷には「Crop to Fill」、画像全体を余白付きで収めるには「Fit & Border」を選びます。' },
        { title: '解像度を設定します。', body: '通常のラボ印刷には300 DPI（1500 × 2100 px）、美術印刷には600 DPI（3000 × 4200 px）を選択します。' },
        { title: 'トリミング位置を調整します。', body: '人物の顔や重要な被写体が枠内に収まるようにドラッグして調整します。' },
        { title: 'ダウンロードします。', body: '最高画質JPG（100%）または可逆圧縮PNGとして保存し、そのままプリント注文に使えます。' },
      ],
      cmMmHeading: '5X7 写真サイズの CM・MM 換算',
      cmMmIntroHtml:
        'フレームや用紙規格に合わせて <strong>cm</strong> や <strong>mm</strong> で確認したい場合は、1インチ＝25.4 mm の換算で以下の実寸になります：',
      cmMmRows: [
        { label: '5x7 写真サイズ (cm)', value: '12.70 × 17.78 cm' },
        { label: '5x7 写真サイズ (mm)', value: '127.0 × 177.8 mm' },
        { label: '5x7 写真サイズ (インチ)', value: '5.00 × 7.00 in' },
      ],
      whyCrop2Heading: 'カメラ写真が 5X7 でトリミングされる理由',
      whyCrop2P1Html:
        'スマホは <strong>4:3</strong>、一眼レフは <strong>3:2</strong> で撮影されますが、5x7用紙は <strong>5:7</strong> 比率です。未調整のままプリントすると、自動処理で端が切れたり不均等な余白が生じます。',
      whyCrop2P2Html:
        '専用の <strong>5x7 写真サイズ変換ツール</strong> を使えば、意図した構図でトリミングするか、余白付きモードで全ピクセルを保持するかをご自身でコントロールできます。',
      tableHeading: '5X7 と他の主要プリントサイズの比較',
      tableHeaders: {
        size: 'プリントサイズ',
        inches: 'インチ',
        cm: 'CM',
        pixels: 'ピクセル @ 300 DPI',
        bestFor: '主な用途',
      },
      tableRows: [
        { name: '4x6 写真 (KG判相当)', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'スナップ写真、アルバム、ハガキ' },
        { name: '5x7 写真 (2L判相当)', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: '卓上フレーム、カード、ポートレート', highlight: true },
        { name: '8x10 写真 (六切相当)', inches: '8 × 10 in', cm: '20.32 × 25.4 cm', pixels: '2400 × 3000 px', bestFor: '壁掛け額装、賞状、記念写真' },
      ],
      faqHeading: '5X7 写真サイズに関するよくある質問',
      faqs: [
        {
          q: 'Q: 5x7 写真サイズのピクセル数はいくつですか？',
          a: 'A: 標準的な300 DPIの印刷解像度では 1500 × 2100 px です。フチなし印刷用の0.125インチ塗り足しを含めると 1575 × 2175 px になります。',
        },
        {
          q: 'Q: 5x7 写真サイズは cm で何センチですか？',
          a: 'A: 12.70 × 17.78 cm（127.0 × 177.8 mm）です。日本の写真規格では2L判（12.7 × 17.8 cm）とほぼ同じサイズです。',
        },
        {
          q: 'Q: 無料で使えるオンライン5x7サイズ変換ツールはありますか？',
          a: 'A: はい。4x6photosizeの5x7変換ツールは100%ブラウザ上で動作し、サーバーへの画像送信なしで無料・安全にご利用いただけます。',
        },
        {
          q: 'Q: 5x7 写真のアスペクト比は？',
          a: 'A: 5:7（1 : 1.40）です。スマホの4:3や一眼の3:2とは異なるため、事前リサイズをおすすめします。',
        },
        {
          q: 'Q: 5x7 プリントに適した DPI は？',
          a: 'A: 一般的な写真店・ネットプリントでは 300 DPI（1500 × 2100 px）、美術印刷やプロラボ仕上げでは 600 DPI（3000 × 4200 px）が推奨されます。',
        },
      ],
      labsHeading: 'プリントラボ・フォトフレームとの互換性',
      labsIntroHtml:
        '5x7は世界中の写真キオスクやオンラインラボで標準採用されているサイズです。当サイトの <strong>5x7 変換ツール</strong> で作成したデータは以下でそのまま利用できます：',
      labsList: [
        { name: 'Walgreens / CVS', desc: '300 DPI 5x7 フチあり・フチなしプリント対応。' },
        { name: 'Shutterfly / Snapfish', desc: 'オンライン 5x7 プリント注文に最適。' },
        { name: '日本のネットプリント・写真店', desc: '2L判（127 × 178 mm）フレーム・台紙とほぼ同寸。' },
        { name: '各種フォトフレーム店', desc: '標準5x7インチ用額縁・マット窓にぴったり適合。' },
      ],
      labsOutro:
        '事前に 1500 × 2100 px へ調整したデータを用意することで、店頭キオスクでの自動リサンプルによる画質低下や意図しないトリミングを防げます。',
      calcHeading: '任意の DPI における 5X7 ピクセル数の計算方法',
      calcIntro: '任意の解像度（DPI）での5x7写真のピクセル数は、各辺のインチ数にDPIを掛けるだけで算出できます：',
      calcWidth: '幅: 5 インチ × DPI',
      calcHeight: '高さ: 7 インチ × DPI',
      calcExamplesHtml: [
        '300 DPI の例: 5 × 300 = 1500 px, 7 × 300 = 2100 px &rarr; <strong>1500 × 2100 px</strong>',
        '600 DPI の例: 5 × 600 = 3000 px, 7 × 600 = 4200 px &rarr; <strong>3000 × 4200 px</strong>',
        '200 DPI の例: 5 × 200 = 1000 px, 7 × 200 = 1400 px &rarr; <strong>1000 × 1400 px</strong>（家庭用目安）',
      ],
      calcOutroHtml:
        'カスタム解像度が必要な際にご活用ください。当サイトの <strong>5x7 変換ツール</strong> は計算を自動化し、正確なキャンバスサイズで書き出します。',
      bestHeading: '鮮明な 5X7 プリントのためのベストプラクティス',
      bestItems: [
        { title: '1. 高解像度の元画像を使う', body: 'できる限り大きいオリジナル画像を使用してください。小さな画像を無理に拡大しても鮮明にはなりません。' },
        { title: '2. トリミングを自分で管理', body: '4:3や3:2の写真は5:7と比率が異なります。被写体が切れないよう構図を確認しましょう。' },
        { title: '3. 300 DPI で書き出す', body: '1500 × 2100 px は商業ラボやフォトフレームに最適な解像度です。' },
        { title: '4. 最高画質 JPG または PNG', body: 'JPGは100%品質、または劣化のないPNG形式での保存がおすすめです。' },
        { title: '5. プライバシー保護', body: '100%ブラウザ内処理のため、大切な家族写真が外部にアップロードされることはありません。' },
        { title: '6. フチなし印刷は塗り足しを追加', body: '全面フチなし仕上げには 0.125″ の塗り足しを含む 1575 × 2175 px を使用してください。' },
      ],
      ctaEyebrow: 'リサイズの準備はできましたか？',
      ctaHeadingPrefix: '画像を ',
      ctaHeadingAccent: '5X7 写真サイズ に変換',
      ctaButton: '5X7 変換ツールを使う',
    },
  },

  zh: {
    seo: {
      title: '5x7 照片尺寸转换器 — 1500x2100 px @ 300 DPI (7寸照片厘米/毫米/像素) | 4x6photosize',
      description:
        '免费在线 5x7 照片尺寸转换器与调整工具（对应国内大7寸/5x7英寸）。精准获取 5x7 厘米 (12.70 × 17.78 cm)、毫米 (127.0 × 177.8 mm) 与像素尺寸 (1500 × 2100 px @ 300 DPI)。100% 浏览器本地处理，无需上传服务器。',
      ogTitle: '5x7 照片尺寸转换器 — 1500x2100 px @ 300 DPI | 4x6photosize',
      ogDescription:
        '免费在线 5x7 照片尺寸转换器。精准转换 5x7 英寸照片为厘米、毫米及像素 (1500 × 2100 px @ 300 DPI)，100% 本地隐私处理。',
      twitterTitle: '5x7 照片尺寸转换器 — 1500x2100 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        '免费在线 5x7 照片尺寸转换器。精准转换 5x7 英寸照片为厘米、毫米及像素 (1500 × 2100 px @ 300 DPI)，100% 本地隐私处理。',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (商业冲印标准)', px: '1500 × 2100 px', quality: '适用于 Walgreens、CVS、Shutterfly 及照相馆的标准高画质' },
      { ppi: '300 DPI + 0.125" 出血', px: '1575 × 2175 px', quality: '无白边满版冲印裁切规格 (5.25 × 7.25")' },
      { ppi: '600 DPI (艺术微喷 Giclée)', px: '3000 × 4200 px', quality: '博物馆级超高清收藏冲印' },
      { ppi: '200 DPI (家用喷墨草稿)', px: '1000 × 1400 px', quality: '家用喷墨打印机可接受的清晰度' },
      { ppi: '150 DPI (最低清晰门槛)', px: '750 × 1050 px', quality: '正常观看距离下的最低可用分辨率' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0.67)', area: '24.0 sq in', comp: '5x7 面积比 4x6 大 45.8%' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0.71)', area: '35.0 sq in', comp: '当前选择（桌面相框与人像标准）' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0.80)', area: '80.0 sq in', comp: '8x10 面积是 5x7 的 2.28 倍' },
    ],
    specs: {
      eyebrow: '尺寸规格参数',
      heading: '5X7 照片尺寸是多少像素？',
      introHtml:
        '标准 5x7 冲印照片的物理尺寸为 <strong>5.0 &times; 7.0 英寸</strong>（即 <strong>127.0 &times; 177.8 毫米</strong> / <strong>12.70 &times; 17.78 厘米</strong>）。在商业冲印标准分辨率（<strong>300 DPI</strong>）下，横向 7x5 照片为 <strong>2100 &times; 1500 像素</strong>，竖向 5x7 人像照片为 <strong>1500 &times; 2100 像素</strong>。',
      matrix: {
        inchesLabel: '英寸 (INCHES):',
        inchesVal: '5.00 × 7.00 in',
        mmLabel: '毫米 (MM):',
        mmVal: '127.0 × 177.8 mm',
        cmLabel: '厘米 (CM):',
        cmVal: '12.70 × 17.78 cm',
        ratioLabel: '宽高比:',
        ratioVal: '5:7 (1 : 1.40)',
        areaLabel: '表面积:',
        areaVal: '35.00 平方英寸 (225.8 cm²)',
      },
      whyCroppedHeading: '为什么手机和单反照片冲印 5X7 会被裁剪？',
      whyCroppedP1Html:
        '智能手机（通常为 <strong>4:3</strong> 或 1.33:1）以及主流单反/微单相机（通常为 <strong>3:2</strong> 或 1.50:1）的传感器比例，均与 5x7 相纸的 <strong>5:7 (1:1.40)</strong> 比例不匹配。',
      whyCroppedP2Html:
        '如果直接将未调整的相机照片送去冲印，自助机往往会自动切掉人物边缘或留下不均匀的白边。我们的工作室为您提供两种专业方案：使用可拖拽的<em>“裁剪填充 (Crop to Fill)”</em>，或使用<em>“留白适配 (Fit & Border)”</em>保留 100% 完整画面并配上典雅的纯白或纯黑边框。',
      resEyebrow: '分辨率基准',
      resHeading: '不同 DPI 下的 5X7 像素分辨率',
      compareHeading: '5X7 与 4X6、8X10 尺寸对比',
      rulerPrompt: '需要测量图片尺寸或选区边界框？',
      rulerCta: '像素标尺 →',
    },
    guide: {
      badge: '5X7 照片尺寸参考指南',
      headingPrefix: '全面了解 ',
      headingAccent: '5X7 照片尺寸',
      intro1:
        '5x7 照片尺寸（国内俗称“7寸”或“大7寸”）是最受欢迎的人像冲印规格之一，广泛用于桌面相框、贺卡与正式人像照。无论您是在查询 5x7 照片的厘米数、毫米数，还是 300 DPI 下的精确像素值，本指南都将为您详细解答，并介绍如何使用我们的免费在线 5x7 转换器快速调整照片。',
      intro2:
        '相比 4x6（6寸）更有视觉存在感，又比 8x10（10寸）更易于桌面摆放，5x7 在美观与实用之间取得了理想平衡。全球冲印店与相框厂商均已将 5x7 设为标准规格，提前按标准尺寸导出文件可确保冲印效果锐利、构图精准。',
      whatIsHeading: '什么是 5X7 照片尺寸？',
      whatIsP1Html:
        '标准 <strong>5x7 照片</strong> 的精确尺寸为 <strong>5.0 × 7.0 英寸</strong>，换算为公制即 <strong>12.70 × 17.78 厘米</strong>（<strong>127.0 × 177.8 毫米</strong>），宽高比为 <strong>5:7 (1:1.40)</strong>，高度约为宽度的 1.4 倍。',
      whatIsP2:
        '它是桌面相框、祝福卡片、家庭合影与肖像照的首选尺寸，几乎所有冲印机构都将其作为标准人像输出格式。',
      whatIsTable: {
        imperialLabel: '英制 (英寸)',
        imperialVal: '5.00 × 7.00 in',
        cmLabel: '公制 (厘米)',
        cmVal: '12.70 × 17.78 cm',
        mmLabel: '公制 (毫米)',
        mmVal: '127.0 × 177.8 mm',
        pxLabel: '像素 @ 300 DPI',
        pxVal: '1500 × 2100 px',
        ratioLabel: '宽高比',
        ratioVal: '5:7 (1 : 1.40)',
      },
      pixelsHeading: '5X7 英寸照片的像素尺寸',
      pixelsIntroHtml:
        '数字图像的像素大小取决于冲印分辨率（DPI/PPI）。在冲印店标准的 <strong>300 DPI</strong> 下，5x7 照片的像素尺寸如下：',
      pixelsList: [
        { label: '300 DPI (标准冲印画质)', value: '1500 × 2100 px' },
        { label: '300 DPI + 0.125″ 出血 (无边框冲印)', value: '1575 × 2175 px' },
        { label: '600 DPI (艺术微喷 / Giclée)', value: '3000 × 4200 px' },
        { label: '200 DPI (家用喷墨参考)', value: '1000 × 1400 px' },
        { label: '150 DPI (最低可用分辨率)', value: '750 × 1050 px' },
      ],
      pixelsOutroHtml:
        '若上传像素过低的照片，冲印设备会强行插值放大，导致成品模糊或出现马赛克。使用我们的 <strong>5x7 照片尺寸转换器</strong>，可在冲印前精准裁切并匹配目标像素。',
      howToHeading: '如何在线使用 5X7 照片尺寸转换器',
      howToSub: '免费 • 浏览器本地运行 • 无需上传 • 无需注册',
      howToSteps: [
        { title: '打开 5x7 在线照片尺寸工具。', body: '所有处理均在您的浏览器本地完成，照片绝不会离开您的设备。' },
        { title: '上传照片', body: '支持 JPEG、PNG 或 WEBP 格式，直接拖拽图片到上传区域即可。' },
        { title: '选择适配模式。', body: '无边框满版冲印请选择“裁剪填充 (Crop to Fill)”，保留完整画面请选“留白适配 (Fit & Border)”。' },
        { title: '设置分辨率。', body: '常规冲印选择 300 DPI（1500 × 2100 px），艺术微喷选择 600 DPI（3000 × 4200 px）。' },
        { title: '微调裁剪位置。', body: '拖动裁切框，确保人物面部和主体细节完整保留在 5:7 画面内。' },
        { title: '下载导出。', body: '导出为 100% 最高画质 JPG 或无损 PNG，即可直接用于冲印或装裱。' },
      ],
      cmMmHeading: '5X7 照片的厘米与毫米换算',
      cmMmIntroHtml:
        '对照公制相框与相纸标准时（1 英寸 = 25.4 毫米），<strong>5x7 照片的厘米和毫米尺寸</strong>为：',
      cmMmRows: [
        { label: '5x7 照片尺寸 (厘米)', value: '12.70 × 17.78 cm' },
        { label: '5x7 照片尺寸 (毫米)', value: '127.0 × 177.8 mm' },
        { label: '5x7 照片尺寸 (英寸)', value: '5.00 × 7.00 in' },
      ],
      whyCrop2Heading: '为什么相机照片冲印 5X7 容易被裁切',
      whyCrop2P1Html:
        '手机默认拍摄比例为 <strong>4:3</strong>，单反相机为 <strong>3:2</strong>，而 5x7 相纸比例为 <strong>5:7</strong>。未经调整直接冲印，机器会自动切边或留出不对称白边。',
      whyCrop2P2Html:
        '借助专业的 <strong>5x7 照片转换器</strong>，您可以自主掌控构图裁切位置，或通过“留白适配”完整保留每一个像素。',
      tableHeading: '5X7 与其他常见冲印尺寸对比',
      tableHeaders: {
        size: '冲印尺寸',
        inches: '英寸',
        cm: '厘米',
        pixels: '像素 @ 300 DPI',
        bestFor: '适用场景',
      },
      tableRows: [
        { name: '4x6 照片 (6寸)', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: '日常快照、相册、明信片' },
        { name: '5x7 照片 (7寸)', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: '桌面相框、贺卡、人像', highlight: true },
        { name: '8x10 照片 (10寸)', inches: '8 × 10 in', cm: '20.32 × 25.4 cm', pixels: '2400 × 3000 px', bestFor: '墙面挂画、证书、大合照' },
      ],
      faqHeading: '关于 5X7 照片尺寸的常见问题',
      faqs: [
        {
          q: '问：5x7 照片是多少像素？',
          a: '答：在标准 300 DPI 冲印分辨率下，5x7 照片为 1500 × 2100 px。若包含 0.125 英寸无边框出血，则为 1575 × 2175 px。',
        },
        {
          q: '问：5x7 照片是多少厘米？',
          a: '答：5x7 照片的精确尺寸是 12.70 × 17.78 厘米（127.0 × 177.8 毫米），对应国内常说的 7 寸照片。',
        },
        {
          q: '问：有免费的在线 5x7 照片尺寸转换器吗？',
          a: '答：有的。4x6photosize提供的 5x7 在线转换器完全在浏览器本地运行，无需上传服务器，免费且充分保护隐私。',
        },
        {
          q: '问：5x7 照片的宽高比是多少？',
          a: '答：5:7（即 1 : 1.40）。由于手机（4:3）和单反（3:2）比例不同，冲印前建议先进行裁剪或留白适配。',
        },
        {
          q: '问：5x7 冲印应该使用多少 DPI？',
          a: '答：常规商业冲印使用 300 DPI（1500 × 2100 px），专业艺术微喷建议使用 600 DPI（3000 × 4200 px）。',
        },
      ],
      labsHeading: '冲印店与 5X7 相框兼容性',
      labsIntroHtml:
        '5x7 是全球线下自助冲印机与线上冲印平台通用的标准人像规格。使用我们的 <strong>5x7 转换器</strong> 导出的文件可直接用于：',
      labsList: [
        { name: 'Walgreens / CVS', desc: '300 DPI 标准 5x7 有边或无边冲印。' },
        { name: 'Shutterfly / Snapfish', desc: '在线 5x7 照片冲印下单。' },
        { name: '国内照相馆与线上冲印', desc: '完美匹配标准 7 寸（12.7 × 17.8 cm）相纸与相框。' },
        { name: '本地装裱与相框店', desc: '标准 5x7 相框及卡纸开窗尺寸。' },
      ],
      labsOutro:
        '提前准备好 1500 × 2100 px 文件，可避免冲印机二次重采样或自动裁切，防止画质变软或白边不均。',
      calcHeading: '如何计算任意 DPI 下的 5X7 像素',
      calcIntro: '只需将英寸宽高分别乘以目标 DPI，即可算出任意分辨率下的像素尺寸：',
      calcWidth: '宽度: 5 英寸 × DPI',
      calcHeight: '高度: 7 英寸 × DPI',
      calcExamplesHtml: [
        '300 DPI 示例: 5 × 300 = 1500 px, 7 × 300 = 2100 px &rarr; <strong>1500 × 2100 px</strong>',
        '600 DPI 示例: 5 × 600 = 3000 px, 7 × 600 = 4200 px &rarr; <strong>3000 × 4200 px</strong>',
        '200 DPI 示例: 5 × 200 = 1000 px, 7 × 200 = 1400 px &rarr; <strong>1000 × 1400 px</strong>（仅作草稿）',
      ],
      calcOutroHtml:
        '需要自定义分辨率时可参考此公式，我们的 <strong>5x7 在线转换器</strong> 会自动完成计算并输出精准画布。',
      bestHeading: '获得清晰 5X7 冲印效果的最佳实践',
      bestItems: [
        { title: '1. 使用高分辨率原图', body: '尽量选用像素最高的原始照片，切勿将低分辨率小图强行放大至 1500 × 2100 px。' },
        { title: '2. 自主控制裁切', body: '手机 (4:3) 与单反 (3:2) 比例不同于 5:7，请手动调整裁切框以保住主体。' },
        { title: '3. 以 300 DPI 导出', body: '1500 × 2100 px 是商业冲印店与相框装裱的黄金标准。' },
        { title: '4. 选用最高画质 JPG', body: '导出 100% 品质 JPG 或无损 PNG，确保冲印细节锐利。' },
        { title: '5. 保护照片隐私', body: '工具 100% 在本地浏览器运行，您的家庭照片不会上传至任何服务器。' },
        { title: '6. 无边框需预留出血', body: '如需满版无白边冲印，请使用含 0.125″ 出血的 1575 × 2175 px 规格。' },
      ],
      ctaEyebrow: '准备好调整尺寸了吗？',
      ctaHeadingPrefix: '将您的图片转换为 ',
      ctaHeadingAccent: '5X7 照片尺寸',
      ctaButton: '立即使用 5X7 转换器',
    },
  },

  fr: {
    seo: {
      title: 'Convertisseur Format Photo 5x7 — 1500x2100 px @ 300 DPI (13x18 cm en pixels) | 4x6photosize',
      description:
        'Convertisseur et redimensionneur gratuit de format photo 5x7 (13x18 cm). Obtenez les dimensions exactes en cm (12,70 × 17,78 cm), mm (127,0 × 177,8 mm) et pixels (1500 × 2100 px @ 300 DPI). 100% privé dans votre navigateur.',
      ogTitle: 'Convertisseur Format Photo 5x7 — 1500x2100 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Convertisseur en ligne gratuit pour format photo 5x7. Dimensions exactes en cm, mm et pixels (1500 × 2100 px @ 300 DPI). 100% local sans envoi serveur.',
      twitterTitle: 'Convertisseur Format Photo 5x7 — 1500x2100 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Convertisseur en ligne gratuit pour format photo 5x7. Dimensions exactes en cm, mm et pixels (1500 × 2100 px @ 300 DPI). 100% local sans envoi serveur.',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (Labo Commercial)', px: '1500 × 2100 px', quality: 'Haute qualité standard pour bornes photo et labos en ligne' },
      { ppi: '300 DPI + Fond perdu 0,125"', px: '1575 × 2175 px', quality: 'Coupe labo plein bord sans marges blanches (5,25 × 7,25")' },
      { ppi: '600 DPI (Fine Art Giclée)', px: '3000 × 4200 px', quality: 'Tirages d’archives muséales ultra haute définition' },
      { ppi: '200 DPI (Brouillon Correct)', px: '1000 × 1400 px', quality: 'Netteté acceptable pour imprimantes jet d’encre domestiques' },
      { ppi: '150 DPI (Seuil Minimum)', px: '750 × 1050 px', quality: 'Résolution minimale acceptable pour l’affichage' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0,67)', area: '24,0 sq in', comp: '5x7 offre 45,8% de surface en plus' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0,71)', area: '35,0 sq in', comp: 'Sélection actuelle (Standard bureau & portrait)' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0,80)', area: '80,0 sq in', comp: '8x10 est 2,28× plus grand en surface que 5x7' },
    ],
    specs: {
      eyebrow: 'SPÉCIFICATIONS DIMENSIONNELLES',
      heading: 'QUEL EST LE FORMAT PHOTO 5X7 EN PIXELS ?',
      introHtml:
        'Un tirage photo standard 5x7 mesure <strong>5,0 &times; 7,0 pouces</strong> (soit <strong>127,0 &times; 177,8 mm</strong> / <strong>12,70 &times; 17,78 cm</strong>). À la résolution commerciale standard (<strong>300 DPI</strong>), une photo horizontale 7x5 mesure <strong>2100 &times; 1500 pixels</strong> et un portrait vertical 5x7 mesure <strong>1500 &times; 2100 pixels</strong>.',
      matrix: {
        inchesLabel: 'POUCES :',
        inchesVal: '5.00 × 7.00 in',
        mmLabel: 'MILLIMÈTRES :',
        mmVal: '127.0 × 177.8 mm',
        cmLabel: 'CENTIMÈTRES :',
        cmVal: '12.70 × 17.78 cm',
        ratioLabel: 'RATIO D’ASPECT :',
        ratioVal: '5:7 (1 : 1.40)',
        areaLabel: 'SURFACE :',
        areaVal: '35,00 sq in (225,8 cm²)',
      },
      whyCroppedHeading: 'POURQUOI LES PHOTOS DE SMARTPHONE ET REFLEX SONT-ELLES ROGNÉES EN 5X7 ?',
      whyCroppedP1Html:
        'Ni les smartphones (ratio <strong>4:3</strong> soit 1,33:1) ni les appareils reflex/hybrides (ratio <strong>3:2</strong> soit 1,50:1) ne correspondent au ratio <strong>5:7 (1:1,40)</strong> des tirages 5x7.',
      whyCroppedP2Html:
        'Lorsque vous envoyez des photos non ajustées à une borne, le logiciel rogne automatiquement votre sujet ou ajoute des bordures irrégulières. Notre studio vous laisse choisir : utilisez <em>« Recadrer pour remplir »</em> ou <em>« Ajuster avec bordure »</em> pour conserver 100% de votre image dans un passe-partout blanc ou noir.',
      resEyebrow: 'REPÈRES DE RÉSOLUTION',
      resHeading: 'RÉSOLUTIONS 5X7 SELON LES DPI',
      compareHeading: 'COMPARAISON DU 5X7 AVEC LE 4X6 ET LE 8X10',
      rulerPrompt: 'Besoin de mesurer les dimensions d’une image ?',
      rulerCta: 'RÈGLE PIXEL →',
    },
    guide: {
      badge: 'GUIDE FORMAT PHOTO 5X7',
      headingPrefix: 'TOUT SAVOIR SUR LE ',
      headingAccent: 'FORMAT PHOTO 5X7',
      intro1:
        'Le format photo 5x7 (équivalent du 13x18 cm en Europe) est l’un des formats portrait les plus populaires pour les cadres de bureau, cartes de vœux et portraits officiels. Que vous cherchiez les dimensions en cm, en mm ou en pixels, ce guide complet vous explique tout et vous montre comment utiliser notre convertisseur gratuit.',
      intro2:
        'Plus grand que le tirage 4x6 (10x15) mais plus compact que le 8x10 (20x25), le 5x7 offre un équilibre idéal. Préparer un fichier aux dimensions exactes garantit un rendu net et parfaitement cadré chez tous les laboratoires photo.',
      whatIsHeading: 'QU’EST-CE QUE LE FORMAT PHOTO 5X7 ?',
      whatIsP1Html:
        'Une <strong>photo 5x7</strong> standard mesure exactement <strong>5,0 × 7,0 pouces</strong>, soit <strong>12,70 × 17,78 cm</strong> (<strong>127,0 × 177,8 mm</strong>). Son ratio d’aspect est de <strong>5:7 (1:1,40)</strong>.',
      whatIsP2:
        'C’est le format de référence pour les cadres de bureau, les portraits de famille et les cartes photo.',
      whatIsTable: {
        imperialLabel: 'Impérial (pouces)',
        imperialVal: '5.00 × 7.00 in',
        cmLabel: 'Métrique (centimètres)',
        cmVal: '12.70 × 17.78 cm',
        mmLabel: 'Métrique (millimètres)',
        mmVal: '127.0 × 177.8 mm',
        pxLabel: 'Pixels @ 300 DPI',
        pxVal: '1500 × 2100 px',
        ratioLabel: 'Ratio d’aspect',
        ratioVal: '5:7 (1 : 1.40)',
      },
      pixelsHeading: 'FORMAT PHOTO 5X7 EN PIXELS',
      pixelsIntroHtml:
        'Les dimensions numériques dépendent de la résolution d’impression (DPI/PPI). À la norme professionnelle de <strong>300 DPI</strong>, le format 5x7 correspond à :',
      pixelsList: [
        { label: '300 DPI (Qualité Tirage Standard)', value: '1500 × 2100 px' },
        { label: '300 DPI + Fond perdu 0,125″ (Sans bord)', value: '1575 × 2175 px' },
        { label: '600 DPI (Fine-Art / Giclée)', value: '3000 × 4200 px' },
        { label: '200 DPI (Brouillon Jet d’encre)', value: '1000 × 1400 px' },
        { label: '150 DPI (Seuil Minimum)', value: '750 × 1050 px' },
      ],
      pixelsOutroHtml:
        'Si votre image manque de pixels, la borne l’agrandira et le tirage paraîtra flou. Notre <strong>convertisseur format photo 5x7</strong> redimensionne et recadre votre fichier à la résolution exacte avant impression.',
      howToHeading: 'COMMENT UTILISER LE CONVERTISSEUR 5X7 EN LIGNE',
      howToSub: 'Gratuit • Dans le navigateur • Aucun envoi • Sans inscription',
      howToSteps: [
        { title: 'Ouvrez l’outil en ligne 5x7.', body: 'Tout fonctionne localement dans votre navigateur : vos photos ne quittent jamais votre appareil.' },
        { title: 'Importez votre photo', body: '(JPEG, PNG ou WEBP) par glisser-déposer ou sélection de fichier.' },
        { title: 'Choisissez le mode d’ajustement.', body: '« Recadrer pour remplir » pour un tirage plein bord, ou « Ajuster avec bordure » pour conserver toute la photo.' },
        { title: 'Réglez la résolution.', body: '300 DPI pour les tirages labo (1500 × 2100 px) ou 600 DPI pour le Fine-Art (3000 × 4200 px).' },
        { title: 'Ajustez le cadrage.', body: 'Déplacez le cadre pour garder les visages et détails essentiels à l’intérieur.' },
        { title: 'Téléchargez.', body: 'Exportez en JPG haute qualité (100%) ou PNG sans perte, prêt pour le laboratoire.' },
      ],
      cmMmHeading: 'FORMAT PHOTO 5X7 EN CM ET MM',
      cmMmIntroHtml:
        'Pour correspondre aux cadres métriques (1 pouce = 25,4 mm), voici les dimensions exactes du <strong>format photo 5x7 en cm et mm</strong> :',
      cmMmRows: [
        { label: 'Format photo 5x7 en cm', value: '12.70 × 17.78 cm' },
        { label: 'Format photo 5x7 en mm', value: '127.0 × 177.8 mm' },
        { label: 'Format photo 5x7 en pouces', value: '5.00 × 7.00 in' },
      ],
      whyCrop2Heading: 'POURQUOI LES PHOTOS SONT ROGNÉES EN 5X7',
      whyCrop2P1Html:
        'Les téléphones photographient en <strong>4:3</strong> et les reflex en <strong>3:2</strong>, alors que le papier 5x7 utilise un ratio <strong>5:7</strong>. Sans ajustement préalable, la borne coupe une partie du cliché.',
      whyCrop2P2Html:
        'Avec notre <strong>convertisseur photo 5x7</strong>, vous maîtrisez le recadrage ou optez pour une bordure propre afin de préserver chaque pixel.',
      tableHeading: 'FORMAT 5X7 VS AUTRES TIRAGES POPULAIRES',
      tableHeaders: {
        size: 'FORMAT',
        inches: 'POUCES',
        cm: 'CM',
        pixels: 'PIXELS @ 300 DPI',
        bestFor: 'IDÉAL POUR',
      },
      tableRows: [
        { name: 'Photo 4x6 (10x15)', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'Instantanés, albums, cartes postales' },
        { name: 'Photo 5x7 (13x18)', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: 'Cadres de bureau, cartes, portraits', highlight: true },
        { name: 'Photo 8x10 (20x25)', inches: '8 × 10 in', cm: '20.32 × 25.4 cm', pixels: '2400 × 3000 px', bestFor: 'Décoration murale, diplômes' },
      ],
      faqHeading: 'QUESTIONS FRÉQUENTES SUR LE FORMAT PHOTO 5X7',
      faqs: [
        {
          q: 'Q : Quelle est la taille d’une photo 5x7 en pixels ?',
          a: 'R : À 300 DPI, une photo 5x7 mesure 1500 × 2100 px. Avec un fond perdu de 0,125″ pour l’impression sans bordure, elle mesure 1575 × 2175 px.',
        },
        {
          q: 'Q : Quelle est la taille d’une photo 5x7 en cm ?',
          a: 'R : Elle mesure 12,70 × 17,78 cm (soit 127,0 × 177,8 mm), souvent commercialisée sous l’appellation 13 × 18 cm.',
        },
        {
          q: 'Q : Existe-t-il un convertisseur 5x7 en ligne gratuit ?',
          a: 'R : Oui. 4x6photosize propose un convertisseur 5x7 gratuit 100% local dans le navigateur, sans envoi d’images sur serveur.',
        },
        {
          q: 'Q : Quel est le ratio d’aspect d’une photo 5x7 ?',
          a: 'R : Le ratio est 5:7 (1 : 1,40). Comme les smartphones (4:3) et reflex (3:2) diffèrent, un redimensionnement préalable évite les rognages imprévus.',
        },
        {
          q: 'Q : Quel DPI choisir pour imprimer en 5x7 ?',
          a: 'R : Utilisez 300 DPI (1500 × 2100 px) pour les tirages labo standard, et 600 DPI (3000 × 4200 px) pour les tirages Fine-Art.',
        },
      ],
      labsHeading: 'COMPATIBILITÉ LABOS ET CADRES 5X7',
      labsIntroHtml:
        'Le format 5x7 est universellement pris en charge par les laboratoires photo et encadreurs. Notre <strong>convertisseur 5x7</strong> génère des fichiers prêts pour :',
      labsList: [
        { name: 'Walgreens / CVS', desc: 'tirages 5x7 à 300 DPI, avec ou sans marge.' },
        { name: 'Shutterfly / Snapfish', desc: 'commandes en ligne au format 5x7.' },
        { name: 'Labos européens (13x18 cm)', desc: 'compatible avec les cadres et albums 13×18 cm.' },
        { name: 'Encadreurs locaux', desc: 'ouvertures standard 5x7 pouces et passe-partouts.' },
      ],
      labsOutro:
        'Fournir un fichier pré-dimensionné à 1500 × 2100 px évite le rééchantillonnage automatique des bornes et garantit une netteté optimale.',
      calcHeading: 'CALCULER LES PIXELS 5X7 À N’IMPORTE QUEL DPI',
      calcIntro: 'Multipliez simplement chaque dimension en pouces par le DPI souhaité :',
      calcWidth: 'Largeur : 5 pouces × DPI',
      calcHeight: 'Hauteur : 7 pouces × DPI',
      calcExamplesHtml: [
        'Exemple @ 300 DPI : 5 × 300 = 1500 px, 7 × 300 = 2100 px &rarr; <strong>1500 × 2100 px</strong>',
        'Exemple @ 600 DPI : 5 × 600 = 3000 px, 7 × 600 = 4200 px &rarr; <strong>3000 × 4200 px</strong>',
        'Exemple @ 200 DPI : 5 × 200 = 1000 px, 7 × 200 = 1400 px &rarr; <strong>1000 × 1400 px</strong> (brouillon)',
      ],
      calcOutroHtml:
        'Notre convertisseur <strong>5x7 en ligne</strong> effectue ces calculs automatiquement et exporte le canevas exact.',
      bestHeading: 'BONNES PRATIQUES POUR DES TIRAGES 5X7 NETS',
      bestItems: [
        { title: '1. Partir d’une haute résolution', body: 'Utilisez toujours la photo originale la plus grande possible sans agrandir une petite image.' },
        { title: '2. Maîtriser le recadrage', body: 'Les photos 4:3 et 3:2 ne correspondent pas au 5:7 ; ajustez le cadre pour préserver vos sujets.' },
        { title: '3. Exporter à 300 DPI', body: '1500 × 2100 px est le standard idéal pour tous les laboratoires.' },
        { title: '4. Qualité JPG maximale', body: 'Exportez en JPEG à 100% ou en PNG sans perte.' },
        { title: '5. Confidentialité totale', body: 'Traitement 100% dans votre navigateur, sans aucun envoi serveur.' },
        { title: '6. Fond perdu pour plein bord', body: 'Pour les tirages sans marge, utilisez 1575 × 2175 px avec 0,125″ de fond perdu.' },
      ],
      ctaEyebrow: 'PRÊT À REDIMENSIONNER ?',
      ctaHeadingPrefix: 'CONVERTISSEZ VOTRE IMAGE AU ',
      ctaHeadingAccent: 'FORMAT PHOTO 5X7',
      ctaButton: 'UTILISER LE CONVERTISSEUR 5X7',
    },
  },

  de: {
    seo: {
      title: '5x7 Fotoformat Konverter — 1500x2100 px @ 300 DPI (13x18 cm in Pixel & mm) | 4x6photosize',
      description:
        'Kostenloser 5x7 Fotoformat-Konverter und Resizer (13x18 cm). Exakte Maße in cm (12,70 × 17,78 cm), mm (127,0 × 177,8 mm) und Pixeln (1500 × 2100 px @ 300 DPI). 100% privat im Browser, ohne Server-Upload.',
      ogTitle: '5x7 Fotoformat Konverter — 1500x2100 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Kostenloser Online-Konverter für 5x7 Fotoformate. Maße in cm, mm und Pixeln (1500 × 2100 px @ 300 DPI). 100% lokal im Browser.',
      twitterTitle: '5x7 Fotoformat Konverter — 1500x2100 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Kostenloser Online-Konverter für 5x7 Fotoformate. Maße in cm, mm und Pixeln (1500 × 2100 px @ 300 DPI). 100% lokal im Browser.',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (Kommerzielles Labor)', px: '1500 × 2100 px', quality: 'Standard-Hochqualität für Fotolabore & Drogerien' },
      { ppi: '300 DPI + 0,125" Beschnitt', px: '1575 × 2175 px', quality: 'Randloser Laborschnitt ohne weiße Ränder (5,25 × 7,25")' },
      { ppi: '600 DPI (Fine-Art Giclée)', px: '3000 × 4200 px', quality: 'Ultrahochauflösende Archivdrucke in Museumsqualität' },
      { ppi: '200 DPI (Guter Entwurf)', px: '1000 × 1400 px', quality: 'Akzeptable Schärfe für Tintenstrahldrucker zu Hause' },
      { ppi: '150 DPI (Mindestschwelle)', px: '750 × 1050 px', quality: 'Minimal akzeptable Betrachtungsauflösung' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0,67)', area: '24,0 sq in', comp: '5x7 bietet 45,8% mehr Fläche' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0,71)', area: '35,0 sq in', comp: 'Aktuelle Auswahl (Tischrahmen & Porträt)' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0,80)', area: '80,0 sq in', comp: '8x10 ist 2,28× größer in der Fläche als 5x7' },
    ],
    specs: {
      eyebrow: 'DIMENSIONALE SPEZIFIKATIONEN',
      heading: 'WAS IST DAS 5X7 FOTOFORMAT IN PIXELN?',
      introHtml:
        'Ein Standard-5x7-Fotoabzug misst <strong>5,0 &times; 7,0 Zoll</strong> (bzw. <strong>127,0 &times; 177,8 mm</strong> / <strong>12,70 &times; 17,78 cm</strong>). Bei kommerzieller Standardauflösung (<strong>300 DPI</strong>) hat ein Querformatfoto (7x5) <strong>2100 &times; 1500 Pixel</strong> und ein Hochformatporträt (5x7) <strong>1500 &times; 2100 Pixel</strong>.',
      matrix: {
        inchesLabel: 'ZOLL (INCHES):',
        inchesVal: '5.00 × 7.00 in',
        mmLabel: 'MILLIMETER:',
        mmVal: '127.0 × 177.8 mm',
        cmLabel: 'ZENTIMETER:',
        cmVal: '12.70 × 17.78 cm',
        ratioLabel: 'SEITENVERHÄLTNIS:',
        ratioVal: '5:7 (1 : 1.40)',
        areaLabel: 'FLÄCHE:',
        areaVal: '35,00 sq in (225,8 cm²)',
      },
      whyCroppedHeading: 'WARUM WERDEN HANDY- UND DSLR-FOTOS BEI 5X7 BESCHNITTEN?',
      whyCroppedP1Html:
        'Weder Smartphone-Kameras (<strong>4:3</strong> bzw. 1,33:1) noch klassische DSLR-/Systemkameras (<strong>3:2</strong> bzw. 1,50:1) entsprechen dem Seitenverhältnis <strong>5:7 (1:1,40)</strong> von 5x7-Abzügen.',
      whyCroppedP2Html:
        'Wenn Sie unbearbeitete Fotos an einen Fotokiosk senden, schneidet die Automatik Teile Ihres Motivs ab oder fügt ungleichmäßige Ränder ein. In unserem Studio wählen Sie selbst: <em>„Zuschneiden (Crop to Fill)“</em> mit interaktivem Rahmen oder <em>„Einpassen & Rand (Fit & Border)“</em> für 100% Bildinhalt.',
      resEyebrow: 'AUFLÖSUNGS-BENCHMARKS',
      resHeading: '5X7 AUFLÖSUNGEN BEI VERSCHIEDENEN DPIS',
      compareHeading: 'VERGLEICH VON 5X7 MIT 4X6 & 8X10',
      rulerPrompt: 'Müssen Sie Bildmaße oder Rahmen exakt messen?',
      rulerCta: 'PIXEL-LINEAL →',
    },
    guide: {
      badge: '5X7 FOTOFORMAT-RATGEBER',
      headingPrefix: 'ALLES WICHTIGE ÜBER DAS ',
      headingAccent: '5X7 FOTOFORMAT',
      intro1:
        'Das 5x7-Fotoformat (im deutschsprachigen Raum als 13x18 cm bekannt) gehört zu den beliebtesten Porträtformaten für Tischrahmen, Grußkarten und klassische Porträts. Hier finden Sie alle Maße in cm, mm und Pixeln sowie eine Anleitung für unseren kostenlosen 5x7-Konverter.',
      intro2:
        'Größer als der Standardabzug 4x6 (10x15 cm), aber handlicher als 8x10-Wandbilder (20x25 cm), bietet 5x7 die ideale Balance. Mit einer exakt vorbereiteten 300-DPI-Datei erzielen Sie bei jedem Labor gestochen scharfe Ergebnisse.',
      whatIsHeading: 'WAS IST DAS 5X7 FOTOFORMAT?',
      whatIsP1Html:
        'Ein Standard-<strong>5x7-Foto</strong> misst exakt <strong>5,0 × 7,0 Zoll</strong>. Metrisch entspricht das <strong>12,70 × 17,78 cm</strong> (<strong>127,0 × 177,8 mm</strong>) bei einem Seitenverhältnis von <strong>5:7 (1:1,40)</strong>.',
      whatIsP2:
        'Es ist das Standardmaß für Tischbilderrahmen, Glückwunschkarten und Familienporträts in nahezu jedem Fotolabor.',
      whatIsTable: {
        imperialLabel: 'Imperial (Zoll)',
        imperialVal: '5.00 × 7.00 in',
        cmLabel: 'Metrisch (Zentimeter)',
        cmVal: '12.70 × 17.78 cm',
        mmLabel: 'Metrisch (Millimeter)',
        mmVal: '127.0 × 177.8 mm',
        pxLabel: 'Pixel @ 300 DPI',
        pxVal: '1500 × 2100 px',
        ratioLabel: 'Seitenverhältnis',
        ratioVal: '5:7 (1 : 1.40)',
      },
      pixelsHeading: '5X7 ZOLL FOTOFORMAT IN PIXELN',
      pixelsIntroHtml:
        'Die digitalen Pixelmaße hängen von der Druckauflösung (DPI/PPI) ab. Bei Laborqualität mit <strong>300 DPI</strong> gelten folgende Werte:',
      pixelsList: [
        { label: '300 DPI (Standard-Druckqualität)', value: '1500 × 2100 px' },
        { label: '300 DPI + 0,125″ Beschnitt (Randlos)', value: '1575 × 2175 px' },
        { label: '600 DPI (Fine-Art / Giclée)', value: '3000 × 4200 px' },
        { label: '200 DPI (Heimdrucker Entwurf)', value: '1000 × 1400 px' },
        { label: '150 DPI (Mindestauflösung)', value: '750 × 1050 px' },
      ],
      pixelsOutroHtml:
        'Hat ein Foto zu wenige Pixel, skaliert der Druckautomat es hoch und der Abzug wirkt unscharf. Unser <strong>5x7 Fotoformat-Konverter</strong> passt Ihr Bild vorab exakt an.',
      howToHeading: 'SO NUTZEN SIE DEN 5X7 FOTO-KONVERTER ONLINE',
      howToSub: 'Kostenlos • Im Browser • Kein Upload • Keine Registrierung',
      howToSteps: [
        { title: 'Öffnen Sie das 5x7-Online-Tool.', body: 'Unser Konverter läuft vollständig in Ihrem Browser – Ihre Bilder verlassen niemals Ihr Gerät.' },
        { title: 'Foto hochladen', body: '(JPEG, PNG oder WEBP) oder einfach per Drag-and-Drop einfügen.' },
        { title: 'Anpassungsmodus wählen.', body: '„Crop to Fill“ für randlose 5x7-Abzüge oder „Fit & Border“ für das gesamte Motiv mit Rahmen.' },
        { title: 'Auflösung festlegen.', body: '300 DPI für Laborabzüge (1500 × 2100 px) oder 600 DPI für Fine-Art (3000 × 4200 px).' },
        { title: 'Ausschnitt anpassen.', body: 'Verschieben Sie den Zuschnitt so, dass Gesichter und wichtige Details sicher im Rahmen bleiben.' },
        { title: 'Herunterladen.', body: 'Als hochwertiges JPG (100%) oder verlustfreies PNG exportieren.' },
      ],
      cmMmHeading: '5X7 FOTOFORMAT IN CM UND MM',
      cmMmIntroHtml:
        'Für metrische Rahmen und Papiere (1 Zoll = 25,4 mm) ergeben sich für das <strong>5x7 Fotoformat in cm und mm</strong>:',
      cmMmRows: [
        { label: '5x7 Fotoformat in cm', value: '12.70 × 17.78 cm' },
        { label: '5x7 Fotoformat in mm', value: '127.0 × 177.8 mm' },
        { label: '5x7 Fotoformat in Zoll', value: '5.00 × 7.00 in' },
      ],
      whyCrop2Heading: 'WARUM KAMERAFOTOS BEI 5X7 BESCHNITTEN WERDEN',
      whyCrop2P1Html:
        'Smartphones nutzen meist <strong>4:3</strong> und DSLRs <strong>3:2</strong>, während 5x7-Papier das Verhältnis <strong>5:7</strong> besitzt. Ohne Anpassung schneidet der Automat unkontrolliert ab.',
      whyCrop2P2Html:
        'Mit einem spezialisierten <strong>5x7 Konverter</strong> bestimmen Sie den Bildausschnitt selbst oder sichern jeden Pixel mit einem sauberen Rand.',
      tableHeading: '5X7 IM VERGLEICH ZU ANDEREN DRUCKFORMATEN',
      tableHeaders: {
        size: 'FORMAT',
        inches: 'ZOLL',
        cm: 'CM',
        pixels: 'PIXEL @ 300 DPI',
        bestFor: 'IDEAL FÜR',
      },
      tableRows: [
        { name: '4x6 Foto (10x15)', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'Schnappschüsse, Alben, Postkarten' },
        { name: '5x7 Foto (13x18)', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: 'Tischrahmen, Grußkarten, Porträts', highlight: true },
        { name: '8x10 Foto (20x25)', inches: '8 × 10 in', cm: '20.32 × 25.4 cm', pixels: '2400 × 3000 px', bestFor: 'Wandbilder, Urkunden' },
      ],
      faqHeading: 'HÄUFIGE FRAGEN ZUM 5X7 FOTOFORMAT',
      faqs: [
        {
          q: 'F: Wie groß ist ein 5x7 Foto in Pixeln?',
          a: 'A: Bei 300 DPI beträgt die Größe 1500 × 2100 px. Mit 0,125″ Beschnitt für randlosen Druck sind es 1575 × 2175 px.',
        },
        {
          q: 'F: Wie groß ist ein 5x7 Foto in cm?',
          a: 'A: 12,70 × 17,78 cm (127,0 × 177,8 mm), im Handel meist als 13 × 18 cm geführt.',
        },
        {
          q: 'F: Gibt es einen kostenlosen Online-Konverter für 5x7?',
          a: 'A: Ja. 4x6photosize bietet einen kostenlosen 5x7-Konverter, der zu 100% lokal im Browser ohne Server-Upload läuft.',
        },
        {
          q: 'F: Welches Seitenverhältnis hat ein 5x7 Foto?',
          a: 'A: 5:7 (1 : 1,40). Da Handys (4:3) und DSLRs (3:2) abweichen, empfiehlt sich vorheriges Zuschneiden.',
        },
        {
          q: 'F: Welche DPI-Zahl sollte ich für 5x7 wählen?',
          a: 'A: 300 DPI (1500 × 2100 px) für Standardabzüge und 600 DPI (3000 × 4200 px) für Fine-Art-Drucke.',
        },
      ],
      labsHeading: 'KOMPATIBILITÄT MIT FOTOLABOREN & RAHMEN',
      labsIntroHtml:
        'Das 5x7-Format wird weltweit von Fotodiensten und Rahmenherstellern unterstützt. Mit unserem <strong>5x7 Konverter</strong> erstellte Dateien passen perfekt für:',
      labsList: [
        { name: 'Walgreens / CVS', desc: '5x7-Abzüge mit 300 DPI, randlos oder mit Rand.' },
        { name: 'Shutterfly / Snapfish', desc: 'Online-Bestellung im Format 5x7.' },
        { name: 'Deutsche Drogerien & Labore (13x18 cm)', desc: 'Ideal für Standard-13×18-cm-Rahmen und Passepartouts.' },
        { name: 'Lokale Rahmenfachgeschäfte', desc: 'Standard-5x7-Wechselrahmen und Passepartout-Ausschnitte.' },
      ],
      labsOutro:
        'Eine vorbereitete 1500 × 2100 px Datei verhindert automatisches Nachskalieren am Kiosk und sichert gestochen scharfe Abzüge.',
      calcHeading: '5X7 PIXEL BEI BELIEBIGEN DPI BERECHNEN',
      calcIntro: 'Multiplizieren Sie einfach die Zoll-Maße mit der gewünschten DPI-Zahl:',
      calcWidth: 'Breite: 5 Zoll × DPI',
      calcHeight: 'Höhe: 7 Zoll × DPI',
      calcExamplesHtml: [
        'Beispiel @ 300 DPI: 5 × 300 = 1500 px, 7 × 300 = 2100 px &rarr; <strong>1500 × 2100 px</strong>',
        'Beispiel @ 600 DPI: 5 × 600 = 3000 px, 7 × 600 = 4200 px &rarr; <strong>3000 × 4200 px</strong>',
        'Beispiel @ 200 DPI: 5 × 200 = 1000 px, 7 × 200 = 1400 px &rarr; <strong>1000 × 1400 px</strong> (nur Entwurf)',
      ],
      calcOutroHtml:
        'Unser <strong>5x7 Online-Konverter</strong> übernimmt die Berechnung automatisch und exportiert die exakte Leinwand.',
      bestHeading: 'BEST PRACTICES FÜR SCHARFE 5X7 ABZÜGE',
      bestItems: [
        { title: '1. Mit hoher Auflösung starten', body: 'Verwenden Sie stets das größte Originalfoto und skalieren Sie keine kleinen Bilder künstlich hoch.' },
        { title: '2. Zuschnitt selbst steuern', body: 'Passen Sie 4:3- oder 3:2-Fotos manuell auf 5:7 an, damit keine Personen abgeschnitten werden.' },
        { title: '3. Mit 300 DPI exportieren', body: '1500 × 2100 px ist der optimale Standard für alle Labore und Rahmen.' },
        { title: '4. Maximale JPG-Qualität', body: 'Exportieren Sie mit 100% JPEG-Qualität oder verlustfrei als PNG.' },
        { title: '5. Privatsphäre wahren', body: '100% Browser-Verarbeitung – Ihre Familienfotos verlassen niemals Ihren Rechner.' },
        { title: '6. Beschnitt für randlosen Druck', body: 'Für randlose Laborabzüge 1575 × 2175 px mit 0,125″ Beschnittzugabe verwenden.' },
      ],
      ctaEyebrow: 'BEREIT ZUM SKALIEREN?',
      ctaHeadingPrefix: 'KONVERTIEREN SIE IHR BILD IN ',
      ctaHeadingAccent: '5X7 FOTOFORMAT',
      ctaButton: '5X7 KONVERTER VERWENDEN',
    },
  },

  pt: {
    seo: {
      title: 'Conversor de Tamanho Foto 5x7 — 1500x2100 px @ 300 DPI (13x18 cm em pixels) | 4x6photosize',
      description:
        'Conversor e redimensionador gratuito de tamanho de foto 5x7 (13x18 cm). Obtenha as medidas exatas em cm (12,70 × 17,78 cm), mm (127,0 × 177,8 mm) e pixels (1500 × 2100 px @ 300 DPI). 100% privado no navegador.',
      ogTitle: 'Conversor de Tamanho Foto 5x7 — 1500x2100 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Conversor online gratuito de tamanho foto 5x7. Medidas exatas em cm, mm e pixels (1500 × 2100 px @ 300 DPI). 100% local sem envio ao servidor.',
      twitterTitle: 'Conversor de Tamanho Foto 5x7 — 1500x2100 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Conversor online gratuito de tamanho foto 5x7. Medidas exatas em cm, mm e pixels (1500 × 2100 px @ 300 DPI). 100% local sem envio ao servidor.',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (Laboratório Comercial)', px: '1500 × 2100 px', quality: 'Alta qualidade padrão para laboratórios e revelação digital' },
      { ppi: '300 DPI + Sangria 0,125"', px: '1575 × 2175 px', quality: 'Corte sem bordas brancas com sangria completa (5,25 × 7,25")' },
      { ppi: '600 DPI (Fine Art Giclée)', px: '3000 × 4200 px', quality: 'Impressões de arquivo de museu em ultra alta definição' },
      { ppi: '200 DPI (Rascunho Bom)', px: '1000 × 1400 px', quality: 'Nitidez aceitável para impressoras jato de tinta domésticas' },
      { ppi: '150 DPI (Limite Mínimo)', px: '750 × 1050 px', quality: 'Resolução mínima aceitável para visualização' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0,67)', area: '24,0 sq in', comp: '5x7 tem 45,8% mais área de superfície' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0,71)', area: '35,0 sq in', comp: 'Seleção atual (Padrão porta-retratos e retrato)' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0,80)', area: '80,0 sq in', comp: '8x10 é 2,28× maior em área que 5x7' },
    ],
    specs: {
      eyebrow: 'ESPECIFICAÇÕES DIMENSIONAIS',
      heading: 'QUAL É O TAMANHO DE FOTO 5X7 EM PIXELS?',
      introHtml:
        'Uma cópia fotográfica padrão 5x7 mede <strong>5,0 &times; 7,0 polegadas</strong> (ou <strong>127,0 &times; 177,8 mm</strong> / <strong>12,70 &times; 17,78 cm</strong>). Na resolução comercial padrão (<strong>300 DPI</strong>), uma foto horizontal 7x5 tem <strong>2100 &times; 1500 pixels</strong> e um retrato vertical 5x7 tem <strong>1500 &times; 2100 pixels</strong>.',
      matrix: {
        inchesLabel: 'POLEGADAS:',
        inchesVal: '5.00 × 7.00 in',
        mmLabel: 'MILÍMETROS:',
        mmVal: '127.0 × 177.8 mm',
        cmLabel: 'CENTÍMETROS:',
        cmVal: '12.70 × 17.78 cm',
        ratioLabel: 'PROPORÇÃO:',
        ratioVal: '5:7 (1 : 1.40)',
        areaLabel: 'ÁREA:',
        areaVal: '35,00 sq in (225,8 cm²)',
      },
      whyCroppedHeading: 'POR QUE FOTOS DE CELULAR E DSLR SÃO CORTADAS NO 5X7?',
      whyCroppedP1Html:
        'Nem câmeras de smartphone (que fotografam em <strong>4:3</strong> ou 1,33:1) nem câmeras DSLR/mirrorless (que fotografam em <strong>3:2</strong> ou 1,50:1) correspondem à proporção <strong>5:7 (1:1,40)</strong> das cópias 5x7.',
      whyCroppedP2Html:
        'Ao enviar fotos sem ajuste para revelar, o quiosque automático corta partes do assunto ou adiciona bordas desiguais. Nosso estúdio permite escolher: use <em>"Cortar para preencher"</em> com enquadramento interativo, ou <em>"Ajustar com borda"</em> para manter 100% da foto em uma moldura branca ou preta.',
      resEyebrow: 'REFERÊNCIAS DE RESOLUÇÃO',
      resHeading: 'RESOLUÇÕES 5X7 EM VÁRIOS DPIS',
      compareHeading: 'COMO O 5X7 SE COMPARA AO 4X6 E 8X10',
      rulerPrompt: 'Precisa medir dimensões de imagem ou caixas delimitadoras?',
      rulerCta: 'RÉGUA DE PIXELS →',
    },
    guide: {
      badge: 'GUIA DE TAMANHO FOTO 5X7',
      headingPrefix: 'TUDO O QUE VOCÊ PRECISA SABER SOBRE O ',
      headingAccent: 'TAMANHO FOTO 5X7',
      intro1:
        'O tamanho de foto 5x7 (conhecido comercialmente como 13x18 cm) é uma das dimensões de retrato mais populares para porta-retratos de mesa, cartões e retratos formais. Seja procurando o tamanho em cm, mm ou pixels, este guia completo explica cada medida e como usar nosso conversor gratuito.',
      intro2:
        'Maior que a foto padrão 4x6 (10x15 cm) e mais compacta que o quadro 8x10 (20x25 cm), a foto 5x7 oferece o equilíbrio ideal. Preparar o arquivo corretamente garante resultados nítidos e consistentes em qualquer laboratório.',
      whatIsHeading: 'O QUE É O TAMANHO DE FOTO 5X7?',
      whatIsP1Html:
        'Uma <strong>foto 5x7</strong> padrão mede exatamente <strong>5,0 × 7,0 polegadas</strong>, o que equivale a <strong>12,70 × 17,78 cm</strong> (<strong>127,0 × 177,8 mm</strong>), com proporção <strong>5:7 (1:1,40)</strong>.',
      whatIsP2:
        'É o tamanho preferido para porta-retratos de mesa, cartões comemorativos e retratos de família na maioria dos laboratórios fotográficos.',
      whatIsTable: {
        imperialLabel: 'Imperial (polegadas)',
        imperialVal: '5.00 × 7.00 in',
        cmLabel: 'Métrico (centímetros)',
        cmVal: '12.70 × 17.78 cm',
        mmLabel: 'Métrico (milímetros)',
        mmVal: '127.0 × 177.8 mm',
        pxLabel: 'Pixels @ 300 DPI',
        pxVal: '1500 × 2100 px',
        ratioLabel: 'Proporção',
        ratioVal: '5:7 (1 : 1.40)',
      },
      pixelsHeading: 'TAMANHO DE FOTO 5X7 POLEGADAS EM PIXELS',
      pixelsIntroHtml:
        'As dimensões digitais dependem da resolução de impressão (DPI/PPI). Na qualidade padrão de laboratório de <strong>300 DPI</strong>, os valores são:',
      pixelsList: [
        { label: '300 DPI (Qualidade Padrão de Impressão)', value: '1500 × 2100 px' },
        { label: '300 DPI + Sangria 0,125″ (Sem bordas)', value: '1575 × 2175 px' },
        { label: '600 DPI (Fine-Art / Giclée)', value: '3000 × 4200 px' },
        { label: '200 DPI (Rascunho Jato de Tinta)', value: '1000 × 1400 px' },
        { label: '150 DPI (Limite Mínimo)', value: '750 × 1050 px' },
      ],
      pixelsOutroHtml:
        'Se enviar uma foto com poucos pixels, o quiosque ampliará a imagem e a cópia 5x7 ficará embaçada. Nosso <strong>conversor de tamanho foto 5x7</strong> ajusta tudo antes da impressão.',
      howToHeading: 'COMO USAR O CONVERSOR DE TAMANHO FOTO 5X7 ONLINE',
      howToSub: 'Grátis • No navegador • Sem upload • Sem cadastro',
      howToSteps: [
        { title: 'Abra a ferramenta online 5x7.', body: 'O conversor roda inteiramente no seu navegador — suas imagens nunca saem do dispositivo.' },
        { title: 'Envie sua foto', body: '(JPEG, PNG ou WEBP) arrastando e soltando na área de upload.' },
        { title: 'Escolha o modo de ajuste.', body: '"Crop to Fill" para impressão 5x7 sem bordas, ou "Fit & Border" para manter toda a foto com margem.' },
        { title: 'Defina a resolução.', body: '300 DPI para laboratório (1500 × 2100 px) ou 600 DPI para Fine-Art (3000 × 4200 px).' },
        { title: 'Ajuste o corte.', body: 'Deslize o recorte para manter rostos e detalhes importantes dentro do quadro.' },
        { title: 'Baixe.', body: 'Exporte em JPG de máxima qualidade (100%) ou PNG sem perdas.' },
      ],
      cmMmHeading: 'TAMANHO FOTO 5X7 EM CM E MM',
      cmMmIntroHtml:
        'Para corresponder a molduras e papéis métricos (1 polegada = 25,4 mm), o <strong>tamanho foto 5x7 em cm e mm</strong> é:',
      cmMmRows: [
        { label: 'Tamanho foto 5x7 em cm', value: '12.70 × 17.78 cm' },
        { label: 'Tamanho foto 5x7 em mm', value: '127.0 × 177.8 mm' },
        { label: 'Tamanho foto 5x7 em polegadas', value: '5.00 × 7.00 in' },
      ],
      whyCrop2Heading: 'POR QUE FOTOS DE CÂMERA SÃO CORTADAS EM 5X7',
      whyCrop2P1Html:
        'Celulares fotografam em <strong>4:3</strong> e DSLRs em <strong>3:2</strong>, enquanto o papel 5x7 usa proporção <strong>5:7</strong>. Sem ajuste prévio, o laboratório corta partes da imagem.',
      whyCrop2P2Html:
        'Usar um <strong>conversor de foto 5x7</strong> dedicado garante controle total do enquadramento ou permite adicionar bordas limpas.',
      tableHeading: 'TAMANHO FOTO 5X7 VS OUTRAS IMPRESSÕES POPULARES',
      tableHeaders: {
        size: 'TAMANHO',
        inches: 'POLEGADAS',
        cm: 'CM',
        pixels: 'PIXELS @ 300 DPI',
        bestFor: 'IDEAL PARA',
      },
      tableRows: [
        { name: 'Foto 4x6 (10x15)', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'Instantâneos, álbuns, cartões-postais' },
        { name: 'Foto 5x7 (13x18)', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: 'Porta-retratos, cartões, retratos', highlight: true },
        { name: 'Foto 8x10 (20x25)', inches: '8 × 10 in', cm: '20.32 × 25.4 cm', pixels: '2400 × 3000 px', bestFor: 'Quadros de parede, diplomas' },
      ],
      faqHeading: 'PERGUNTAS FREQUENTES SOBRE TAMANHO FOTO 5X7',
      faqs: [
        {
          q: 'P: Qual é o tamanho da foto 5x7 em pixels?',
          a: 'R: A 300 DPI padrão, é 1500 × 2100 px. Com sangria de 0,125″ para impressão sem bordas, é 1575 × 2175 px.',
        },
        {
          q: 'P: Qual é o tamanho da foto 5x7 em cm?',
          a: 'R: 12,70 × 17,78 cm (127,0 × 177,8 mm), comumente chamado de 13 × 18 cm.',
        },
        {
          q: 'P: Existe um conversor online gratuito de foto 5x7?',
          a: 'R: Sim. O 4x6photosize oferece um conversor online 100% gratuito que roda localmente no navegador, sem envio para servidor.',
        },
        {
          q: 'P: Qual é a proporção de uma foto 5x7?',
          a: 'R: 5:7 (1 : 1,40). Fotos de celular (4:3) e DSLR (3:2) precisam de ajuste para evitar cortes indesejados.',
        },
        {
          q: 'P: Qual DPI devo usar para cópias 5x7?',
          a: 'R: Use 300 DPI (1500 × 2100 px) para revelação padrão e 600 DPI (3000 × 4200 px) para impressão Fine-Art.',
        },
      ],
      labsHeading: 'COMPATIBILIDADE COM LABORATÓRIOS E MOLDURAS 5X7',
      labsIntroHtml:
        'O formato 5x7 é padrão mundial em quiosques e laboratórios fotográficos. Arquivos gerados no nosso <strong>conversor 5x7</strong> funcionam perfeitamente em:',
      labsList: [
        { name: 'Walgreens / CVS', desc: 'cópias 5x7 a 300 DPI, com ou sem borda.' },
        { name: 'Shutterfly / Snapfish', desc: 'pedidos online de impressão 5x7.' },
        { name: 'Laboratórios locais (13x18 cm)', desc: 'compatível com molduras e álbuns 13×18 cm.' },
        { name: 'Lojas de molduras', desc: 'aberturas padrão 5x7 polegadas e paspaturs.' },
      ],
      labsOutro:
        'Levar um arquivo já dimensionado em 1500 × 2100 px evita que o quiosque redimensione a imagem automaticamente.',
      calcHeading: 'COMO CALCULAR PIXELS 5X7 EM QUALQUER DPI',
      calcIntro: 'Multiplique cada dimensão em polegadas pelo DPI desejado:',
      calcWidth: 'Largura: 5 polegadas × DPI',
      calcHeight: 'Altura: 7 polegadas × DPI',
      calcExamplesHtml: [
        'Exemplo @ 300 DPI: 5 × 300 = 1500 px, 7 × 300 = 2100 px &rarr; <strong>1500 × 2100 px</strong>',
        'Exemplo @ 600 DPI: 5 × 600 = 3000 px, 7 × 600 = 4200 px &rarr; <strong>3000 × 4200 px</strong>',
        'Exemplo @ 200 DPI: 5 × 200 = 1000 px, 7 × 200 = 1400 px &rarr; <strong>1000 × 1400 px</strong> (rascunho)',
      ],
      calcOutroHtml:
        'Nosso conversor <strong>5x7 online</strong> faz a matemática automaticamente e exporta a tela exata.',
      bestHeading: 'BOAS PRÁTICAS PARA CÓPIAS 5X7 NÍTIDAS',
      bestItems: [
        { title: '1. Comece em alta resolução', body: 'Use sempre a maior foto original disponível sem ampliar imagens pequenas.' },
        { title: '2. Controle o recorte', body: 'Fotos 4:3 e 3:2 não batem com 5:7; ajuste o corte para preservar os rostos.' },
        { title: '3. Exporte em 300 DPI', body: '1500 × 2100 px é o padrão ideal para laboratórios e molduras.' },
        { title: '4. Qualidade JPG máxima', body: 'Exporte em JPEG 100% ou PNG sem perdas.' },
        { title: '5. Mantenha a privacidade', body: 'Processamento 100% no navegador — suas fotos nunca saem do dispositivo.' },
        { title: '6. Adicione sangria sem bordas', body: 'Para impressão sangrada, use 1575 × 2175 px com margem de 0,125″.' },
      ],
      ctaEyebrow: 'PRONTO PARA REDIMENSIONAR?',
      ctaHeadingPrefix: 'CONVERTA SUA IMAGEM PARA ',
      ctaHeadingAccent: 'TAMANHO FOTO 5X7',
      ctaButton: 'USAR CONVERSOR DE FOTO 5X7',
    },
  },

  ko: {
    seo: {
      title: '5x7 사진 크기 변환기 — 1500x2100 px @ 300 DPI (5x7인치 cm/mm/픽셀) | 4x6photosize',
      description:
        '무료 5x7 사진 크기 변환 및 리사이즈 도구. 정확한 5x7인치 cm (12.70 × 17.78 cm), mm (127.0 × 177.8 mm), 픽셀 (1500 × 2100 px @ 300 DPI) 변환을 지원합니다. 서버 업로드 없는 100% 브라우저 로컬 처리.',
      ogTitle: '5x7 사진 크기 변환기 — 1500x2100 px @ 300 DPI | 4x6photosize',
      ogDescription:
        '무료 온라인 5x7 사진 크기 변환기. cm, mm, 픽셀(1500 × 2100 px @ 300 DPI)로 정확한 5x7 인화 규격을 맞추세요. 100% 로컬 처리.',
      twitterTitle: '5x7 사진 크기 변환기 — 1500x2100 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        '무료 온라인 5x7 사진 크기 변환기. cm, mm, 픽셀(1500 × 2100 px @ 300 DPI)로 정확한 5x7 인화 규격을 맞추세요. 100% 로컬 처리.',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (상업용 인화소)', px: '1500 × 2100 px', quality: '사진관 및 온라인 인화 서비스 표준 고화질' },
      { ppi: '300 DPI + 0.125" 도련', px: '1575 × 2175 px', quality: '흰 여백 없는 전면 무테 인화 재단 규격 (5.25 × 7.25")' },
      { ppi: '600 DPI (파인아트 Giclée)', px: '3000 × 4200 px', quality: '박물관 보존용 초고해상도 아카이벌 프린트' },
      { ppi: '200 DPI (가정용 잉크젯)', px: '1000 × 1400 px', quality: '가정용 잉크젯 프린터에 적합한 선명도' },
      { ppi: '150 DPI (최소 기준)', px: '750 × 1050 px', quality: '일반 감상용 최소 허용 해상도' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0.67)', area: '24.0 sq in', comp: '5x7은 면적이 45.8% 더 넓음' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0.71)', area: '35.0 sq in', comp: '현재 선택 (탁상 액자 및 인물 사진 표준)' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0.80)', area: '80.0 sq in', comp: '8x10은 5x7보다 면적이 2.28배 큼' },
    ],
    specs: {
      eyebrow: '규격 및 치수 사양',
      heading: '5X7 사진 크기의 픽셀 규격은?',
      introHtml:
        '표준 5x7 사진 인화 크기는 <strong>5.0 &times; 7.0 인치</strong>(<strong>127.0 &times; 177.8 mm</strong> / <strong>12.70 &times; 17.78 cm</strong>)입니다. 상업용 표준 인화 해상도(<strong>300 DPI</strong>) 기준으로 가로 7x5 사진은 <strong>2100 &times; 1500 픽셀</strong>, 세로 5x7 인물 사진은 <strong>1500 &times; 2100 픽셀</strong>입니다.',
      matrix: {
        inchesLabel: '인치 (INCHES):',
        inchesVal: '5.00 × 7.00 in',
        mmLabel: '밀리미터 (MM):',
        mmVal: '127.0 × 177.8 mm',
        cmLabel: '센티미터 (CM):',
        cmVal: '12.70 × 17.78 cm',
        ratioLabel: '화면 비율:',
        ratioVal: '5:7 (1 : 1.40)',
        areaLabel: '표면적:',
        areaVal: '35.00 sq in (225.8 cm²)',
      },
      whyCroppedHeading: '스마트폰과 DSLR 사진이 5X7 인화 시 잘리는 이유는?',
      whyCroppedP1Html:
        '스마트폰 카메라(<strong>4:3</strong> 또는 1.33:1)와 일반 DSLR/미러리스 카메라(<strong>3:2</strong> 또는 1.50:1) 모두 5x7 인화지의 <strong>5:7 (1:1.40)</strong> 비율과 일치하지 않습니다.',
      whyCroppedP2Html:
        '비율을 맞추지 않고 키오스크로 보내면 자동 프로그램이 피사체 일부를 자르거나 불규칙한 여백을 넣습니다. 본 스튜디오에서는 드래그로 구도를 잡는 <em>"채우기 자르기(Crop to Fill)"</em> 또는 깔끔한 흰색·검정색 매트 테두리로 원본을 100% 보존하는 <em>"여백 맞춤(Fit & Border)"</em> 중 선택할 수 있습니다.',
      resEyebrow: '해상도 벤치마크',
      resHeading: 'DPI별 5X7 해상도 비교',
      compareHeading: '5X7 vs 4X6 및 8X10 비교',
      rulerPrompt: '이미지 크기나 영역을 정확히 측정해야 하나요?',
      rulerCta: '픽셀 자 →',
    },
    guide: {
      badge: '5X7 사진 크기 가이드',
      headingPrefix: '알아두어야 할 ',
      headingAccent: '5X7 사진 크기 모든 것',
      intro1:
        '5x7 사진 크기(13x18 cm)는 탁상용 액자, 엽서, 인물 사진에서 가장 널리 쓰이는 표준 규격입니다. cm, mm 단위의 실측 치수부터 300 DPI 기준 정확한 픽셀 수, 그리고 무료 온라인 5x7 사진 크기 변환기 사용법까지 한눈에 확인해 보세요.',
      intro2:
        '일반 4x6(4x6인치)보다 크고 8x10 벽걸이 액자보다 아담한 5x7은 존재감과 실용성의 균형이 뛰어납니다. 정확한 규격으로 파일을 준비하면 국내외 사진관과 온라인 인화소 어디서나 선명한 결과물을 얻을 수 있습니다.',
      whatIsHeading: '5X7 사진 크기란?',
      whatIsP1Html:
        '표준 <strong>5x7 사진</strong>은 정확히 <strong>5.0 × 7.0 인치</strong>입니다. 미터법으로는 <strong>12.70 × 17.78 cm</strong>(<strong>127.0 × 177.8 mm</strong>)이며, 가로세로 비율은 <strong>5:7 (1:1.40)</strong>입니다.',
      whatIsP2:
        '탁상 액자, 초대장, 가족 사진 및 공식 인물 사진 인화에 가장 많이 요청되는 표준 규격입니다.',
      whatIsTable: {
        imperialLabel: '인치 (Imperial)',
        imperialVal: '5.00 × 7.00 in',
        cmLabel: '센티미터 (cm)',
        cmVal: '12.70 × 17.78 cm',
        mmLabel: '밀리미터 (mm)',
        mmVal: '127.0 × 177.8 mm',
        pxLabel: '픽셀 @ 300 DPI',
        pxVal: '1500 × 2100 px',
        ratioLabel: '화면 비율',
        ratioVal: '5:7 (1 : 1.40)',
      },
      pixelsHeading: '5X7 인치 사진의 픽셀 크기',
      pixelsIntroHtml:
        '디지털 사진의 픽셀 크기는 인쇄 해상도(DPI/PPI)에 따라 달라집니다. 인화소 표준인 <strong>300 DPI</strong> 기준 픽셀 규격은 다음과 같습니다:',
      pixelsList: [
        { label: '300 DPI (표준 인화 화질)', value: '1500 × 2100 px' },
        { label: '300 DPI + 0.125″ 도련 (무테 인화)', value: '1575 × 2175 px' },
        { label: '600 DPI (파인아트 / 지클레)', value: '3000 × 4200 px' },
        { label: '200 DPI (가정용 잉크젯)', value: '1000 × 1400 px' },
        { label: '150 DPI (최소 허용 해상도)', value: '750 × 1050 px' },
      ],
      pixelsOutroHtml:
        '픽셀 수가 부족한 사진을 업로드하면 인화기에서 강제 확대되어 흐릿하게 출력됩니다. <strong>5x7 사진 크기 변환기</strong>로 인쇄 전 정확한 픽셀로 리사이즈하세요.',
      howToHeading: '온라인 5X7 사진 크기 변환기 사용 방법',
      howToSub: '무료 • 브라우저 내 처리 • 서버 업로드 없음 • 가입 불필요',
      howToSteps: [
        { title: '5x7 온라인 도구를 엽니다.', body: '모든 작업은 브라우저 내에서만 실행되므로 사진이 외부 서버로 전송되지 않습니다.' },
        { title: '사진 업로드', body: 'JPEG, PNG, WEBP 이미지를 드래그 앤 드롭하거나 선택하세요.' },
        { title: '맞춤 모드를 선택합니다.', body: '여백 없는 인화는 "Crop to Fill", 사진 전체 보존은 "Fit & Border"를 선택하세요.' },
        { title: '해상도를 설정합니다.', body: '일반 인화는 300 DPI(1500 × 2100 px), 고급 아트 인쇄는 600 DPI(3000 × 4200 px)를 선택합니다.' },
        { title: '자르기 위치를 조정합니다.', body: '인물의 얼굴과 주요 피사체가 5:7 프레임 안에 들어가도록 조절하세요.' },
        { title: '다운로드합니다.', body: '최고 화질 JPG(100%) 또는 무손실 PNG로 저장해 바로 인화하세요.' },
      ],
      cmMmHeading: '5X7 사진 크기 CM 및 MM 환산',
      cmMmIntroHtml:
        '미터법 액자 및 용지 규격에 맞추기 위해(1인치 = 25.4 mm) <strong>5x7 사진의 cm 및 mm 크기</strong>는 다음과 같습니다:',
      cmMmRows: [
        { label: '5x7 사진 크기 (cm)', value: '12.70 × 17.78 cm' },
        { label: '5x7 사진 크기 (mm)', value: '127.0 × 177.8 mm' },
        { label: '5x7 사진 크기 (인치)', value: '5.00 × 7.00 in' },
      ],
      whyCrop2Heading: '카메라 사진이 5X7에서 잘리는 이유',
      whyCrop2P1Html:
        '스마트폰은 <strong>4:3</strong>, DSLR은 <strong>3:2</strong> 비율로 촬영하지만 5x7 인화지는 <strong>5:7</strong> 비율입니다. 사전 조정 없이 인화하면 임의로 잘리거나 불균형한 테두리가 생깁니다.',
      whyCrop2P2Html:
        '전용 <strong>5x7 사진 크기 변환기</strong>를 사용하면 원하는 구도로 직접 자르거나 여백 모드로 모든 픽셀을 지킬 수 있습니다.',
      tableHeading: '5X7 vs 기타 인기 인화 크기 비교',
      tableHeaders: {
        size: '인화 크기',
        inches: '인치',
        cm: 'CM',
        pixels: '픽셀 @ 300 DPI',
        bestFor: '추천 용도',
      },
      tableRows: [
        { name: '4x6 사진', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: '스냅 사진, 앨범, 엽서' },
        { name: '5x7 사진', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: '탁상 액자, 카드, 인물 사진', highlight: true },
        { name: '8x10 사진', inches: '8 × 10 in', cm: '20.32 × 25.4 cm', pixels: '2400 × 3000 px', bestFor: '벽걸이 액자, 상장' },
      ],
      faqHeading: '5X7 사진 크기 자주 묻는 질문',
      faqs: [
        {
          q: 'Q: 5x7 사진 크기는 몇 픽셀인가요?',
          a: 'A: 표준 300 DPI 인화 해상도에서 1500 × 2100 px입니다. 무테 인화용 0.125″ 도련을 포함하면 1575 × 2175 px입니다.',
        },
        {
          q: 'Q: 5x7 사진 크기는 몇 cm인가요?',
          a: 'A: 12.70 × 17.78 cm(127.0 × 177.8 mm)이며, 국내에서는 보통 13 × 18 cm 규격으로 불립니다.',
        },
        {
          q: 'Q: 무료 온라인 5x7 사진 크기 변환기가 있나요?',
          a: 'A: 네. 4x6photosize는 서버 업로드 없이 100% 브라우저에서 동작하는 무료 5x7 변환기를 제공합니다.',
        },
        {
          q: 'Q: 5x7 사진의 화면 비율은 무엇인가요?',
          a: 'A: 5:7(1 : 1.40)입니다. 휴대폰(4:3)이나 DSLR(3:2) 사진과 다르므로 사전 리사이즈를 권장합니다.',
        },
        {
          q: 'Q: 5x7 인화 시 몇 DPI를 사용해야 하나요?',
          a: 'A: 일반 인화소 출력에는 300 DPI(1500 × 2100 px), 고급 파인아트 인쇄에는 600 DPI(3000 × 4200 px)를 사용하세요.',
        },
      ],
      labsHeading: '인화소 및 5X7 액자 호환성',
      labsIntroHtml:
        '5x7은 전 세계 대부분의 사진 인화소와 액자 규격에서 지원하는 표준 인물 포맷입니다. 본 <strong>5x7 변환기</strong>로 생성한 파일은 다음 환경에 바로 사용할 수 있습니다:',
      labsList: [
        { name: 'Walgreens / CVS', desc: '300 DPI 5x7 유테 및 무테 인화 지원.' },
        { name: 'Shutterfly / Snapfish', desc: '온라인 5x7 사진 인화 주문.' },
        { name: '국내 사진관 및 인화 사이트', desc: '표준 5x7(13×18 cm) 액자 및 인화지와 완벽 호환.' },
        { name: '액자 전문점', desc: '표준 5x7 프레임 및 매트 보드 규격.' },
      ],
      labsOutro:
        '미리 1500 × 2100 px로 맞춘 파일을 사용하면 인화기에서의 자동 리샘플링으로 인한 화질 저하를 방지할 수 있습니다.',
      calcHeading: '원하는 DPI에서 5X7 픽셀 계산하는 법',
      calcIntro: '각 인치 치수에 원하는 DPI를 곱하면 픽셀 크기를 구할 수 있습니다:',
      calcWidth: '가로: 5 인치 × DPI',
      calcHeight: '세로: 7 인치 × DPI',
      calcExamplesHtml: [
        '300 DPI 예시: 5 × 300 = 1500 px, 7 × 300 = 2100 px &rarr; <strong>1500 × 2100 px</strong>',
        '600 DPI 예시: 5 × 600 = 3000 px, 7 × 600 = 4200 px &rarr; <strong>3000 × 4200 px</strong>',
        '200 DPI 예시: 5 × 200 = 1000 px, 7 × 200 = 1400 px &rarr; <strong>1000 × 1400 px</strong> (테스트용)',
      ],
      calcOutroHtml:
        '사용자 지정 해상도가 필요할 때 활용하세요. <strong>5x7 온라인 변환기</strong>가 자동으로 계산해 정확한 캔버스로 내보냅니다.',
      bestHeading: '선명한 5X7 인화를 위한 모범 사례',
      bestItems: [
        { title: '1. 고해상도 원본 사용', body: '가장 큰 원본 사진을 사용하세요. 작은 이미지를 억지로 1500 × 2100 px로 키우면 화질이 떨어집니다.' },
        { title: '2. 직접 크롭 조절', body: '4:3 및 3:2 사진은 5:7과 다릅니다. 인물이 잘리지 않도록 구도를 맞추세요.' },
        { title: '3. 300 DPI로 내보내기', body: '1500 × 2100 px는 모든 인화소와 액자에 가장 이상적인 규격입니다.' },
        { title: '4. 최고 화질 JPG 사용', body: '100% 품질의 JPEG 또는 무손실 PNG로 저장하세요.' },
        { title: '5. 개인정보 보호', body: '100% 브라우저 내 처리로 가족 사진이 외부 서버에 저장되지 않습니다.' },
        { title: '6. 무테 인화는 도련 추가', body: '여백 없는 전면 인화에는 0.125″ 도련을 포함한 1575 × 2175 px를 사용하세요.' },
      ],
      ctaEyebrow: '리사이즈할 준비가 되셨나요?',
      ctaHeadingPrefix: '이미지를 ',
      ctaHeadingAccent: '5X7 사진 크기 로 변환',
      ctaButton: '5X7 변환기 사용하기',
    },
  },

  it: {
    seo: {
      title: 'Convertitore Formato Foto 5x7 — 1500x2100 px @ 300 DPI (13x18 cm in pixel) | 4x6photosize',
      description:
        'Convertitore e ridimensionatore gratuito per formato foto 5x7 (13x18 cm). Ottieni le dimensioni esatte in cm (12,70 × 17,78 cm), mm (127,0 × 177,8 mm) e pixel (1500 × 2100 px @ 300 DPI). 100% privato nel browser.',
      ogTitle: 'Convertitore Formato Foto 5x7 — 1500x2100 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Convertitore online gratuito per formato foto 5x7. Dimensioni esatte in cm, mm e pixel (1500 × 2100 px @ 300 DPI). 100% locale nel browser.',
      twitterTitle: 'Convertitore Formato Foto 5x7 — 1500x2100 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Convertitore online gratuito per formato foto 5x7. Dimensioni esatte in cm, mm e pixel (1500 × 2100 px @ 300 DPI). 100% locale nel browser.',
    },
    resolutionSpecs: [
      { ppi: '300 DPI (Laboratorio Commerciale)', px: '1500 × 2100 px', quality: 'Alta qualità standard per laboratori fotografici e stampa online' },
      { ppi: '300 DPI + Abbondanza 0,125"', px: '1575 × 2175 px', quality: 'Taglio al vivo senza bordi bianchi (5,25 × 7,25")' },
      { ppi: '600 DPI (Fine Art Giclée)', px: '3000 × 4200 px', quality: 'Stampe d’archivio museale ad altissima definizione' },
      { ppi: '200 DPI (Bozza Buona)', px: '1000 × 1400 px', quality: 'Nitidezza accettabile per stampanti inkjet domestiche' },
      { ppi: '150 DPI (Soglia Minima)', px: '750 × 1050 px', quality: 'Risoluzione minima accettabile per la visione' },
    ],
    printComparison: [
      { size: '4 x 6 in', px: '1200 × 1800 px', ratio: '2:3 (0,67)', area: '24,0 sq in', comp: '5x7 ha il 45,8% di superficie in più' },
      { size: '5 x 7 in', px: '1500 × 2100 px', ratio: '5:7 (0,71)', area: '35,0 sq in', comp: 'Selezione attuale (Standard scrivania e ritratti)' },
      { size: '8 x 10 in', px: '2400 × 3000 px', ratio: '4:5 (0,80)', area: '80,0 sq in', comp: '8x10 è 2,28× più grande in area rispetto a 5x7' },
    ],
    specs: {
      eyebrow: 'SPECIFICHE DIMENSIONALI',
      heading: 'QUAL È IL FORMATO FOTO 5X7 IN PIXEL?',
      introHtml:
        'Una stampa fotografica standard 5x7 misura <strong>5,0 &times; 7,0 pollici</strong> (ossia <strong>127,0 &times; 177,8 mm</strong> / <strong>12,70 &times; 17,78 cm</strong>). Alla risoluzione di stampa commerciale standard (<strong>300 DPI</strong>), una foto orizzontale 7x5 misura <strong>2100 &times; 1500 pixel</strong> e un ritratto verticale 5x7 misura <strong>1500 &times; 2100 pixel</strong>.',
      matrix: {
        inchesLabel: 'POLLICI:',
        inchesVal: '5.00 × 7.00 in',
        mmLabel: 'MILLIMETRI:',
        mmVal: '127.0 × 177.8 mm',
        cmLabel: 'CENTIMETRI:',
        cmVal: '12.70 × 17.78 cm',
        ratioLabel: 'PROPORZIONI:',
        ratioVal: '5:7 (1 : 1.40)',
        areaLabel: 'SUPERFICIE:',
        areaVal: '35,00 sq in (225,8 cm²)',
      },
      whyCroppedHeading: 'PERCHÉ LE FOTO DI SMARTPHONE E REFLEX VENGONO TAGLIATE SU 5X7?',
      whyCroppedP1Html:
        'Né gli smartphone (rapporto <strong>4:3</strong> o 1,33:1) né le fotocamere DSLR/mirrorless (rapporto <strong>3:2</strong> o 1,50:1) corrispondono al rapporto d’aspetto <strong>5:7 (1:1,40)</strong> delle stampe 5x7.',
      whyCroppedP2Html:
        'Inviando foto non adattate a un chiosco di stampa, il software taglia automaticamente parti del soggetto o aggiunge bordi irregolari. Il nostro studio ti permette di scegliere: usa <em>"Ritaglia per riempire"</em> con inquadratura interattiva, oppure <em>"Adatta con bordo"</em> per conservare il 100% della foto con un elegante passepartout bianco o nero.',
      resEyebrow: 'RIFERIMENTI DI RISOLUZIONE',
      resHeading: 'RISOLUZIONI 5X7 A DIVERSI DPI',
      compareHeading: 'CONFRONTO TRA 5X7, 4X6 E 8X10',
      rulerPrompt: 'Devi misurare le dimensioni di un’immagine o di un riquadro?',
      rulerCta: 'RIGHELLO PIXEL →',
    },
    guide: {
      badge: 'GUIDA FORMATO FOTO 5X7',
      headingPrefix: 'TUTTO QUELLO CHE C’È DA SAPERE SUL ',
      headingAccent: 'FORMATO FOTO 5X7',
      intro1:
        'Il formato foto 5x7 (noto in Italia come 13x18 cm) è una delle dimensioni per ritratti più popolari per cornici da tavolo, biglietti d’auguri e ritratti formali. Che tu stia cercando le misure in cm, mm o pixel, questa guida completa illustra ogni dettaglio e ti spiega come usare il nostro convertitore gratuito.',
      intro2:
        'Più grande della classica 4x6 (10x15 cm) ma più compatta della 8x10 (20x25 cm), la foto 5x7 offre il giusto equilibrio tra presenza e praticità. Preparare un file alle dimensioni esatte garantisce stampe nitide e ben centrate in qualsiasi laboratorio.',
      whatIsHeading: 'COS’È IL FORMATO FOTO 5X7?',
      whatIsP1Html:
        'Una <strong>foto 5x7</strong> standard misura esattamente <strong>5,0 × 7,0 pollici</strong>, equivalenti a <strong>12,70 × 17,78 cm</strong> (<strong>127,0 × 177,8 mm</strong>), con rapporto d’aspetto <strong>5:7 (1:1,40)</strong>.',
      whatIsP2:
        'È il formato di riferimento per cornici da scrivania, cartoline fotografiche e ritratti di famiglia nella maggior parte dei laboratori.',
      whatIsTable: {
        imperialLabel: 'Imperiale (pollici)',
        imperialVal: '5.00 × 7.00 in',
        cmLabel: 'Metrico (centimetri)',
        cmVal: '12.70 × 17.78 cm',
        mmLabel: 'Metrico (millimetri)',
        mmVal: '127.0 × 177.8 mm',
        pxLabel: 'Pixel @ 300 DPI',
        pxVal: '1500 × 2100 px',
        ratioLabel: 'Proporzioni',
        ratioVal: '5:7 (1 : 1.40)',
      },
      pixelsHeading: 'FORMATO FOTO 5X7 POLLICI IN PIXEL',
      pixelsIntroHtml:
        'Le dimensioni digitali dipendono dalla risoluzione di stampa (DPI/PPI). Alla qualità standard da laboratorio di <strong>300 DPI</strong>, le misure sono:',
      pixelsList: [
        { label: '300 DPI (Qualità Stampa Standard)', value: '1500 × 2100 px' },
        { label: '300 DPI + Abbondanza 0,125″ (Senza bordi)', value: '1575 × 2175 px' },
        { label: '600 DPI (Fine-Art / Giclée)', value: '3000 × 4200 px' },
        { label: '200 DPI (Bozza Inkjet Domestica)', value: '1000 × 1400 px' },
        { label: '150 DPI (Soglia Minima)', value: '750 × 1050 px' },
      ],
      pixelsOutroHtml:
        'Caricando una foto con pochi pixel, il chiosco la ingrandirà rendendo la stampa 5x7 sfocata. Il nostro <strong>convertitore formato foto 5x7</strong> ridimensiona e ritaglia l’immagine al valore esatto prima della stampa.',
      howToHeading: 'COME USARE IL CONVERTITORE FORMATO FOTO 5X7 ONLINE',
      howToSub: 'Gratuito • Nel browser • Nessun caricamento • Senza registrazione',
      howToSteps: [
        { title: 'Apri lo strumento online 5x7.', body: 'Il convertitore funziona interamente nel browser: le immagini non lasciano mai il tuo dispositivo.' },
        { title: 'Carica la tua foto', body: '(JPEG, PNG o WEBP) trascinandola nell’area dedicata.' },
        { title: 'Scegli la modalità di adattamento.', body: '"Crop to Fill" per stampa 5x7 al vivo, oppure "Fit & Border" per mantenere l’intera immagine con bordo.' },
        { title: 'Imposta la risoluzione.', body: '300 DPI per stampa da laboratorio (1500 × 2100 px) o 600 DPI per Fine-Art (3000 × 4200 px).' },
        { title: 'Regola il ritaglio.', body: 'Sposta l’inquadratura per mantenere volti e dettagli importanti all’interno della cornice.' },
        { title: 'Scarica.', body: 'Esporta in JPG alla massima qualità (100%) o PNG senza perdita.' },
      ],
      cmMmHeading: 'FORMATO FOTO 5X7 IN CM E MM',
      cmMmIntroHtml:
        'Per abbinare cornici e carte metriche (1 pollice = 25,4 mm), il <strong>formato foto 5x7 in cm e mm</strong> corrisponde a:',
      cmMmRows: [
        { label: 'Formato foto 5x7 in cm', value: '12.70 × 17.78 cm' },
        { label: 'Formato foto 5x7 in mm', value: '127.0 × 177.8 mm' },
        { label: 'Formato foto 5x7 in pollici', value: '5.00 × 7.00 in' },
      ],
      whyCrop2Heading: 'PERCHÉ LE FOTO VENGONO TAGLIATE IN 5X7',
      whyCrop2P1Html:
        'Gli smartphone scattano in <strong>4:3</strong> e le reflex in <strong>3:2</strong>, mentre la carta 5x7 usa il rapporto <strong>5:7</strong>. Senza adattamento, il laboratorio taglia automaticamente i bordi.',
      whyCrop2P2Html:
        'Con un <strong>convertitore foto 5x7</strong> dedicato controlli personalmente il ritaglio oppure scegli un bordo pulito per salvare ogni pixel.',
      tableHeading: 'FORMATO FOTO 5X7 VS ALTRE STAMPE POPOLARI',
      tableHeaders: {
        size: 'FORMATO',
        inches: 'POLLICI',
        cm: 'CM',
        pixels: 'PIXEL @ 300 DPI',
        bestFor: 'IDEALE PER',
      },
      tableRows: [
        { name: 'Foto 4x6 (10x15)', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'Istantanee, album, cartoline' },
        { name: 'Foto 5x7 (13x18)', inches: '5 × 7 in', cm: '12.70 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: 'Cornici da tavolo, biglietti, ritratti', highlight: true },
        { name: 'Foto 8x10 (20x25)', inches: '8 × 10 in', cm: '20.32 × 25.4 cm', pixels: '2400 × 3000 px', bestFor: 'Quadri da parete, diplomi' },
      ],
      faqHeading: 'DOMANDE FREQUENTI SUL FORMATO FOTO 5X7',
      faqs: [
        {
          q: 'D: Qual è la dimensione di una foto 5x7 in pixel?',
          a: 'R: A 300 DPI standard misura 1500 × 2100 px. Con 0,125″ di abbondanza per stampa al vivo misura 1575 × 2175 px.',
        },
        {
          q: 'D: Qual è la dimensione di una foto 5x7 in cm?',
          a: 'R: 12,70 × 17,78 cm (127,0 × 177,8 mm), comunemente chiamata 13 × 18 cm.',
        },
        {
          q: 'D: Esiste un convertitore online gratuito per foto 5x7?',
          a: 'R: Sì. 4x6photosize offre un convertitore 5x7 gratuito che funziona al 100% nel browser senza inviare file a nessun server.',
        },
        {
          q: 'D: Qual è il rapporto d’aspetto di una foto 5x7?',
          a: 'R: 5:7 (1 : 1,40). Le foto da telefono (4:3) e reflex (3:2) vanno ridimensionate prima della stampa per evitare tagli indesiderati.',
        },
        {
          q: 'D: Che DPI devo usare per stampe 5x7?',
          a: 'R: Usa 300 DPI (1500 × 2100 px) per stampe standard da laboratorio e 600 DPI (3000 × 4200 px) per stampe Fine-Art.',
        },
      ],
      labsHeading: 'COMPATIBILITÀ CON LABORATORI E CORNICI 5X7',
      labsIntroHtml:
        'Il formato 5x7 è uno standard universale nei laboratori fotografici. I file preparati con il nostro <strong>convertitore 5x7</strong> sono pronti per:',
      labsList: [
        { name: 'Walgreens / CVS', desc: 'stampe 5x7 a 300 DPI, con o senza bordi.' },
        { name: 'Shutterfly / Snapfish', desc: 'ordini di stampa 5x7 online.' },
        { name: 'Laboratori italiani (13x18 cm)', desc: 'compatibile con cornici e album 13×18 cm.' },
        { name: 'Corniciai locali', desc: 'aperture standard 5x7 pollici e passepartout.' },
      ],
      labsOutro:
        'Portare un file già dimensionato a 1500 × 2100 px evita il ricampionamento automatico al chiosco e preserva la nitidezza.',
      calcHeading: 'COME CALCOLARE I PIXEL 5X7 A QUALSIASI DPI',
      calcIntro: 'Moltiplica ciascuna dimensione in pollici per il DPI desiderato:',
      calcWidth: 'Larghezza: 5 pollici × DPI',
      calcHeight: 'Altezza: 7 pollici × DPI',
      calcExamplesHtml: [
        'Esempio @ 300 DPI: 5 × 300 = 1500 px, 7 × 300 = 2100 px &rarr; <strong>1500 × 2100 px</strong>',
        'Esempio @ 600 DPI: 5 × 600 = 3000 px, 7 × 600 = 4200 px &rarr; <strong>3000 × 4200 px</strong>',
        'Esempio @ 200 DPI: 5 × 200 = 1000 px, 7 × 200 = 1400 px &rarr; <strong>1000 × 1400 px</strong> (solo bozza)',
      ],
      calcOutroHtml:
        'Il nostro convertitore <strong>5x7 online</strong> gestisce automaticamente il calcolo ed esporta la tela esatta.',
      bestHeading: 'BUONE PRATICHE PER STAMPE 5X7 NITIDE',
      bestItems: [
        { title: '1. Parti dall’alta risoluzione', body: 'Usa sempre la foto originale più grande disponibile senza ingrandire immagini piccole.' },
        { title: '2. Controlla il ritaglio', body: 'Le foto 4:3 e 3:2 non combaciano con 5:7; regola il taglio per salvare i soggetti.' },
        { title: '3. Esporta a 300 DPI', body: '1500 × 2100 px è lo standard ideale per laboratori e cornici.' },
        { title: '4. Usa JPG qualità massima', body: 'Esporta in JPEG al 100% o PNG senza perdita.' },
        { title: '5. Mantieni la privacy', body: 'Elaborazione 100% nel browser — le tue foto non lasciano mai il dispositivo.' },
        { title: '6. Aggiungi abbondanza senza bordi', body: 'Per stampe al vivo usa 1575 × 2175 px con margine di 0,125″.' },
      ],
      ctaEyebrow: 'PRONTO A RIDIMENSIONARE?',
      ctaHeadingPrefix: 'CONVERTI LA TUA IMMAGINE IN ',
      ctaHeadingAccent: 'FORMATO FOTO 5X7',
      ctaButton: 'USA CONVERTITORE FOTO 5X7',
    },
  },
};
