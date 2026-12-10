import type { Lang } from '../ui';

export interface HomePageCopy {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    twitterTitle: string;
    twitterDescription: string;
  };
  techSpec: {
    badge: string;
    heading: string;
    introHtml: string;
    matrix: {
      row1Label: string;
      row1Value: string;
      row2Label: string;
      row2Value: string;
      row3Label: string;
      row3Value: string;
      row4Label: string;
      row4Value: string;
    };
    croppedTitle: string;
    croppedP1Html: string;
    croppedP2Html: string;
    benchmarksBadge: string;
    benchmarksHeading: string;
    ratioLabel: string;
    comparePrompt: string;
    compareCta: string;
  };
  printSizes: Array<{
    size: string;
    px300: string;
    ratio: string;
    bestFor: string;
    active: boolean;
  }>;
  toolsSection: {
    badge: string;
    heading: string;
    subheading: string;
    inBrowser: string;
    launchTool: string;
  };
  toolsCatalog: Array<{
    title: string;
    desc: string;
    href: string;
    icon: string;
  }>;
  guide: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    introP1: string;
    introP2: string;
    whatIs: {
      title: string;
      p1Html: string;
      p2: string;
      imperialLabel: string;
      imperialValue: string;
      cmLabel: string;
      cmValue: string;
      mmLabel: string;
      mmValue: string;
      pxLabel: string;
      pxValue: string;
      ratioLabel: string;
      ratioValue: string;
    };
    inPixels: {
      title: string;
      p1Html: string;
      rows: Array<{ label: string; value: string; tone: 'gold' | 'blue' | 'white' | 'muted' }>;
      p2Html: string;
    };
    howTo: {
      title: string;
      subtitle: string;
      steps: Array<{ lead: string; body: string }>;
    };
    cmMm: {
      title: string;
      p1Html: string;
      rows: Array<{ label: string; value: string }>;
    };
    whyCropped: {
      title: string;
      p1Html: string;
      p2Html: string;
    };
    comparison: {
      title: string;
      headers: [string, string, string, string, string];
      rows: Array<{
        name: string;
        inches: string;
        cm: string;
        pixels: string;
        bestFor: string;
        highlight: boolean;
      }>;
    };
    faq: {
      title: string;
      items: Array<{ q: string; a: string }>;
    };
    labs: {
      title: string;
      p1Html: string;
      list: Array<{ name: string; desc: string }>;
      p2: string;
    };
    dpiCalc: {
      title: string;
      p1: string;
      widthFormula: string;
      heightFormula: string;
      examples: Array<{ prefix: string; result: string; suffix?: string }>;
      p2Html: string;
    };
    bestPractices: {
      title: string;
      items: Array<{ title: string; body: string }>;
    };
    cta: {
      badge: string;
      headingPrefix: string;
      headingHighlight: string;
      button: string;
    };
  };
}

export const dict: Record<Lang, HomePageCopy> = {
  en: {
    meta: {
      title: '4x6 Photo Size Converter — 1200x1800 px @ 300 DPI (4x6 inch photo size in pixels) | 4x6photosize',
      description:
        'Free 4x6 photo size converter and resizer. Get exact 4x6 inch photo size in cm (10.16 × 15.24 cm), mm (101.6 × 152.4 mm), and pixels (1200 × 1800 px @ 300 DPI). Online 4x6 photo size converter — private, in-browser, no server upload. Formatted for Walgreens, CVS, Walmart, Costco kiosks.',
      ogTitle: '4x6 Photo Size Converter — 1200x1800 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Free online 4x6 photo size converter. 4x6 inch photo size in cm, mm, and pixels. Resize to exact 4x6 print dimensions (1200 × 1800 px @ 300 DPI). 100% private in-browser — no server upload.',
      twitterTitle: '4x6 Photo Size Converter — 1200x1800 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Free online 4x6 photo size converter. 4x6 inch photo size in cm, mm, and pixels. Resize to exact 4x6 print dimensions (1200 × 1800 px @ 300 DPI). 100% private in-browser.',
    },
    techSpec: {
      badge: 'PREPRESS SPECIFICATION',
      heading: 'WHAT IS 4X6 PHOTO SIZE IN PIXELS?',
      introHtml:
        'A standard 4x6 inch photographic print measures exactly <strong>4.0 &times; 6.0 inches</strong> (or <strong>101.6 &times; 152.4 mm</strong> / <strong>10.16 &times; 15.24 cm</strong>). In digital imaging, photo labs and commercial printers print at <strong>300 DPI</strong> (dots per inch) for maximum sharpness.',
      matrix: {
        row1Label: '300 DPI (STANDARD HIGH QUALITY):',
        row1Value: '1200 × 1800 PX',
        row2Label: '300 DPI + 0.125" BLEED (BORDERLESS LAB):',
        row2Value: '1275 × 1875 PX',
        row3Label: '600 DPI (FINE-ART GICLÉE PRINT):',
        row3Value: '2400 × 3600 PX',
        row4Label: 'ASPECT RATIO:',
        row4Value: '2:3 (1 : 1.50)',
      },
      croppedTitle: 'WHY DO PHONE PHOTOS GET CROPPED AT PRINT KIOSKS?',
      croppedP1Html:
        'Most modern smartphones (iPhones and Android devices) capture photos in a <strong>4:3 aspect ratio</strong>. However, standard photo paper is <strong>2:3 (4x6)</strong>. When you send a 4:3 photo to print at Walgreens, CVS, or Walmart, their automated machines zoom in and slice off up to 12% of your photo—frequently cutting off foreheads, hairstyles, or feet.',
      croppedP2Html:
        'By using our <strong>4x6photosize Studio</strong>, you can either custom-frame your crop with full control, or choose <em>"Fit &amp; Border"</em> to preserve every pixel with a clean classic white border.',
      benchmarksBadge: 'REFERENCE BENCHMARKS',
      benchmarksHeading: 'POPULAR PHOTO PRINT SIZES',
      ratioLabel: 'Ratio:',
      comparePrompt: 'Want to see how 4x6 compares visually against 5x7 or 8x10?',
      compareCta: 'COMPARE SIZES →',
    },
    printSizes: [
      { size: '4 x 6 in', px300: '1200 x 1800 px', ratio: '2:3 (1:1.5)', bestFor: 'Standard snapshot prints, albums, postcards', active: true },
      { size: '5 x 7 in', px300: '1500 x 2100 px', ratio: '5:7 (1:1.4)', bestFor: 'Desk frames, greeting cards, portraits', active: false },
      { size: '8 x 10 in', px300: '2400 x 3000 px', ratio: '4:5 (1:1.25)', bestFor: 'Wall art, formal portraits, diploma framing', active: false },
      { size: '2 x 3 in (Wallet)', px300: '600 x 900 px', ratio: '2:3 (1:1.5)', bestFor: 'Wallet keepsakes, mini photo gifts', active: false },
      { size: '11 x 14 in', px300: '4200 x 3300 px', ratio: '14:11 (1.27:1)', bestFor: 'Gallery prints, medium wall displays', active: false },
    ],
    toolsSection: {
      badge: 'SUITE OF PRECISION INSTRUMENTS',
      heading: 'EXPLORE COMPANION TOOLS',
      subheading: 'Inspired by PixelMeasures, enhanced with client-side zero-latency computing and dark Lamborghini styling.',
      inBrowser: '100% IN-BROWSER',
      launchTool: 'LAUNCH TOOL →',
    },
    toolsCatalog: [
      {
        title: 'PIXEL RULER',
        desc: 'Measure exact distances, bounding boxes, and coordinates on any uploaded image with zoom & pan.',
        href: '/tools/pixel-ruler/',
        icon: 'RULER',
      },
      {
        title: 'COMPARE SIZES',
        desc: 'Proportional visual side-by-side scale comparator for paper, screen, print, and photo formats.',
        href: '/tools/compare-sizes/',
        icon: 'SCALE',
      },
      {
        title: 'ASPECT RATIO CALCULATOR',
        desc: 'Instantly reduce arbitrary dimensions to simplest integer ratios (e.g. 1920x1080 to 16:9) with ratio lock.',
        href: '/tools/aspect-ratio-calculator/',
        icon: 'RATIO',
      },
      {
        title: 'DPI / PPI CALCULATOR',
        desc: 'Check print sharpness across pixels, physical inches/cm, and DPI quality thresholds.',
        href: '/tools/dpi-calculator/',
        icon: 'SHARP',
      },
      {
        title: 'PRINT BLEED CALCULATOR',
        desc: 'Calculate trim size, bleed margins (0.125"), and final canvas pixel dimensions for prepress setup.',
        href: '/tools/print-bleed-calculator/',
        icon: 'BLEED',
      },
      {
        title: 'KDP COVER CALCULATOR',
        desc: 'Calculate full Amazon KDP paperback/hardcover cover dimensions, spine thickness, and bleed.',
        href: '/tools/kdp-cover-calculator/',
        icon: 'BOOK',
      },
    ],
    guide: {
      badge: '4X6 PHOTO SIZE RESOURCE',
      headingPrefix: 'EVERYTHING YOU NEED TO KNOW ABOUT',
      headingHighlight: '4X6 PHOTO SIZE',
      introP1:
        'The 4x6 photo size is the most common standard snapshot print dimension in the world. Whether you are searching for 4x6 photo size in cm, 4x6 photo size in mm, or the exact 4x6 inch photo size in pixels, this complete reference guide walks you through every dimension, conversion, and printing specification you need — plus how to use our free 4x6 photo size converter online to resize your images in seconds.',
      introP2:
        'Despite the rise of digital sharing, the 4x6 photo remains the default choice for physical prints, photo albums, frames, and postcards. Retail labs built their entire kiosk infrastructure around the 4x6 photo size, which means a properly prepared 4x6 print produces consistent, predictable results at Walgreens, CVS, Walmart, Costco, and online services like Shutterfly and Snapfish. Understanding the exact dimensions — in inches, centimeters, millimeters, and pixels — is the first step to making sure your prints come out sharp, correctly cropped, and ready to frame.',
      whatIs: {
        title: 'WHAT IS 4X6 PHOTO SIZE?',
        p1Html:
          'A standard <strong>4x6 photo</strong> measures exactly <strong>4.0 × 6.0 inches</strong>. In metric terms, that is <strong>10.16 × 15.24 cm</strong> (<strong>4x6 photo size in cm</strong>) or <strong>101.6 × 152.4 mm</strong> (<strong>4x6 photo size in mm</strong>). The aspect ratio is <strong>2:3 (1:1.5)</strong>, meaning the height is 1.5 times the width.',
        p2: 'This is the default size used by retail photo kiosks at Walgreens, CVS, Walmart, and Costco, and it fits perfectly into standard 4x6 photo albums, frames, and postcard mailers. Because nearly every consumer photo lab is built around the 4x6 photo size, it remains the most requested print format for snapshots, family portraits, and vacation prints.',
        imperialLabel: 'Imperial (inches)',
        imperialValue: '4.0 × 6.0 in',
        cmLabel: 'Metric (centimeters)',
        cmValue: '10.16 × 15.24 cm',
        mmLabel: 'Metric (millimeters)',
        mmValue: '101.6 × 152.4 mm',
        pxLabel: 'Pixels @ 300 DPI',
        pxValue: '1200 × 1800 px',
        ratioLabel: 'Aspect Ratio',
        ratioValue: '2:3 (1 : 1.50)',
      },
      inPixels: {
        title: '4X6 INCH PHOTO SIZE IN PIXELS',
        p1Html:
          'Digital photo dimensions depend on print resolution (DPI/PPI). The most common question — <strong>4x6 inch photo size in pixels</strong> — has a standard answer at lab-quality 300 DPI:',
        rows: [
          { label: '300 DPI (Standard Print Quality)', value: '1200 × 1800 px', tone: 'gold' },
          { label: '300 DPI + 0.125″ Bleed (Borderless Lab)', value: '1275 × 1875 px', tone: 'blue' },
          { label: '600 DPI (Fine-Art / Giclée)', value: '2400 × 3600 px', tone: 'white' },
          { label: '150 DPI (Draft / Web Only)', value: '600 × 900 px', tone: 'muted' },
        ],
        p2Html:
          'If you upload a photo with too few pixels, the kiosk will upscale it and the print will look soft or pixelated. Our <strong>4x6 photo size converter</strong> helps you resize and crop to the exact pixel target before you print, so your 4x6 photo comes out sharp every time.',
      },
      howTo: {
        title: 'HOW TO USE THE 4X6 PHOTO SIZE CONVERTER ONLINE',
        subtitle: 'Free • In-browser • No upload • No account required',
        steps: [
          { lead: 'Open the 4x6 photo size online tool.', body: 'Our converter runs entirely in your browser — your images never leave your device.' },
          { lead: 'Upload your photo', body: '(JPEG, PNG, or WEBP) or drag and drop an image into the drop zone.' },
          { lead: 'Choose your fit mode.', body: 'Select "Crop to Fill" for a borderless 4x6 print, or "Fit & Border" to keep the whole photo with a white letterbox.' },
          { lead: 'Set resolution.', body: 'Use 300 DPI for lab-quality prints (1200 × 1800 px), or 600 DPI for fine-art output (2400 × 3600 px).' },
          { lead: 'Adjust the crop.', body: 'Slide the crop position so no faces or important details get cut off — especially important when converting phone photos (4:3 ratio) to 4x6 (2:3 ratio).' },
          { lead: 'Download.', body: 'Export as high-quality JPG (100% max) or lossless PNG, ready for Walgreens, CVS, Walmart, or Costco kiosks.' },
        ],
      },
      cmMm: {
        title: '4X6 PHOTO SIZE IN CM AND MM',
        p1Html:
          'Many international users need the <strong>4x6 photo size in cm</strong> or <strong>4x6 photo size in mm</strong> to match metric paper and frame standards. One inch equals exactly 25.4 mm, so:',
        rows: [
          { label: '4x6 photo size in cm', value: '10.16 × 15.24 cm' },
          { label: '4x6 photo size in mm', value: '101.6 × 152.4 mm' },
          { label: '4x6 photo size in inches', value: '4.0 × 6.0 in' },
        ],
      },
      whyCropped: {
        title: 'WHY PHONE PHOTOS GET CROPPED AT 4X6',
        p1Html:
          'Smartphones capture photos in a <strong>4:3 aspect ratio</strong>, but 4x6 photo paper uses a <strong>2:3 ratio</strong>. When you send a 4:3 phone photo to a kiosk, the machine zooms in and can cut off up to 12% of the image — often slicing off heads, feet, or the edges of group shots.',
        p2Html:
          'Using a dedicated <strong>4x6 photo size converter</strong> lets you control the crop yourself instead of letting an automated kiosk decide what gets removed. You can also choose "Fit &amp; Border" to preserve every pixel with a clean white border around the image.',
      },
      comparison: {
        title: '4X6 PHOTO SIZE VS OTHER POPULAR PRINTS',
        headers: ['PRINT SIZE', 'INCHES', 'CM', 'PIXELS @ 300 DPI', 'BEST FOR'],
        rows: [
          { name: '4x6 Photo', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'Snapshots, albums, postcards', highlight: true },
          { name: '5x7 Photo', inches: '5 × 7 in', cm: '12.7 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: 'Desk frames, portraits', highlight: false },
          { name: '8x10 Photo', inches: '8 × 10 in', cm: '20.32 × 25.4 cm', pixels: '2400 × 3000 px', bestFor: 'Wall art, diplomas', highlight: false },
          { name: 'Wallet (2x3)', inches: '2 × 3 in', cm: '5.08 × 7.62 cm', pixels: '600 × 900 px', bestFor: 'Mini keepsakes, gifts', highlight: false },
        ],
      },
      faq: {
        title: 'FREQUENTLY ASKED QUESTIONS ABOUT 4X6 PHOTO SIZE',
        items: [
          {
            q: 'Q: What is 4x6 photo size in pixels?',
            a: 'A: At the standard 300 DPI print resolution, 4x6 photo size in pixels is 1200 × 1800 px. With a 0.125″ bleed for borderless lab printing, it is 1275 × 1875 px.',
          },
          {
            q: 'Q: What is 4x6 photo size in cm?',
            a: 'A: 4x6 photo size in cm is 10.16 × 15.24 cm. In millimeters, that is 101.6 × 152.4 mm.',
          },
          {
            q: 'Q: Is there a free 4x6 photo size converter online?',
            a: 'A: Yes. 4x6photosize offers a free 4x6 photo size online converter that runs 100% in-browser. No images are uploaded to a server, so your photos stay private.',
          },
          {
            q: 'Q: What is the aspect ratio of a 4x6 photo?',
            a: 'A: A 4x6 photo has a 2:3 aspect ratio (1 : 1.50). Phone photos are usually 4:3, which is why they get cropped when printed at 4x6 unless you resize them first.',
          },
          {
            q: 'Q: What DPI should I use for 4x6 prints?',
            a: 'A: Use 300 DPI for standard retail kiosk prints (1200 × 1800 px). Use 600 DPI (2400 × 3600 px) for fine-art or professional lab output.',
          },
        ],
      },
      labs: {
        title: 'PRINT LABS & KIOSK COMPATIBILITY FOR 4X6',
        p1Html:
          'The 4x6 photo size is the native format of virtually every retail photo kiosk and minilab. When you prepare your image with our <strong>4x6 photo size converter</strong>, you are producing output that works natively at:',
        list: [
          { name: 'Walgreens', desc: '— 4x6 prints at 300 DPI, borderless or bordered.' },
          { name: 'CVS', desc: '— same-day 4x6 snapshot prints.' },
          { name: 'Walmart', desc: '— 4x6 prints from SD card, USB, or mobile upload.' },
          { name: 'Costco', desc: '— high-quality 4x6 photo center prints.' },
          { name: 'Shutterfly / Snapfish', desc: '— online 4x6 print ordering.' },
        ],
        p2: 'Bringing a pre-sized 1200 × 1800 px file means the kiosk does not need to resample or crop your image, which avoids the softness and head-truncation common with on-the-spot kiosk processing.',
      },
      dpiCalc: {
        title: 'HOW TO CALCULATE 4X6 PIXELS AT ANY DPI',
        p1: 'To find the pixel dimensions of a 4x6 photo at any resolution, multiply each inch dimension by the DPI:',
        widthFormula: 'Width: 4 inches × DPI',
        heightFormula: 'Height: 6 inches × DPI',
        examples: [
          { prefix: 'Example @ 300 DPI: 4 × 300 = 1200 px, 6 × 300 = 1800 px →', result: '1200 × 1800 px' },
          { prefix: 'Example @ 150 DPI: 4 × 150 = 600 px, 6 × 150 = 900 px →', result: '600 × 900 px', suffix: '(draft only)' },
          { prefix: 'Example @ 600 DPI: 4 × 600 = 2400 px, 6 × 600 = 3600 px →', result: '2400 × 3600 px' },
        ],
        p2Html:
          'Use this formula whenever you need a custom resolution. Our <strong>4x6 photo size online</strong> converter handles the math for you and exports the exact canvas you need.',
      },
      bestPractices: {
        title: 'BEST PRACTICES FOR SHARP 4X6 PRINTS',
        items: [
          { title: '1. Start high resolution', body: 'Use the largest original photo you have. Never upscale a tiny image to 1200 × 1800 px and expect lab quality.' },
          { title: '2. Control the crop', body: 'Phone photos are 4:3; 4x6 is 2:3. Choose your crop so faces and subjects stay inside the frame.' },
          { title: '3. Export at 300 DPI', body: '1200 × 1800 px is the sweet spot for Walgreens, CVS, Walmart, and Costco kiosks.' },
          { title: '4. Use JPG max quality', body: 'Export at 100% JPEG quality for the cleanest lab-ready file, or PNG for lossless output.' },
          { title: '5. Keep it private', body: 'Our converter runs 100% in-browser — your family photos never leave your device.' },
          { title: '6. Add bleed for borderless', body: 'For full-bleed lab prints, use 1275 × 1875 px with a 0.125″ bleed margin.' },
        ],
      },
      cta: {
        badge: 'READY TO RESIZE?',
        headingPrefix: 'CONVERT YOUR IMAGE TO',
        headingHighlight: '4X6 PHOTO SIZE',
        button: 'USE 4X6 PHOTO SIZE CONVERTER',
      },
    },
  },

  es: {
    meta: {
      title: 'Conversor de Tamaño Foto 4x6 — 1200x1800 px @ 300 DPI (10x15 cm en píxeles) | 4x6photosize',
      description:
        'Conversor y redimensionador gratuito de tamaño foto 4x6. Obtén las medidas exactas de foto 4x6 pulgadas en cm (10,16 × 15,24 cm), mm (101,6 × 152,4 mm) y píxeles (1200 × 1800 px @ 300 DPI). 100% privado en tu navegador, sin subir archivos.',
      ogTitle: 'Conversor de Tamaño Foto 4x6 — 1200x1800 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Conversor online gratuito de tamaño foto 4x6 en cm, mm y píxeles. Ajusta tus imágenes a 1200 × 1800 px @ 300 DPI en el navegador con privacidad total.',
      twitterTitle: 'Conversor de Tamaño Foto 4x6 — 1200x1800 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Conversor online gratuito de tamaño foto 4x6 en cm, mm y píxeles. Redimensiona a 1200 × 1800 px @ 300 DPI sin subir fotos al servidor.',
    },
    techSpec: {
      badge: 'ESPECIFICACIÓN DE PREIMPRESIÓN',
      heading: '¿CUÁL ES EL TAMAÑO FOTO 4X6 EN PÍXELES?',
      introHtml:
        'Una copia fotográfica estándar de 4x6 pulgadas (10x15 cm) mide exactamente <strong>4,0 &times; 6,0 pulgadas</strong> (<strong>101,6 &times; 152,4 mm</strong> / <strong>10,16 &times; 15,24 cm</strong>). En laboratorio digital, las impresoras trabajan a <strong>300 DPI</strong> para máxima nitidez.',
      matrix: {
        row1Label: '300 DPI (ALTA CALIDAD ESTÁNDAR):',
        row1Value: '1200 × 1800 PX',
        row2Label: '300 DPI + 0,125" SANGRADO (SIN BORDES):',
        row2Value: '1275 × 1875 PX',
        row3Label: '600 DPI (IMPRESIÓN FINE-ART GICLÉE):',
        row3Value: '2400 × 3600 PX',
        row4Label: 'RELACIÓN DE ASPECTO:',
        row4Value: '2:3 (1 : 1,50)',
      },
      croppedTitle: '¿POR QUÉ SE RECORTAN LAS FOTOS DEL MÓVIL EN LOS QUIOSCOS?',
      croppedP1Html:
        'La mayoría de los teléfonos modernos (iPhone y Android) capturan fotos en <strong>proporción 4:3</strong>. Sin embargo, el papel fotográfico 4x6 es <strong>2:3</strong>. Al enviar una foto 4:3 a un quiosco como Walgreens, CVS o Walmart, la máquina amplía y recorta hasta un 12% de la imagen, cortando cabezas o pies.',
      croppedP2Html:
        'Con nuestro <strong>Estudio de Precisión 4x6</strong> puedes encuadrar el recorte manualmente con control total o elegir <em>«Ajustar con borde»</em> para conservar cada píxel con un marco blanco clásico.',
      benchmarksBadge: 'REFERENCIAS DE IMPRESIÓN',
      benchmarksHeading: 'TAMAÑOS POPULARES DE FOTO',
      ratioLabel: 'Proporción:',
      comparePrompt: '¿Quieres comparar visualmente el tamaño 4x6 frente a 5x7 u 8x10?',
      compareCta: 'COMPARAR TAMAÑOS →',
    },
    printSizes: [
      { size: '4 x 6 in (10x15 cm)', px300: '1200 x 1800 px', ratio: '2:3 (1:1.5)', bestFor: 'Copias estándar, álbumes, postales', active: true },
      { size: '5 x 7 in (13x18 cm)', px300: '1500 x 2100 px', ratio: '5:7 (1:1.4)', bestFor: 'Marcos de escritorio, tarjetas, retratos', active: false },
      { size: '8 x 10 in (20x25 cm)', px300: '2400 x 3000 px', ratio: '4:5 (1:1.25)', bestFor: 'Cuadros de pared, diplomas, retratos', active: false },
      { size: '2 x 3 in (Cartera)', px300: '600 x 900 px', ratio: '2:3 (1:1.5)', bestFor: 'Fotos de cartera, mini recuerdos', active: false },
      { size: '11 x 14 in', px300: '4200 x 3300 px', ratio: '14:11 (1.27:1)', bestFor: 'Galería, cuadros medianos', active: false },
    ],
    toolsSection: {
      badge: 'SUITE DE INSTRUMENTOS DE PRECISIÓN',
      heading: 'EXPLORA LAS HERRAMIENTAS',
      subheading: 'Inspiradas en PixelMeasures, mejoradas con cálculo local de latencia cero y diseño oscuro de precisión.',
      inBrowser: '100% EN NAVEGADOR',
      launchTool: 'ABRIR HERRAMIENTA →',
    },
    toolsCatalog: [
      {
        title: 'REGLA DE PÍXELES',
        desc: 'Mide distancias exactas, áreas y coordenadas sobre cualquier imagen con zoom y desplazamiento.',
        href: '/tools/pixel-ruler/',
        icon: 'REGLA',
      },
      {
        title: 'COMPARAR TAMAÑOS',
        desc: 'Comparador visual proporcional lado a lado para formatos de papel, pantalla e impresión.',
        href: '/tools/compare-sizes/',
        icon: 'ESCALA',
      },
      {
        title: 'CALCULADORA DE PROPORCIÓN',
        desc: 'Reduce cualquier dimensión a su relación entera más simple (ej. 1920x1080 a 16:9) con bloqueo.',
        href: '/tools/aspect-ratio-calculator/',
        icon: 'RATIO',
      },
      {
        title: 'CALCULADORA DPI / PPI',
        desc: 'Comprueba la nitidez de impresión entre píxeles, pulgadas/cm y umbrales de calidad DPI.',
        href: '/tools/dpi-calculator/',
        icon: 'NITIDEZ',
      },
      {
        title: 'CALCULADORA DE SANGRADO',
        desc: 'Calcula tamaño de corte, margen de sangrado (0,125") y píxeles finales para preimpresión.',
        href: '/tools/print-bleed-calculator/',
        icon: 'SANGRADO',
      },
      {
        title: 'CALCULADORA PORTADA KDP',
        desc: 'Calcula dimensiones completas de portada Amazon KDP, grosor del lomo y sangrado.',
        href: '/tools/kdp-cover-calculator/',
        icon: 'LIBRO',
      },
    ],
    guide: {
      badge: 'GUÍA DE TAMAÑO FOTO 4X6',
      headingPrefix: 'TODO LO QUE DEBES SABER SOBRE EL',
      headingHighlight: 'TAMAÑO FOTO 4X6',
      introP1:
        'El tamaño foto 4x6 es el formato de copia fotográfica estándar más utilizado del mundo. Ya sea que busques las medidas de foto 4x6 en cm, en mm o el tamaño exacto en píxeles, esta guía completa te explica cada conversión y especificación de impresión, además de cómo usar nuestro conversor gratuito online.',
      introP2:
        'A pesar del auge digital, la foto 4x6 (10x15 cm) sigue siendo la opción predeterminada para álbumes, marcos y postales. Los laboratorios comerciales como Walgreens, CVS, Walmart, Costco y Shutterfly están calibrados en torno a este formato. Conocer sus dimensiones exactas garantiza copias nítidas y sin recortes indeseados.',
      whatIs: {
        title: '¿QUÉ ES EL TAMAÑO FOTO 4X6?',
        p1Html:
          'Una <strong>foto 4x6 estándar</strong> mide exactamente <strong>4,0 × 6,0 pulgadas</strong>. En sistema métrico equivale a <strong>10,16 × 15,24 cm</strong> o <strong>101,6 × 152,4 mm</strong>. Su relación de aspecto es <strong>2:3 (1:1,5)</strong>, es decir, el largo es 1,5 veces el ancho.',
        p2: 'Es la medida predeterminada en quioscos de revelado y encaja perfectamente en álbumes y portarretratos 10x15 cm.',
        imperialLabel: 'Imperial (pulgadas)',
        imperialValue: '4,0 × 6,0 in',
        cmLabel: 'Métrico (centímetros)',
        cmValue: '10,16 × 15,24 cm',
        mmLabel: 'Métrico (milímetros)',
        mmValue: '101,6 × 152,4 mm',
        pxLabel: 'Píxeles @ 300 DPI',
        pxValue: '1200 × 1800 px',
        ratioLabel: 'Relación de aspecto',
        ratioValue: '2:3 (1 : 1,50)',
      },
      inPixels: {
        title: 'TAMAÑO FOTO 4X6 EN PÍXELES',
        p1Html:
          'Las dimensiones digitales dependen de la resolución de impresión (DPI/PPI). A calidad profesional de laboratorio (300 DPI), el <strong>tamaño de foto 4x6 en píxeles</strong> es:',
        rows: [
          { label: '300 DPI (Calidad estándar de laboratorio)', value: '1200 × 1800 px', tone: 'gold' },
          { label: '300 DPI + 0,125″ Sangrado (Sin bordes)', value: '1275 × 1875 px', tone: 'blue' },
          { label: '600 DPI (Fine-Art / Giclée)', value: '2400 × 3600 px', tone: 'white' },
          { label: '150 DPI (Borrador / Solo web)', value: '600 × 900 px', tone: 'muted' },
        ],
        p2Html:
          'Si subes una imagen con pocos píxeles, el quiosco la ampliará y saldrá borrosa. Nuestro <strong>conversor de tamaño foto 4x6</strong> te permite ajustar y recortar al píxel exacto antes de imprimir.',
      },
      howTo: {
        title: 'CÓMO USAR EL CONVERSOR DE FOTO 4X6 ONLINE',
        subtitle: 'Gratis • En navegador • Sin subidas • Sin registro',
        steps: [
          { lead: 'Abre la herramienta online 4x6.', body: 'Funciona íntegramente en tu navegador; tus fotos nunca salen de tu dispositivo.' },
          { lead: 'Sube tu foto', body: '(JPEG, PNG o WEBP) o arrástrala directamente a la zona de carga.' },
          { lead: 'Elige el modo de ajuste.', body: 'Selecciona «Recortar para rellenar» para copias sin bordes, o «Ajustar con borde» para conservar toda la imagen.' },
          { lead: 'Configura la resolución.', body: 'Usa 300 DPI para copias estándar (1200 × 1800 px) o 600 DPI para impresiones artísticas (2400 × 3600 px).' },
          { lead: 'Ajusta el encuadre.', body: 'Desliza el área de recorte para no cortar rostros ni detalles al pasar de 4:3 (móvil) a 2:3 (4x6).' },
          { lead: 'Descarga.', body: 'Exporta en JPG al 100% de calidad o PNG sin pérdida, listo para cualquier laboratorio o quiosco.' },
        ],
      },
      cmMm: {
        title: 'TAMAÑO FOTO 4X6 EN CM Y MM',
        p1Html:
          'Para marcos y papel métrico internacional, necesitas el <strong>tamaño foto 4x6 en cm</strong> y <strong>mm</strong>. Como 1 pulgada equivale a 25,4 mm:',
        rows: [
          { label: 'Tamaño foto 4x6 en cm', value: '10,16 × 15,24 cm' },
          { label: 'Tamaño foto 4x6 en mm', value: '101,6 × 152,4 mm' },
          { label: 'Tamaño foto 4x6 en pulgadas', value: '4,0 × 6,0 in' },
        ],
      },
      whyCropped: {
        title: 'POR QUÉ SE RECORTAN LAS FOTOS DEL MÓVIL EN 4X6',
        p1Html:
          'Los móviles fotografían en <strong>proporción 4:3</strong>, mientras que el papel 4x6 usa <strong>proporción 2:3</strong>. Si envías una foto 4:3 sin adaptar, el quiosco recorta hasta un 12% de los bordes.',
        p2Html:
          'Usar un <strong>conversor de tamaño foto 4x6</strong> te da control total sobre el encuadre o te permite añadir un borde blanco limpio para no perder ni un píxel.',
      },
      comparison: {
        title: 'TAMAÑO FOTO 4X6 VS OTROS FORMATOS POPULARES',
        headers: ['TAMAÑO', 'PULGADAS', 'CM', 'PÍXELES @ 300 DPI', 'IDEAL PARA'],
        rows: [
          { name: 'Foto 4x6', inches: '4 × 6 in', cm: '10,16 × 15,24 cm', pixels: '1200 × 1800 px', bestFor: 'Copias estándar, álbumes, postales', highlight: true },
          { name: 'Foto 5x7', inches: '5 × 7 in', cm: '12,7 × 17,78 cm', pixels: '1500 × 2100 px', bestFor: 'Marcos de escritorio, retratos', highlight: false },
          { name: 'Foto 8x10', inches: '8 × 10 in', cm: '20,32 × 25,4 cm', pixels: '2400 × 3000 px', bestFor: 'Cuadros de pared, diplomas', highlight: false },
          { name: 'Cartera (2x3)', inches: '2 × 3 in', cm: '5,08 × 7,62 cm', pixels: '600 × 900 px', bestFor: 'Mini recuerdos, regalos', highlight: false },
        ],
      },
      faq: {
        title: 'PREGUNTAS FRECUENTES SOBRE EL TAMAÑO FOTO 4X6',
        items: [
          { q: 'P: ¿Cuál es el tamaño de foto 4x6 en píxeles?', a: 'R: A 300 DPI estándar, el tamaño 4x6 en píxeles es 1200 × 1800 px. Con sangrado de 0,125″ para impresión sin bordes es 1275 × 1875 px.' },
          { q: 'P: ¿Cuál es el tamaño de foto 4x6 en cm?', a: 'R: El tamaño 4x6 en cm es 10,16 × 15,24 cm (conocido comercialmente como 10x15 cm). En milímetros es 101,6 × 152,4 mm.' },
          { q: 'P: ¿Hay un conversor gratuito de foto 4x6 online?', a: 'R: Sí. 4x6photosize ofrece un conversor gratuito que funciona 100% en tu navegador sin subir imágenes a ningún servidor.' },
          { q: 'P: ¿Qué relación de aspecto tiene una foto 4x6?', a: 'R: Tiene proporción 2:3 (1 : 1,50). Las fotos del móvil suelen ser 4:3, por eso se recortan si no se ajustan antes.' },
          { q: 'P: ¿Qué DPI debo usar para imprimir 4x6?', a: 'R: Usa 300 DPI (1200 × 1800 px) para quioscos y laboratorios estándar, o 600 DPI (2400 × 3600 px) para impresión artística.' },
        ],
      },
      labs: {
        title: 'COMPATIBILIDAD CON LABORATORIOS Y QUIOSCOS',
        p1Html:
          'El formato 4x6 es el estándar nativo de prácticamente todos los quioscos de revelado. Al preparar tu imagen con nuestro <strong>conversor 4x6</strong> obtienes archivos compatibles con:',
        list: [
          { name: 'Walgreens', desc: '— copias 4x6 a 300 DPI, con o sin borde.' },
          { name: 'CVS', desc: '— copias instantáneas 4x6 en el mismo día.' },
          { name: 'Walmart', desc: '— impresión 4x6 desde USB, SD o móvil.' },
          { name: 'Costco', desc: '— copias de alta calidad en centro fotográfico.' },
          { name: 'Shutterfly / Snapfish', desc: '— pedidos online de copias 4x6.' },
        ],
        p2: 'Llevar un archivo ya preparado a 1200 × 1800 px evita que el quiosco remuestree o recorte tu foto automáticamente.',
      },
      dpiCalc: {
        title: 'CÓMO CALCULAR PÍXELES 4X6 A CUALQUIER DPI',
        p1: 'Para calcular los píxeles de una foto 4x6 a cualquier resolución, multiplica cada lado en pulgadas por el valor DPI:',
        widthFormula: 'Ancho: 4 pulgadas × DPI',
        heightFormula: 'Alto: 6 pulgadas × DPI',
        examples: [
          { prefix: 'Ejemplo @ 300 DPI: 4 × 300 = 1200 px, 6 × 300 = 1800 px →', result: '1200 × 1800 px' },
          { prefix: 'Ejemplo @ 150 DPI: 4 × 150 = 600 px, 6 × 150 = 900 px →', result: '600 × 900 px', suffix: '(solo borrador)' },
          { prefix: 'Ejemplo @ 600 DPI: 4 × 600 = 2400 px, 6 × 600 = 3600 px →', result: '2400 × 3600 px' },
        ],
        p2Html:
          'Usa esta fórmula cuando necesites una resolución personalizada. Nuestro <strong>conversor 4x6 online</strong> hace el cálculo automáticamente.',
      },
      bestPractices: {
        title: 'MEJORES PRÁCTICAS PARA COPIAS 4X6 NÍTIDAS',
        items: [
          { title: '1. Parte de alta resolución', body: 'Usa la foto original más grande posible. No amplíes imágenes pequeñas esperando calidad de laboratorio.' },
          { title: '2. Controla el recorte', body: 'El móvil es 4:3 y el 4x6 es 2:3. Ajusta el encuadre para proteger rostros y sujetos.' },
          { title: '3. Exporta a 300 DPI', body: '1200 × 1800 px es el estándar óptimo para quioscos y laboratorios.' },
          { title: '4. Usa JPG calidad máxima', body: 'Exporta al 100% en JPG o usa PNG sin pérdida para máxima fidelidad.' },
          { title: '5. Mantén la privacidad', body: 'Todo se procesa en tu navegador; tus fotos familiares no salen de tu dispositivo.' },
          { title: '6. Añade sangrado sin bordes', body: 'Para impresión a sangre completa usa 1275 × 1875 px con 0,125″ de margen.' },
        ],
      },
      cta: {
        badge: '¿LISTO PARA REDIMENSIONAR?',
        headingPrefix: 'CONVIERTE TU IMAGEN A',
        headingHighlight: 'TAMAÑO FOTO 4X6',
        button: 'USAR CONVERSOR 4X6',
      },
    },
  },

  ja: {
    meta: {
      title: '4x6 写真サイズ変換ツール — 1200x1800 px @ 300 DPI (KGサイズ・ピクセル換算) | 4x6photosize',
      description:
        '無料の4x6写真サイズ（KG判・はがき大）リサイズ＆変換ツール。4x6インチの正確なcm（10.16 × 15.24 cm）、mm（101.6 × 152.4 mm）、ピクセル数（1200 × 1800 px @ 300 DPI）に対応。サーバー送信なし・ブラウザ完結で安全。',
      ogTitle: '4x6 写真サイズ変換ツール — 1200x1800 px @ 300 DPI | 4x6photosize',
      ogDescription:
        '4x6写真サイズ（KG判）を300 DPIの1200 × 1800 pxにブラウザ上で高速リサイズ。100%ローカル処理でプライバシー保護。',
      twitterTitle: '4x6 写真サイズ変換ツール — 1200x1800 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        '4x6写真サイズをcm・mm・ピクセルで解説＆無料リサイズ。1200 × 1800 px @ 300 DPIに簡単変換。',
    },
    techSpec: {
      badge: 'プリプレス仕様',
      heading: '4X6 写真サイズのピクセル数は？',
      introHtml:
        '標準的な4x6インチ写真プリント（日本のKGサイズに近い規格）は、正確に <strong>4.0 &times; 6.0 インチ</strong>（<strong>101.6 &times; 152.4 mm</strong> / <strong>10.16 &times; 15.24 cm</strong>）です。写真ラボや商業印刷では最高画質のため <strong>300 DPI</strong> で出力します。',
      matrix: {
        row1Label: '300 DPI（標準・高品質プリント）:',
        row1Value: '1200 × 1800 PX',
        row2Label: '300 DPI + 0.125" 塗り足し（フチなし）:',
        row2Value: '1275 × 1875 PX',
        row3Label: '600 DPI（ファインアート・ジークレー）:',
        row3Value: '2400 × 3600 PX',
        row4Label: 'アスペクト比:',
        row4Value: '2:3 (1 : 1.50)',
      },
      croppedTitle: 'スマホ写真をプリントすると端が切れる理由',
      croppedP1Html:
        '現代のスマートフォン（iPhone・Android）の標準カメラは <strong>4:3 の比率</strong>で撮影します。一方、4x6写真用紙は <strong>2:3</strong> です。そのまま店頭プリント機へ送ると自動拡大され、最大12%が切り落とされて顔や足が切れる原因になります。',
      croppedP2Html:
        '<strong>精密 4x6 スタジオ</strong>を使えば、トリミング位置を細かく指定したり、<em>「余白フィット」</em>を選んで白いフチ付きで全ピクセルを残すことができます。',
      benchmarksBadge: 'リファレンス基準',
      benchmarksHeading: '主な写真プリントサイズ',
      ratioLabel: '比率:',
      comparePrompt: '4x6と5x7や8x10の大きさの違いを視覚的に比較しませんか？',
      compareCta: 'サイズを比較する →',
    },
    printSizes: [
      { size: '4 x 6 in (KG)', px300: '1200 x 1800 px', ratio: '2:3 (1:1.5)', bestFor: '標準スナップ、アルバム、ポストカード', active: true },
      { size: '5 x 7 in (2L相当)', px300: '1500 x 2100 px', ratio: '5:7 (1:1.4)', bestFor: 'フォトフレーム、グリーティングカード', active: false },
      { size: '8 x 10 in (六切)', px300: '2400 x 3000 px', ratio: '4:5 (1:1.25)', bestFor: '壁掛け、記念写真、賞状額', active: false },
      { size: '2 x 3 in (カード)', px300: '600 x 900 px', ratio: '2:3 (1:1.5)', bestFor: '財布用ミニ写真、ギフト', active: false },
      { size: '11 x 14 in', px300: '4200 x 3300 px', ratio: '14:11 (1.27:1)', bestFor: 'ギャラリー展示、中型パネル', active: false },
    ],
    toolsSection: {
      badge: '精密計測ツール群',
      heading: '関連プリプレスツール',
      subheading: '100%クライアントサイド処理によるゼロ遅延の計測・計算ツール。',
      inBrowser: '100% ブラウザ処理',
      launchTool: 'ツールを開く →',
    },
    toolsCatalog: [
      { title: 'ピクセル定規', desc: 'アップロードした画像上の距離・矩形・座標をズーム＆パンで正確に計測。', href: '/tools/pixel-ruler/', icon: '定規' },
      { title: 'サイズ比較', desc: '用紙・画面・印刷・写真フォーマットを実寸比率で並べて視覚比較。', href: '/tools/compare-sizes/', icon: '比較' },
      { title: 'アスペクト比計算機', desc: '任意の解像度を最小整数比（例：1920x1080 → 16:9）へ瞬時に約分・比率ロック。', href: '/tools/aspect-ratio-calculator/', icon: '比率' },
      { title: 'DPI / PPI 計算機', desc: 'ピクセル数・実寸（インチ/cm）・DPI品質基準から印刷の鮮明さを判定。', href: '/tools/dpi-calculator/', icon: '解像度' },
      { title: '塗り足し計算機', desc: '仕上がりサイズ、0.125"塗り足し、入稿用キャンバスピクセル数を算出。', href: '/tools/print-bleed-calculator/', icon: '塗り足し' },
      { title: 'KDP 表紙計算機', desc: 'Amazon KDP ペーパーバック・ハードカバーの背表紙幅と表紙全体サイズを計算。', href: '/tools/kdp-cover-calculator/', icon: '書籍' },
    ],
    guide: {
      badge: '4X6 写真サイズ完全ガイド',
      headingPrefix: '知っておきたい',
      headingHighlight: '4X6 写真サイズのすべて',
      introP1:
        '4x6写真サイズは世界で最も一般的なスナッププリント規格です。cm・mmでの実寸や300 DPIでのピクセル数、スマホ写真を切り落とさずに印刷するためのリサイズ方法まで、必要な仕様を網羅しています。',
      introP2:
        'デジタル共有が主流となった今でも、アルバム・額縁・ポストカードの標準は4x6です。Walgreens、CVS、Walmart、Costcoなどのプリント機も4x6を基準に設計されているため、事前に1200×1800 pxへ整えておくことで確実な仕上がりになります。',
      whatIs: {
        title: '4X6 写真サイズとは？',
        p1Html:
          '標準の<strong>4x6写真</strong>は正確に <strong>4.0 × 6.0 インチ</strong>です。メートル法では <strong>10.16 × 15.24 cm</strong>、ミリメートルでは <strong>101.6 × 152.4 mm</strong> となります。縦横比は <strong>2:3 (1:1.5)</strong> です。',
        p2: '店頭キオスク端末の標準サイズであり、一般的な4x6フォトアルバムやフレームにぴったり収まります。',
        imperialLabel: 'ヤード・ポンド法 (インチ)',
        imperialValue: '4.0 × 6.0 in',
        cmLabel: 'メートル法 (cm)',
        cmValue: '10.16 × 15.24 cm',
        mmLabel: 'メートル法 (mm)',
        mmValue: '101.6 × 152.4 mm',
        pxLabel: 'ピクセル @ 300 DPI',
        pxValue: '1200 × 1800 px',
        ratioLabel: 'アスペクト比',
        ratioValue: '2:3 (1 : 1.50)',
      },
      inPixels: {
        title: '4X6 写真サイズのピクセル数',
        p1Html:
          'デジタル画像の必要ピクセル数は印刷解像度（DPI/PPI）によって決まります。ラボ品質の <strong>300 DPI</strong> における標準値は以下の通りです。',
        rows: [
          { label: '300 DPI（標準プリント品質）', value: '1200 × 1800 px', tone: 'gold' },
          { label: '300 DPI + 0.125″ 塗り足し（フチなし）', value: '1275 × 1875 px', tone: 'blue' },
          { label: '600 DPI（ファインアート / ジークレー）', value: '2400 × 3600 px', tone: 'white' },
          { label: '150 DPI（ドラフト / Web用）', value: '600 × 900 px', tone: 'muted' },
        ],
        p2Html:
          '画素数が不足するとプリント時に拡大処理が入りぼやけます。当サイトの<strong>4x6写真サイズ変換ツール</strong>で事前に最適なピクセル数へ調整しましょう。',
      },
      howTo: {
        title: 'オンライン 4X6 写真変換ツールの使い方',
        subtitle: '無料 • ブラウザ完結 • アップロード不要 • 登録不要',
        steps: [
          { lead: '4x6オンライン変換ツールを開く。', body: 'すべてブラウザ上で動作するため、画像が外部サーバーへ送信されることはありません。' },
          { lead: '写真を読み込む', body: '（JPEG / PNG / WEBP）またはドロップゾーンへドラッグ＆ドロップします。' },
          { lead: 'フィットモードを選択。', body: 'フチなし全面なら「全面トリミング」、画像全体を残すなら「余白フィット」を選びます。' },
          { lead: '解像度を設定。', body: '通常のラボ印刷は 300 DPI（1200 × 1800 px）、美術印刷は 600 DPI（2400 × 3600 px）を選択。' },
          { lead: 'トリミング位置を調整。', body: '4:3のスマホ写真から2:3へ変換する際、顔や被写体が切れないよう位置を微調整します。' },
          { lead: 'ダウンロード。', body: '最高品質JPG（100%）または可逆PNGで書き出せば、そのまま店頭・ネットプリントに入稿できます。' },
        ],
      },
      cmMm: {
        title: '4X6 写真サイズの CM・MM 換算',
        p1Html:
          '1インチ＝25.4 mm のため、メートル法のフレームや用紙規格に合わせる場合の <strong>4x6写真サイズ（cm / mm）</strong> は次の通りです。',
        rows: [
          { label: '4x6 写真サイズ (cm)', value: '10.16 × 15.24 cm' },
          { label: '4x6 写真サイズ (mm)', value: '101.6 × 152.4 mm' },
          { label: '4x6 写真サイズ (インチ)', value: '4.0 × 6.0 in' },
        ],
      },
      whyCropped: {
        title: 'スマホ写真が4X6で切れてしまう理由',
        p1Html:
          'スマホ写真の多くは <strong>4:3</strong> なのに対し、4x6用紙は <strong>2:3</strong> です。そのまま印刷すると機械が自動拡大し、最大12%がカットされます。',
        p2Html:
          '専用の<strong>4x6変換ツール</strong>を使えば、自分でトリミング位置を決めたり「余白フィット」で全画面を残したりできます。',
      },
      comparison: {
        title: '4X6 写真サイズと他サイズの比較',
        headers: ['サイズ名', 'インチ', 'CM', 'ピクセル @ 300 DPI', '主な用途'],
        rows: [
          { name: '4x6 写真 (KG)', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: 'スナップ、アルバム、ポストカード', highlight: true },
          { name: '5x7 写真', inches: '5 × 7 in', cm: '12.7 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: '卓上フレーム、ポートレート', highlight: false },
          { name: '8x10 写真', inches: '8 × 10 in', cm: '20.32 × 25.4 cm', pixels: '2400 × 3000 px', bestFor: '壁掛け、賞状・記念写真', highlight: false },
          { name: 'ウォレット (2x3)', inches: '2 × 3 in', cm: '5.08 × 7.62 cm', pixels: '600 × 900 px', bestFor: 'ミニ写真、ギフト', highlight: false },
        ],
      },
      faq: {
        title: '4X6 写真サイズに関するよくある質問',
        items: [
          { q: 'Q: 4x6写真サイズのピクセル数は？', a: 'A: 標準の300 DPIでは 1200 × 1800 px です。フチなし印刷用の0.125インチ塗り足しを含めると 1275 × 1875 px になります。' },
          { q: 'Q: 4x6写真サイズは何cmですか？', a: 'A: 10.16 × 15.24 cm（101.6 × 152.4 mm）です。' },
          { q: 'Q: 無料で使えるオンライン4x6変換ツールはありますか？', a: 'A: はい。4x6photosizeの4x6変換ツールは完全無料・ブラウザ完結で、画像をサーバーに送信しません。' },
          { q: 'Q: 4x6写真のアスペクト比は？', a: 'A: 2:3（1 : 1.50）です。スマホの4:3とは異なるため事前のリサイズが推奨されます。' },
          { q: 'Q: 4x6プリントに適したDPIは？', a: 'A: 店頭・一般ラボは 300 DPI（1200 × 1800 px）、美術印刷は 600 DPI（2400 × 3600 px）が推奨です。' },
        ],
      },
      labs: {
        title: 'プリントラボ・店頭機との互換性',
        p1Html:
          '4x6は世界中のプリント機の標準規格です。当スタジオの<strong>4x6変換ツール</strong>で作成したデータは以下でそのまま印刷できます。',
        list: [
          { name: 'Walgreens', desc: '— 300 DPI 4x6プリント（フチなし／フチあり）' },
          { name: 'CVS', desc: '— 当日仕上げ4x6スナッププリント' },
          { name: 'Walmart', desc: '— SDカード・USB・スマホからの4x6印刷' },
          { name: 'Costco', desc: '— 高画質4x6フォトセンタープリント' },
          { name: 'Shutterfly / Snapfish', desc: '— オンライン4x6プリント注文' },
        ],
        p2: 'あらかじめ 1200 × 1800 px に整えておくことで、店頭機による意図しないリサンプルや顔切れを防げます。',
      },
      dpiCalc: {
        title: '任意のDPIで4X6のピクセル数を計算する方法',
        p1: '任意の解像度における4x6のピクセル数は、インチ寸法にDPIを掛けるだけで求められます。',
        widthFormula: '幅: 4 インチ × DPI',
        heightFormula: '高さ: 6 インチ × DPI',
        examples: [
          { prefix: '300 DPI の例: 4 × 300 = 1200 px, 6 × 300 = 1800 px →', result: '1200 × 1800 px' },
          { prefix: '150 DPI の例: 4 × 150 = 600 px, 6 × 150 = 900 px →', result: '600 × 900 px', suffix: '（テスト印刷用）' },
          { prefix: '600 DPI の例: 4 × 600 = 2400 px, 6 × 600 = 3600 px →', result: '2400 × 3600 px' },
        ],
        p2Html: 'カスタム解像度が必要な際にご活用ください。当サイトの<strong>4x6オンライン変換ツール</strong>なら計算不要で出力できます。',
      },
      bestPractices: {
        title: '4X6写真をくっきり印刷する6つのコツ',
        items: [
          { title: '1. 高解像度の元画像を使う', body: '可能な限り元の大きな画像を使用してください。小さい画像の拡大は画質低下の原因になります。' },
          { title: '2. トリミングを自分で管理', body: 'スマホの4:3から2:3への変換時に、人物や被写体が枠内に収まるよう調整しましょう。' },
          { title: '3. 300 DPI で書き出す', body: '1200 × 1800 px が店頭キオスクや写真ラボの最適値です。' },
          { title: '4. JPG最高画質を選ぶ', body: 'JPG 100%品質または可逆圧縮PNGで書き出すと最も鮮明に印刷できます。' },
          { title: '5. プライバシーを守る', body: '100%ブラウザ内処理のため、大切な家族写真が外部に送信されることはありません。' },
          { title: '6. フチなし印刷には塗り足しを', body: '完全フチなし印刷の場合は 0.125″ 塗り足し込みの 1275 × 1875 px を使用してください。' },
        ],
      },
      cta: {
        badge: 'リサイズを始めましょう',
        headingPrefix: '画像を最適な',
        headingHighlight: '4X6 写真サイズへ変換',
        button: '4X6 変換ツールを使う',
      },
    },
  },

  zh: {
    meta: {
      title: '4x6 照片尺寸转换器 — 1200x1800 px @ 300 DPI (6寸照片像素与厘米换算) | 4x6photosize',
      description:
        '免费在线 4x6 照片尺寸转换与调整工具。获取精确的 4x6 英寸照片厘米尺寸（10.16 × 15.24 cm）、毫米尺寸（101.6 × 152.4 mm）与像素尺寸（1200 × 1800 px @ 300 DPI）。100% 浏览器本地处理，无需上传服务器。',
      ogTitle: '4x6 照片尺寸转换器 — 1200x1800 px @ 300 DPI | 4x6photosize',
      ogDescription:
        '免费在线 4x6 照片尺寸转换器，支持 1200 × 1800 px @ 300 DPI 精准裁切与白边适配，100% 本地隐私保护。',
      twitterTitle: '4x6 照片尺寸转换器 — 1200x1800 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        '在线调整 4x6 照片尺寸（10.16 × 15.24 cm / 1200 × 1800 px @ 300 DPI），完全在浏览器内完成。',
    },
    techSpec: {
      badge: '印前规格说明',
      heading: '4X6 照片尺寸是多少像素？',
      introHtml:
        '标准 4x6 英寸照片（国内常称 6 寸）精确尺寸为 <strong>4.0 &times; 6.0 英寸</strong>（<strong>101.6 &times; 152.4 mm</strong> / <strong>10.16 &times; 15.24 cm</strong>）。专业冲印店与商业印刷机通常采用 <strong>300 DPI</strong> 分辨率以获得最佳清晰度。',
      matrix: {
        row1Label: '300 DPI（标准高清冲印）:',
        row1Value: '1200 × 1800 PX',
        row2Label: '300 DPI + 0.125" 出血（无边距冲印）:',
        row2Value: '1275 × 1875 PX',
        row3Label: '600 DPI（艺术微喷 / 收藏级）:',
        row3Value: '2400 × 3600 PX',
        row4Label: '宽高比:',
        row4Value: '2:3 (1 : 1.50)',
      },
      croppedTitle: '为什么手机照片在冲印机上会被裁切？',
      croppedP1Html:
        '大多数智能手机（iPhone 与安卓）默认以 <strong>4:3 比例</strong>拍照，而标准 4x6 相纸为 <strong>2:3</strong>。直接发送 4:3 照片到 Walgreens、CVS 或沃尔玛冲印机时，设备会自动放大并切掉高达 12% 的画面——经常把人物头顶或脚部裁掉。',
      croppedP2Html:
        '使用我们的<strong>精准 4x6 工作室</strong>，您可以手动精准控制裁切框，或选择<em>“适配并加白边”</em>以完整保留每一像素。',
      benchmarksBadge: '尺寸参考基准',
      benchmarksHeading: '常见照片冲印尺寸',
      ratioLabel: '比例:',
      comparePrompt: '想直观对比 4x6 与 5x7 或 8x10 的实际大小差异吗？',
      compareCta: '对比尺寸 →',
    },
    printSizes: [
      { size: '4 x 6 英寸 (6寸)', px300: '1200 x 1800 px', ratio: '2:3 (1:1.5)', bestFor: '标准快照、相册、明信片', active: true },
      { size: '5 x 7 英寸 (7寸)', px300: '1500 x 2100 px', ratio: '5:7 (1:1.4)', bestFor: '桌面相框、贺卡、人像', active: false },
      { size: '8 x 10 英寸 (10寸)', px300: '2400 x 3000 px', ratio: '4:5 (1:1.25)', bestFor: '墙面挂画、证书、正式人像', active: false },
      { size: '2 x 3 英寸 (钱包照)', px300: '600 x 900 px', ratio: '2:3 (1:1.5)', bestFor: '随身纪念照、迷你礼物', active: false },
      { size: '11 x 14 英寸', px300: '4200 x 3300 px', ratio: '14:11 (1.27:1)', bestFor: '画廊展览、中型挂画', active: false },
    ],
    toolsSection: {
      badge: '精密测量工具套件',
      heading: '探索配套工具',
      subheading: '100% 浏览器端零延迟计算，提供专业印前测量与尺寸转换体验。',
      inBrowser: '100% 本地处理',
      launchTool: '打开工具 →',
    },
    toolsCatalog: [
      { title: '像素标尺', desc: '在任意上传图片上精准测量距离、边界框与像素坐标，支持缩放平移。', href: '/tools/pixel-ruler/', icon: '标尺' },
      { title: '尺寸对比器', desc: '纸张、屏幕、印刷品与照片格式的等比例视觉并排对比工具。', href: '/tools/compare-sizes/', icon: '对比' },
      { title: '宽高比计算器', desc: '将任意分辨率瞬间化简为最简整数比（如 1920x1080 → 16:9）并锁定比例。', href: '/tools/aspect-ratio-calculator/', icon: '比例' },
      { title: 'DPI / PPI 计算器', desc: '结合像素、物理英寸/厘米与 DPI 阈值检测打印清晰度。', href: '/tools/dpi-calculator/', icon: '清晰度' },
      { title: '印刷出血计算器', desc: '计算成品裁切尺寸、0.125" 出血边距与印前画布总像素。', href: '/tools/print-bleed-calculator/', icon: '出血' },
      { title: 'KDP 封面计算器', desc: '计算 Amazon KDP 平装/精装书籍封面尺寸、书脊厚度与出血位。', href: '/tools/kdp-cover-calculator/', icon: '书籍' },
    ],
    guide: {
      badge: '4X6 照片尺寸完全指南',
      headingPrefix: '全面了解',
      headingHighlight: '4X6 照片尺寸',
      introP1:
        '4x6 照片尺寸是全球最通用的标准快照冲印规格。无论您需要查询 4x6 照片的厘米、毫米尺寸，还是 300 DPI 下的精确像素数，本指南都为您提供完整参数，并教您使用免费的在线 4x6 转换器在几秒内完成调整。',
      introP2:
        '即使在数字分享普及的今天，4x6 依然是实体相册、相框和明信片的默认选择。Walgreens、CVS、Walmart、Costco 等冲印店均以 4x6 为核心标准，提前准备好规范的像素尺寸可确保成品清晰锐利。',
      whatIs: {
        title: '什么是 4X6 照片尺寸？',
        p1Html:
          '标准 <strong>4x6 照片</strong>的物理尺寸为 <strong>4.0 × 6.0 英寸</strong>，换算为公制即 <strong>10.16 × 15.24 厘米</strong> 或 <strong>101.6 × 152.4 毫米</strong>。其宽高比为 <strong>2:3 (1:1.5)</strong>。',
        p2: '它是实体冲印亭的默认尺寸，完美适配各类 6 寸相册与桌面相框。',
        imperialLabel: '英制 (英寸)',
        imperialValue: '4.0 × 6.0 in',
        cmLabel: '公制 (厘米)',
        cmValue: '10.16 × 15.24 cm',
        mmLabel: '公制 (毫米)',
        mmValue: '101.6 × 152.4 mm',
        pxLabel: '像素 @ 300 DPI',
        pxValue: '1200 × 1800 px',
        ratioLabel: '宽高比',
        ratioValue: '2:3 (1 : 1.50)',
      },
      inPixels: {
        title: '4X6 英寸照片的像素尺寸',
        p1Html:
          '数字照片的像素要求取决于打印分辨率（DPI/PPI）。在冲印店标准的 <strong>300 DPI</strong> 下，4x6 照片的精确像素如下：',
        rows: [
          { label: '300 DPI（标准冲印质量）', value: '1200 × 1800 px', tone: 'gold' },
          { label: '300 DPI + 0.125″ 出血（无边距）', value: '1275 × 1875 px', tone: 'blue' },
          { label: '600 DPI（艺术微喷 / Giclée）', value: '2400 × 3600 px', tone: 'white' },
          { label: '150 DPI（草稿 / 仅网页）', value: '600 × 900 px', tone: 'muted' },
        ],
        p2Html:
          '如果原图像素过低，冲印机强行放大后画面会模糊。使用我们的 <strong>4x6 照片尺寸转换器</strong>可预先裁切至精准像素。',
      },
      howTo: {
        title: '如何使用在线 4X6 照片尺寸转换器',
        subtitle: '免费 • 浏览器本地 • 无需上传 • 无需注册',
        steps: [
          { lead: '打开在线 4x6 照片尺寸工具。', body: '转换器完全在您的浏览器本地运行，照片绝不会离开您的设备。' },
          { lead: '上传照片', body: '支持 JPEG、PNG、WEBP，可直接拖拽至上传区域。' },
          { lead: '选择适配模式。', body: '无边距冲印选“裁切填充”，完整保留原图选“适配并加白边”。' },
          { lead: '设置分辨率。', body: '标准冲印选 300 DPI（1200 × 1800 px），高精度微喷选 600 DPI（2400 × 3600 px）。' },
          { lead: '微调裁切位置。', body: '拖动裁切框，防止 4:3 手机照片转为 2:3 时切掉人物头部或重要细节。' },
          { lead: '下载成品。', body: '导出 100% 最高画质 JPG 或无损 PNG，直接用于冲印店下单。' },
        ],
      },
      cmMm: {
        title: '4X6 照片尺寸（厘米与毫米）',
        p1Html:
          '1 英寸等于 25.4 毫米，因此配合公制相框与纸张标准时，<strong>4x6 照片</strong>的换算结果为：',
        rows: [
          { label: '4x6 照片尺寸（厘米）', value: '10.16 × 15.24 cm' },
          { label: '4x6 照片尺寸（毫米）', value: '101.6 × 152.4 mm' },
          { label: '4x6 照片尺寸（英寸）', value: '4.0 × 6.0 in' },
        ],
      },
      whyCropped: {
        title: '为什么手机照片冲印 4X6 时会被裁边？',
        p1Html:
          '手机相机多为 <strong>4:3 比例</strong>，而 4x6 相纸为 <strong>2:3 比例</strong>。直接冲印时，机器会自动裁切多达 12% 的边缘画面。',
        p2Html:
          '借助专业 <strong>4x6 尺寸转换器</strong>，您可以自主决定保留区域，或选择白边模式完整保留整张照片。',
      },
      comparison: {
        title: '4X6 与其他常见照片尺寸对比',
        headers: ['冲印尺寸', '英寸', '厘米', '像素 @ 300 DPI', '适用场景'],
        rows: [
          { name: '4x6 照片 (6寸)', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: '快照、相册、明信片', highlight: true },
          { name: '5x7 照片 (7寸)', inches: '5 × 7 in', cm: '12.7 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: '桌面相框、人像', highlight: false },
          { name: '8x10 照片 (10寸)', inches: '8 × 10 in', cm: '20.32 × 25.4 cm', pixels: '2400 × 3000 px', bestFor: '墙面挂画、证书', highlight: false },
          { name: '钱包照 (2x3)', inches: '2 × 3 in', cm: '5.08 × 7.62 cm', pixels: '600 × 900 px', bestFor: '迷你纪念、礼品', highlight: false },
        ],
      },
      faq: {
        title: '4X6 照片尺寸常见问题',
        items: [
          { q: '问：4x6 照片是多少像素？', a: '答：在标准 300 DPI 下为 1200 × 1800 px；若包含 0.125″ 无边距出血位，则为 1275 × 1875 px。' },
          { q: '问：4x6 照片是多少厘米？', a: '答：精确为 10.16 × 15.24 cm，即 101.6 × 152.4 mm。' },
          { q: '问：有免费的在线 4x6 照片转换工具吗？', a: '答：有。4x6photosize提供完全免费且在浏览器本地运行的 4x6 转换器，不上传任何图片。' },
          { q: '问：4x6 照片的宽高比是多少？', a: '答：宽高比为 2:3（1 : 1.50）。手机照片通常为 4:3，冲印前建议先调整比例。' },
          { q: '问：冲印 4x6 应该用多少 DPI？', a: '答：普通冲印店推荐 300 DPI（1200 × 1800 px），高端艺术微喷推荐 600 DPI（2400 × 3600 px）。' },
        ],
      },
      labs: {
        title: '冲印店与自助亭兼容性',
        p1Html:
          '4x6 是几乎所有线下自助冲印亭和线上冲印平台的原生规格。使用我们的 <strong>4x6 转换器</strong>输出的文件可直接兼容：',
        list: [
          { name: 'Walgreens', desc: '— 300 DPI 4x6 冲印（无边或白边）。' },
          { name: 'CVS', desc: '— 当日快印 4x6 快照。' },
          { name: 'Walmart', desc: '— 支持 SD 卡、U 盘或手机上传 4x6 冲印。' },
          { name: 'Costco', desc: '— 高品质 4x6 照片中心冲印。' },
          { name: 'Shutterfly / Snapfish', desc: '— 在线 4x6 冲印订购。' },
        ],
        p2: '提前准备好 1200 × 1800 px 文件可避免冲印机二次重采样或自动裁切人物头部。',
      },
      dpiCalc: {
        title: '如何计算任意 DPI 下的 4X6 像素',
        p1: '只需将 4x6 的英寸边长乘以目标 DPI，即可得出对应像素尺寸：',
        widthFormula: '宽度: 4 英寸 × DPI',
        heightFormula: '高度: 6 英寸 × DPI',
        examples: [
          { prefix: '300 DPI 示例: 4 × 300 = 1200 px, 6 × 300 = 1800 px →', result: '1200 × 1800 px' },
          { prefix: '150 DPI 示例: 4 × 150 = 600 px, 6 × 150 = 900 px →', result: '600 × 900 px', suffix: '（仅草稿）' },
          { prefix: '600 DPI 示例: 4 × 600 = 2400 px, 6 × 600 = 3600 px →', result: '2400 × 3600 px' },
        ],
        p2Html: '如需自定义分辨率可直接套用此公式，我们的<strong>在线 4x6 转换器</strong>也会自动为您完成计算。',
      },
      bestPractices: {
        title: '清晰冲印 4X6 照片的最佳实践',
        items: [
          { title: '1. 使用高分辨率原图', body: '尽量选用原始大图，避免将低像素缩略图强行放大至 1200 × 1800 px。' },
          { title: '2. 主动控制裁切', body: '手机照片为 4:3，4x6 为 2:3，手动调整构图确保人物完整在框内。' },
          { title: '3. 以 300 DPI 导出', body: '1200 × 1800 px 是各大冲印店的黄金标准。' },
          { title: '4. 选择最高画质 JPG', body: '使用 100% 品质 JPG 或无损 PNG 导出，确保色彩与细节无损。' },
          { title: '5. 保护个人隐私', body: '全程在本地浏览器处理，家庭照片绝不上传至任何服务器。' },
          { title: '6. 无边距冲印加出血', body: '满版无边印刷请使用含 0.125″ 出血的 1275 × 1875 px 规格。' },
        ],
      },
      cta: {
        badge: '准备好调整尺寸了吗？',
        headingPrefix: '将您的图片转换为',
        headingHighlight: '4X6 照片尺寸',
        button: '使用 4X6 照片转换器',
      },
    },
  },

  fr: {
    meta: {
      title: 'Convertisseur Format Photo 4x6 — 1200x1800 px @ 300 DPI (10x15 cm en pixels) | 4x6photosize',
      description:
        'Convertisseur et redimensionneur gratuit de format photo 4x6. Obtenez les dimensions exactes en cm (10,16 × 15,24 cm), mm (101,6 × 152,4 mm) et pixels (1200 × 1800 px @ 300 DPI). 100% privé dans votre navigateur, sans envoi serveur.',
      ogTitle: 'Convertisseur Format Photo 4x6 — 1200x1800 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Convertisseur en ligne gratuit format photo 4x6 (10x15 cm). Redimensionnez à 1200 × 1800 px @ 300 DPI localement sans envoi sur serveur.',
      twitterTitle: 'Convertisseur Format Photo 4x6 — 1200x1800 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Format photo 4x6 en cm, mm et pixels. Redimensionnez vos images à 1200 × 1800 px @ 300 DPI en toute confidentialité.',
    },
    techSpec: {
      badge: 'SPÉCIFICATION PRÉPRESSE',
      heading: 'QUEL EST LE FORMAT PHOTO 4X6 EN PIXELS ?',
      introHtml:
        'Un tirage photo standard 4x6 pouces (10x15 cm) mesure exactement <strong>4,0 &times; 6,0 pouces</strong> (<strong>101,6 &times; 152,4 mm</strong> / <strong>10,16 &times; 15,24 cm</strong>). Les laboratoires impriment à <strong>300 DPI</strong> pour une netteté optimale.',
      matrix: {
        row1Label: '300 DPI (HAUTE QUALITÉ STANDARD) :',
        row1Value: '1200 × 1800 PX',
        row2Label: '300 DPI + 0,125" FOND PERDU (SANS BORD) :',
        row2Value: '1275 × 1875 PX',
        row3Label: '600 DPI (TIRAGE D’ART GICLÉE) :',
        row3Value: '2400 × 3600 PX',
        row4Label: 'RATIO D’ASPECT :',
        row4Value: '2:3 (1 : 1,50)',
      },
      croppedTitle: 'POURQUOI LES PHOTOS DE SMARTPHONE SONT-ELLES ROGNÉES EN BORNE ?',
      croppedP1Html:
        'La plupart des smartphones (iPhone et Android) prennent des photos au <strong>format 4:3</strong>, alors que le papier photo 4x6 utilise le <strong>ratio 2:3</strong>. En borne photo, la machine zoome automatiquement et coupe jusqu’à 12 % de l’image.',
      croppedP2Html:
        'Avec notre <strong>Studio de Précision 4x6</strong>, cadrez manuellement votre recadrage ou choisissez <em>« Ajuster avec marge »</em> pour préserver chaque pixel avec une bordure blanche classique.',
      benchmarksBadge: 'REPÈRES DE RÉFÉRENCE',
      benchmarksHeading: 'FORMATS DE TIRAGE POPULAIRES',
      ratioLabel: 'Ratio :',
      comparePrompt: 'Vous souhaitez comparer visuellement le 4x6 face au 5x7 ou 8x10 ?',
      compareCta: 'COMPARER LES TAILLES →',
    },
    printSizes: [
      { size: '4 x 6 po (10x15 cm)', px300: '1200 x 1800 px', ratio: '2:3 (1:1.5)', bestFor: 'Tirages standard, albums, cartes postales', active: true },
      { size: '5 x 7 po (13x18 cm)', px300: '1500 x 2100 px', ratio: '5:7 (1:1.4)', bestFor: 'Cadres de bureau, cartes, portraits', active: false },
      { size: '8 x 10 po (20x25 cm)', px300: '2400 x 3000 px', ratio: '4:5 (1:1.25)', bestFor: 'Tableaux muraux, diplômes, portraits', active: false },
      { size: '2 x 3 po (Portefeuille)', px300: '600 x 900 px', ratio: '2:3 (1:1.5)', bestFor: 'Mini souvenirs, cadeaux photo', active: false },
      { size: '11 x 14 po', px300: '4200 x 3300 px', ratio: '14:11 (1.27:1)', bestFor: 'Tirages galerie, cadres moyens', active: false },
    ],
    toolsSection: {
      badge: 'SUITE D’INSTRUMENTS DE PRÉCISION',
      heading: 'EXPLORER LES OUTILS COMPLÉMENTAIRES',
      subheading: 'Calcul local sans latence directement dans votre navigateur, avec une précision prépresse.',
      inBrowser: '100% EN LIGNE / LOCAL',
      launchTool: 'OUVRIR L’OUTIL →',
    },
    toolsCatalog: [
      { title: 'RÈGLE PIXEL', desc: 'Mesurez distances, zones et coordonnées exactes sur toute image avec zoom et déplacement.', href: '/tools/pixel-ruler/', icon: 'RÈGLE' },
      { title: 'COMPARER LES TAILLES', desc: 'Comparateur visuel proportionnel côte à côte pour formats papier, écran et photo.', href: '/tools/compare-sizes/', icon: 'ÉCHELLE' },
      { title: 'CALCULATEUR RATIO D’ASPECT', desc: 'Réduisez instantanément vos dimensions en ratio entier simple (ex. 1920x1080 → 16:9).', href: '/tools/aspect-ratio-calculator/', icon: 'RATIO' },
      { title: 'CALCULATEUR DPI / PPI', desc: 'Vérifiez la netteté d’impression entre pixels, pouces/cm et seuils de qualité DPI.', href: '/tools/dpi-calculator/', icon: 'NETTETÉ' },
      { title: 'CALCULATEUR FOND PERDU', desc: 'Calculez format fini, fond perdu (0,125") et dimensions en pixels pour le prépresse.', href: '/tools/print-bleed-calculator/', icon: 'FOND PERDU' },
      { title: 'CALCULATEUR COUVERTURE KDP', desc: 'Calculez les dimensions complètes de couverture Amazon KDP, dos et fond perdu.', href: '/tools/kdp-cover-calculator/', icon: 'LIVRE' },
    ],
    guide: {
      badge: 'RESSOURCE FORMAT PHOTO 4X6',
      headingPrefix: 'TOUT SAVOIR SUR LE',
      headingHighlight: 'FORMAT PHOTO 4X6',
      introP1:
        'Le format photo 4x6 est la dimension de tirage standard la plus répandue au monde. Que vous cherchiez le format 4x6 en cm, en mm ou en pixels à 300 DPI, ce guide complet détaille toutes les conversions et vous montre comment redimensionner vos images en quelques secondes.',
      introP2:
        'Malgré le numérique, la photo 4x6 (10x15 cm) reste la norme pour les albums, cadres et cartes postales. Les bornes Walgreens, CVS, Walmart, Costco et services en ligne sont optimisés pour ce format.',
      whatIs: {
        title: 'QU’EST-CE QUE LE FORMAT PHOTO 4X6 ?',
        p1Html:
          'Une <strong>photo 4x6 standard</strong> mesure exactement <strong>4,0 × 6,0 pouces</strong>, soit <strong>10,16 × 15,24 cm</strong> ou <strong>101,6 × 152,4 mm</strong>. Son ratio est de <strong>2:3 (1:1,5)</strong>.',
        p2: 'C’est le format par défaut des bornes photo, parfaitement adapté aux albums et cadres 10x15 cm.',
        imperialLabel: 'Impérial (pouces)',
        imperialValue: '4,0 × 6,0 po',
        cmLabel: 'Métrique (centimètres)',
        cmValue: '10,16 × 15,24 cm',
        mmLabel: 'Métrique (millimètres)',
        mmValue: '101,6 × 152,4 mm',
        pxLabel: 'Pixels @ 300 DPI',
        pxValue: '1200 × 1800 px',
        ratioLabel: 'Ratio d’aspect',
        ratioValue: '2:3 (1 : 1,50)',
      },
      inPixels: {
        title: 'FORMAT PHOTO 4X6 EN PIXELS',
        p1Html:
          'Les dimensions numériques dépendent de la résolution d’impression (DPI/PPI). À la norme laboratoire de <strong>300 DPI</strong>, le format 4x6 correspond à :',
        rows: [
          { label: '300 DPI (Qualité tirage standard)', value: '1200 × 1800 px', tone: 'gold' },
          { label: '300 DPI + 0,125″ Fond perdu (Sans bord)', value: '1275 × 1875 px', tone: 'blue' },
          { label: '600 DPI (Tirage d’art / Giclée)', value: '2400 × 3600 px', tone: 'white' },
          { label: '150 DPI (Brouillon / Web uniquement)', value: '600 × 900 px', tone: 'muted' },
        ],
        p2Html:
          'Une image trop petite sera rééchantillonnée et floue. Notre <strong>convertisseur 4x6</strong> prépare vos fichiers au pixel près.',
      },
      howTo: {
        title: 'COMMENT UTILISER LE CONVERTISSEUR 4X6 EN LIGNE',
        subtitle: 'Gratuit • Dans le navigateur • Sans envoi • Sans compte',
        steps: [
          { lead: 'Ouvrez l’outil 4x6 en ligne.', body: 'Tout fonctionne localement dans votre navigateur — vos photos restent sur votre appareil.' },
          { lead: 'Importez votre photo', body: '(JPEG, PNG ou WEBP) ou glissez-la dans la zone dédiée.' },
          { lead: 'Choisissez le mode d’ajustement.', body: '« Recadrer pour remplir » pour un tirage sans bordure, ou « Ajuster avec marge » pour tout conserver.' },
          { lead: 'Réglez la résolution.', body: '300 DPI pour le tirage labo (1200 × 1800 px), ou 600 DPI pour le tirage d’art (2400 × 3600 px).' },
          { lead: 'Ajustez le cadrage.', body: 'Déplacez le cadre pour éviter de couper les visages lors du passage du 4:3 (téléphone) au 2:3 (4x6).' },
          { lead: 'Téléchargez.', body: 'Exportez en JPG haute qualité (100 %) ou PNG sans perte, prêt pour l’impression.' },
        ],
      },
      cmMm: {
        title: 'FORMAT PHOTO 4X6 EN CM ET MM',
        p1Html:
          'Un pouce équivalant exactement à 25,4 mm, les dimensions métriques du <strong>format photo 4x6</strong> sont :',
        rows: [
          { label: 'Format photo 4x6 en cm', value: '10,16 × 15,24 cm' },
          { label: 'Format photo 4x6 en mm', value: '101,6 × 152,4 mm' },
          { label: 'Format photo 4x6 en pouces', value: '4,0 × 6,0 po' },
        ],
      },
      whyCropped: {
        title: 'POURQUOI LES PHOTOS MOBILE SONT ROGNÉES EN 4X6',
        p1Html:
          'Les smartphones capturent en <strong>ratio 4:3</strong> alors que le papier 4x6 est en <strong>2:3</strong>. Sans préparation, la borne coupe jusqu’à 12 % de la photo.',
        p2Html:
          'Notre <strong>convertisseur photo 4x6</strong> vous redonne le contrôle total du recadrage ou ajoute une bordure blanche propre.',
      },
      comparison: {
        title: 'FORMAT 4X6 VS AUTRES TIRAGES POPULAIRES',
        headers: ['FORMAT', 'POUCES', 'CM', 'PIXELS @ 300 DPI', 'IDÉAL POUR'],
        rows: [
          { name: 'Photo 4x6', inches: '4 × 6 po', cm: '10,16 × 15,24 cm', pixels: '1200 × 1800 px', bestFor: 'Albums, tirages standard, cartes', highlight: true },
          { name: 'Photo 5x7', inches: '5 × 7 po', cm: '12,7 × 17,78 cm', pixels: '1500 × 2100 px', bestFor: 'Cadres de bureau, portraits', highlight: false },
          { name: 'Photo 8x10', inches: '8 × 10 po', cm: '20,32 × 25,4 cm', pixels: '2400 × 3000 px', bestFor: 'Décoration murale, diplômes', highlight: false },
          { name: 'Portefeuille (2x3)', inches: '2 × 3 po', cm: '5,08 × 7,62 cm', pixels: '600 × 900 px', bestFor: 'Mini souvenirs, cadeaux', highlight: false },
        ],
      },
      faq: {
        title: 'QUESTIONS FRÉQUENTES SUR LE FORMAT PHOTO 4X6',
        items: [
          { q: 'Q : Quelle est la taille d’une photo 4x6 en pixels ?', a: 'R : À 300 DPI, c’est 1200 × 1800 px. Avec 0,125″ de fond perdu pour l’impression sans bord, c’est 1275 × 1875 px.' },
          { q: 'Q : Quelle est la taille d’une photo 4x6 en cm ?', a: 'R : Exactement 10,16 × 15,24 cm (soit 101,6 × 152,4 mm).' },
          { q: 'Q : Existe-t-il un convertisseur photo 4x6 gratuit en ligne ?', a: 'R : Oui. 4x6photosize propose un outil 100 % navigateur, gratuit et sans envoi sur serveur.' },
          { q: 'Q : Quel est le ratio d’aspect d’une photo 4x6 ?', a: 'R : Le ratio est 2:3 (1 : 1,50). Les photos de smartphone sont généralement en 4:3.' },
          { q: 'Q : Quel DPI choisir pour imprimer en 4x6 ?', a: 'R : 300 DPI (1200 × 1800 px) pour les bornes et labos, ou 600 DPI (2400 × 3600 px) pour les tirages d’art.' },
        ],
      },
      labs: {
        title: 'COMPATIBILITÉ LABORATOIRES & BORNES',
        p1Html:
          'Le format 4x6 est natif sur la quasi-totalité des bornes photo. Les fichiers exportés par notre <strong>convertisseur 4x6</strong> fonctionnent directement chez :',
        list: [
          { name: 'Walgreens', desc: '— tirages 4x6 à 300 DPI, avec ou sans bordure.' },
          { name: 'CVS', desc: '— tirages 4x6 le jour même.' },
          { name: 'Walmart', desc: '— tirages 4x6 depuis carte SD, USB ou mobile.' },
          { name: 'Costco', desc: '— tirages photo haute qualité.' },
          { name: 'Shutterfly / Snapfish', desc: '— commandes de tirages 4x6 en ligne.' },
        ],
        p2: 'Un fichier pré-dimensionné à 1200 × 1800 px évite tout recadrage automatique indésirable en borne.',
      },
      dpiCalc: {
        title: 'CALCULER LES PIXELS 4X6 À N’IMPORTE QUEL DPI',
        p1: 'Multipliez chaque dimension en pouces par le DPI souhaité :',
        widthFormula: 'Largeur : 4 pouces × DPI',
        heightFormula: 'Hauteur : 6 pouces × DPI',
        examples: [
          { prefix: 'Exemple @ 300 DPI : 4 × 300 = 1200 px, 6 × 300 = 1800 px →', result: '1200 × 1800 px' },
          { prefix: 'Exemple @ 150 DPI : 4 × 150 = 600 px, 6 × 150 = 900 px →', result: '600 × 900 px', suffix: '(brouillon)' },
          { prefix: 'Exemple @ 600 DPI : 4 × 600 = 2400 px, 6 × 600 = 3600 px →', result: '2400 × 3600 px' },
        ],
        p2Html: 'Notre <strong>convertisseur 4x6 en ligne</strong> effectue automatiquement ces calculs pour vous.',
      },
      bestPractices: {
        title: 'BONNES PRATIQUES POUR DES TIRAGES 4X6 NETS',
        items: [
          { title: '1. Partez de la haute résolution', body: 'Utilisez toujours l’image originale la plus grande disponible.' },
          { title: '2. Maîtrisez le recadrage', body: 'Passez du 4:3 au 2:3 en gardant les visages bien centrés dans le cadre.' },
          { title: '3. Exportez à 300 DPI', body: '1200 × 1800 px est la référence idéale des laboratoires.' },
          { title: '4. Qualité JPG maximale', body: 'Exportez en JPEG à 100 % ou en PNG sans perte.' },
          { title: '5. Confidentialité totale', body: 'Traitement 100 % local dans votre navigateur, sans transfert serveur.' },
          { title: '6. Fond perdu sans bordure', body: 'Pour les tirages plein bord, utilisez 1275 × 1875 px avec 0,125″ de fond perdu.' },
        ],
      },
      cta: {
        badge: 'PRÊT À REDIMENSIONNER ?',
        headingPrefix: 'CONVERTISSEZ VOTRE IMAGE AU',
        headingHighlight: 'FORMAT PHOTO 4X6',
        button: 'UTILISER LE CONVERTISSEUR 4X6',
      },
    },
  },

  de: {
    meta: {
      title: '4x6 Fotoformat Konverter — 1200x1800 px @ 300 DPI (10x15 cm in Pixeln) | 4x6photosize',
      description:
        'Kostenloser 4x6 Fotoformat-Konverter. Exakte Maße für 4x6 Zoll Fotos in cm (10,16 × 15,24 cm), mm (101,6 × 152,4 mm) und Pixeln (1200 × 1800 px @ 300 DPI). 100% privat im Browser ohne Server-Upload.',
      ogTitle: '4x6 Fotoformat Konverter — 1200x1800 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Kostenloser Online-Konverter für 4x6 Fotoformat (10x15 cm). Auf 1200 × 1800 px @ 300 DPI lokal im Browser zuschneiden.',
      twitterTitle: '4x6 Fotoformat Konverter — 1200x1800 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        '4x6 Fotoformat in cm, mm und Pixeln. Bilder kostenlos auf 1200 × 1800 px @ 300 DPI anpassen.',
    },
    techSpec: {
      badge: 'DRUCKVORSTUFEN-SPEZIFIKATION',
      heading: 'WAS IST DAS 4X6 FOTOFORMAT IN PIXELN?',
      introHtml:
        'Ein Standard-Fotoabzug im Format 4x6 Zoll (ca. 10x15 cm) misst exakt <strong>4,0 &times; 6,0 Zoll</strong> (<strong>101,6 &times; 152,4 mm</strong> / <strong>10,16 &times; 15,24 cm</strong>). Fotolabore drucken für maximale Schärfe mit <strong>300 DPI</strong>.',
      matrix: {
        row1Label: '300 DPI (STANDARD HOHE QUALITÄT):',
        row1Value: '1200 × 1800 PX',
        row2Label: '300 DPI + 0,125" BESCHNITT (RANDLOS):',
        row2Value: '1275 × 1875 PX',
        row3Label: '600 DPI (FINE-ART GICLÉE-DRUCK):',
        row3Value: '2400 × 3600 PX',
        row4Label: 'SEITENVERHÄLTNIS:',
        row4Value: '2:3 (1 : 1,50)',
      },
      croppedTitle: 'WARUM WERDEN HANDYFOTOS AM DRUCKTERMINAL ABGESCHNITTEN?',
      croppedP1Html:
        'Moderne Smartphones (iPhone & Android) fotografieren meist im <strong>4:3-Format</strong>. Standard-Fotopapier hat jedoch das <strong>Seitenverhältnis 2:3 (4x6)</strong>. Druckautomaten zoomen automatisch hinein und schneiden bis zu 12 % des Bildes ab.',
      croppedP2Html:
        'Mit unserem <strong>Präzisions-4x6-Studio</strong> bestimmen Sie den Ausschnitt selbst oder wählen <em>„Einpassen &amp; Rand“</em>, um jeden Pixel mit einem klassischen weißen Rahmen zu erhalten.',
      benchmarksBadge: 'REFERENZWERTE',
      benchmarksHeading: 'BELIEBTE FOTOABZUG-FORMATE',
      ratioLabel: 'Verhältnis:',
      comparePrompt: 'Möchten Sie 4x6 visuell mit 5x7 oder 8x10 vergleichen?',
      compareCta: 'FORMATE VERGLEICHEN →',
    },
    printSizes: [
      { size: '4 x 6 Zoll (10x15)', px300: '1200 x 1800 px', ratio: '2:3 (1:1.5)', bestFor: 'Standard-Schnappschüsse, Alben, Postkarten', active: true },
      { size: '5 x 7 Zoll (13x18)', px300: '1500 x 2100 px', ratio: '5:7 (1:1.4)', bestFor: 'Tischrahmen, Grußkarten, Porträts', active: false },
      { size: '8 x 10 Zoll (20x25)', px300: '2400 x 3000 px', ratio: '4:5 (1:1.25)', bestFor: 'Wandbilder, Urkunden, Porträts', active: false },
      { size: '2 x 3 Zoll (Brieftasche)', px300: '600 x 900 px', ratio: '2:3 (1:1.5)', bestFor: 'Mini-Erinnerungen, Geschenke', active: false },
      { size: '11 x 14 Zoll', px300: '4200 x 3300 px', ratio: '14:11 (1.27:1)', bestFor: 'Galeriedrucke, mittlere Wandbilder', active: false },
    ],
    toolsSection: {
      badge: 'PRÄZISIONSINSTRUMENTE',
      heading: 'WEITERE TOOLS ENTDECKEN',
      subheading: '100% lokale Berechnung im Browser ohne Latenz für exakte Druckvorstufe.',
      inBrowser: '100% IM BROWSER',
      launchTool: 'TOOL STARTEN →',
    },
    toolsCatalog: [
      { title: 'PIXEL-LINEAL', desc: 'Messen Sie exakte Abstände, Boxen und Koordinaten auf jedem Bild mit Zoom & Schwenk.', href: '/tools/pixel-ruler/', icon: 'LINEAL' },
      { title: 'FORMATE VERGLEICHEN', desc: 'Proportionaler visueller Größenvergleich für Papier-, Bildschirm- und Fotoformate.', href: '/tools/compare-sizes/', icon: 'VERGLEICH' },
      { title: 'SEITENVERHÄLTNIS-RECHNER', desc: 'Kürzen Sie beliebige Maße auf einfache Ganzzahlverhältnisse (z. B. 1920x1080 auf 16:9).', href: '/tools/aspect-ratio-calculator/', icon: 'RATIO' },
      { title: 'DPI / PPI RECHNER', desc: 'Prüfen Sie die Druckschärfe anhand von Pixeln, Zoll/cm und DPI-Schwellenwerten.', href: '/tools/dpi-calculator/', icon: 'SCHÄRFE' },
      { title: 'BESCHNITT-RECHNER', desc: 'Berechnen Sie Endformat, Beschnittzugabe (0,125") und finale Druckvorstufen-Pixel.', href: '/tools/print-bleed-calculator/', icon: 'BESCHNITT' },
      { title: 'KDP COVER-RECHNER', desc: 'Berechnen Sie Amazon KDP Taschenbuch- und Hardcover-Umschläge samt Buchrücken.', href: '/tools/kdp-cover-calculator/', icon: 'BUCH' },
    ],
    guide: {
      badge: '4X6 FOTOFORMAT HANDBUCH',
      headingPrefix: 'ALLES WICHTIGE ÜBER DAS',
      headingHighlight: '4X6 FOTOFORMAT',
      introP1:
        'Das 4x6 Fotoformat ist weltweit die häufigste Größe für Fotoabzüge. Ob Sie die Maße in cm, mm oder Pixeln bei 300 DPI suchen – dieser Leitfaden liefert alle Umrechnungen und zeigt, wie Sie Bilder in Sekunden online anpassen.',
      introP2:
        'Trotz digitaler Medien bleibt 4x6 (10x15 cm) der Standard für Alben, Bilderrahmen und Postkarten. Fotolabore und Kioske von Walgreens, CVS, Walmart bis Costco sind exakt darauf abgestimmt.',
      whatIs: {
        title: 'WAS IST DAS 4X6 FOTOFORMAT?',
        p1Html:
          'Ein <strong>Standard-4x6-Foto</strong> misst exakt <strong>4,0 × 6,0 Zoll</strong>, umgerechnet <strong>10,16 × 15,24 cm</strong> bzw. <strong>101,6 × 152,4 mm</strong>. Das Seitenverhältnis beträgt <strong>2:3 (1:1,5)</strong>.',
        p2: 'Es ist das Standardformat aller Fotokioske und passt perfekt in handelsübliche 10x15-Alben und Rahmen.',
        imperialLabel: 'Imperial (Zoll)',
        imperialValue: '4,0 × 6,0 in',
        cmLabel: 'Metrisch (Zentimeter)',
        cmValue: '10,16 × 15,24 cm',
        mmLabel: 'Metrisch (Millimeter)',
        mmValue: '101,6 × 152,4 mm',
        pxLabel: 'Pixel @ 300 DPI',
        pxValue: '1200 × 1800 px',
        ratioLabel: 'Seitenverhältnis',
        ratioValue: '2:3 (1 : 1,50)',
      },
      inPixels: {
        title: '4X6 ZOLL FOTOFORMAT IN PIXELN',
        p1Html:
          'Die benötigte Pixelzahl hängt von der Druckauflösung (DPI/PPI) ab. Bei Laborqualität von <strong>300 DPI</strong> gilt:',
        rows: [
          { label: '300 DPI (Standard-Druckqualität)', value: '1200 × 1800 px', tone: 'gold' },
          { label: '300 DPI + 0,125″ Beschnitt (Randlos)', value: '1275 × 1875 px', tone: 'blue' },
          { label: '600 DPI (Fine-Art / Giclée)', value: '2400 × 3600 px', tone: 'white' },
          { label: '150 DPI (Entwurf / Nur Web)', value: '600 × 900 px', tone: 'muted' },
        ],
        p2Html:
          'Zu wenig Pixel führen zu unscharfen Abzügen. Unser <strong>4x6 Konverter</strong> skaliert und beschneidet exakt auf das Zielmaß.',
      },
      howTo: {
        title: 'SO NUTZEN SIE DEN ONLINE 4X6 KONVERTER',
        subtitle: 'Kostenlos • Im Browser • Kein Upload • Keine Registrierung',
        steps: [
          { lead: '4x6 Online-Tool öffnen.', body: 'Läuft vollständig im Browser – Ihre Bilder verlassen niemals Ihr Gerät.' },
          { lead: 'Foto hochladen', body: '(JPEG, PNG oder WEBP) oder einfach per Drag & Drop einfügen.' },
          { lead: 'Modus wählen.', body: '„Zuschneiden (Füllen)“ für randlosen Druck oder „Einpassen & Rand“ für das gesamte Bild mit weißem Rand.' },
          { lead: 'Auflösung festlegen.', body: '300 DPI für Standardabzüge (1200 × 1800 px) oder 600 DPI für Fine-Art (2400 × 3600 px).' },
          { lead: 'Ausschnitt anpassen.', body: 'Verschieben Sie den Rahmen, damit bei 4:3-Handyfotos keine Köpfe abgeschnitten werden.' },
          { lead: 'Herunterladen.', body: 'Als maximales JPG (100 %) oder verlustfreies PNG exportieren.' },
        ],
      },
      cmMm: {
        title: '4X6 FOTOFORMAT IN CM UND MM',
        p1Html:
          'Ein Zoll entspricht exakt 25,4 mm. Für metrische Rahmen und Papierstandards gilt beim <strong>4x6 Fotoformat</strong>:',
        rows: [
          { label: '4x6 Fotoformat in cm', value: '10,16 × 15,24 cm' },
          { label: '4x6 Fotoformat in mm', value: '101,6 × 152,4 mm' },
          { label: '4x6 Fotoformat in Zoll', value: '4,0 × 6,0 in' },
        ],
      },
      whyCropped: {
        title: 'WARUM HANDYFOTOS BEI 4X6 BESCHNITTEN WERDEN',
        p1Html:
          'Smartphones nutzen meist <strong>4:3</strong>, Fotopapier hingegen <strong>2:3</strong>. Automaten schneiden daher bis zu 12 % der Bildränder ab.',
        p2Html:
          'Mit einem <strong>4x6 Konverter</strong> steuern Sie den Zuschnitt selbst oder nutzen den weißen Rahmen ohne Bildverlust.',
      },
      comparison: {
        title: '4X6 FOTOFORMAT IM VERGLEICH',
        headers: ['DRUCKFORMAT', 'ZOLL', 'CM', 'PIXEL @ 300 DPI', 'AM BESTEN FÜR'],
        rows: [
          { name: '4x6 Foto', inches: '4 × 6 in', cm: '10,16 × 15,24 cm', pixels: '1200 × 1800 px', bestFor: 'Schnappschüsse, Alben, Postkarten', highlight: true },
          { name: '5x7 Foto', inches: '5 × 7 in', cm: '12,7 × 17,78 cm', pixels: '1500 × 2100 px', bestFor: 'Tischrahmen, Porträts', highlight: false },
          { name: '8x10 Foto', inches: '8 × 10 in', cm: '20,32 × 25,4 cm', pixels: '2400 × 3000 px', bestFor: 'Wandbilder, Urkunden', highlight: false },
          { name: 'Brieftasche (2x3)', inches: '2 × 3 in', cm: '5,08 × 7,62 cm', pixels: '600 × 900 px', bestFor: 'Mini-Erinnerungen, Geschenke', highlight: false },
        ],
      },
      faq: {
        title: 'HÄUFIGE FRAGEN ZUM 4X6 FOTOFORMAT',
        items: [
          { q: 'F: Wie groß ist 4x6 in Pixeln?', a: 'A: Bei 300 DPI sind es 1200 × 1800 px. Mit 0,125″ Beschnitt für randlosen Druck sind es 1275 × 1875 px.' },
          { q: 'F: Wie groß ist 4x6 in cm?', a: 'A: Exakt 10,16 × 15,24 cm bzw. 101,6 × 152,4 mm.' },
          { q: 'F: Gibt es einen kostenlosen Online-Konverter?', a: 'A: Ja, 4x6photosize arbeitet 100 % lokal im Browser ohne Server-Upload.' },
          { q: 'F: Welches Seitenverhältnis hat 4x6?', a: 'A: 2:3 (1 : 1,50), während Handyfotos meist 4:3 haben.' },
          { q: 'F: Welche DPI-Zahl für 4x6-Drucke?', a: 'A: 300 DPI (1200 × 1800 px) für Standardlabore, 600 DPI (2400 × 3600 px) für Fine-Art.' },
        ],
      },
      labs: {
        title: 'KOMPATIBILITÄT MIT FOTOLABOREN',
        p1Html:
          '4x6 ist das native Format fast aller Fotokioske. Dateien aus unserem <strong>4x6 Konverter</strong> funktionieren direkt bei:',
        list: [
          { name: 'Walgreens', desc: '— 4x6 Abzüge mit 300 DPI, randlos oder mit Rand.' },
          { name: 'CVS', desc: '— Sofortabzüge im 4x6-Format.' },
          { name: 'Walmart', desc: '— 4x6 Druck von SD-Karte, USB oder Mobilgerät.' },
          { name: 'Costco', desc: '— Hochwertige 4x6 Laborabzüge.' },
          { name: 'Shutterfly / Snapfish', desc: '— Online-Bestellung von 4x6 Abzügen.' },
        ],
        p2: 'Eine vorbereitete 1200 × 1800 px Datei verhindert automatisches Nachskalieren oder Abschneiden am Terminal.',
      },
      dpiCalc: {
        title: '4X6 PIXEL BEI JEDER DPI BERECHNEN',
        p1: 'Multiplizieren Sie einfach die Zollmaße mit der gewünschten DPI-Zahl:',
        widthFormula: 'Breite: 4 Zoll × DPI',
        heightFormula: 'Höhe: 6 Zoll × DPI',
        examples: [
          { prefix: 'Beispiel @ 300 DPI: 4 × 300 = 1200 px, 6 × 300 = 1800 px →', result: '1200 × 1800 px' },
          { prefix: 'Beispiel @ 150 DPI: 4 × 150 = 600 px, 6 × 150 = 900 px →', result: '600 × 900 px', suffix: '(nur Entwurf)' },
          { prefix: 'Beispiel @ 600 DPI: 4 × 600 = 2400 px, 6 × 600 = 3600 px →', result: '2400 × 3600 px' },
        ],
        p2Html: 'Unser <strong>Online 4x6 Konverter</strong> übernimmt diese Berechnung automatisch für Sie.',
      },
      bestPractices: {
        title: 'BEST PRACTICES FÜR SCHARFE 4X6 ABZÜGE',
        items: [
          { title: '1. Hohe Auflösung wählen', body: 'Immer das größte Originalbild nutzen; kleine Bilder nicht künstlich hochrechnen.' },
          { title: '2. Zuschnitt kontrollieren', body: 'Bei 4:3 zu 2:3 den Bildausschnitt so setzen, dass Gesichter komplett bleiben.' },
          { title: '3. Mit 300 DPI exportieren', body: '1200 × 1800 px ist der optimale Standard für Fotokioske.' },
          { title: '4. JPG Maximalqualität', body: '100 % JPEG-Qualität oder verlustfreies PNG für beste Schärfe.' },
          { title: '5. Privatsphäre wahren', body: 'Alles läuft lokal im Browser – kein Bildupload.' },
          { title: '6. Beschnitt für Randlosdruck', body: 'Für randlose Laborabzüge 1275 × 1875 px mit 0,125″ Beschnitt nutzen.' },
        ],
      },
      cta: {
        badge: 'BEREIT ZUM SKALIEREN?',
        headingPrefix: 'BILD KONVERTIEREN IN',
        headingHighlight: '4X6 FOTOFORMAT',
        button: '4X6 KONVERTER STARTEN',
      },
    },
  },

  pt: {
    meta: {
      title: 'Conversor de Tamanho Foto 4x6 — 1200x1800 px @ 300 DPI (10x15 cm em pixels) | 4x6photosize',
      description:
        'Conversor e redimensionador gratuito de tamanho foto 4x6. Obtenha medidas exatas de foto 4x6 polegadas em cm (10,16 × 15,24 cm), mm (101,6 × 152,4 mm) e pixels (1200 × 1800 px @ 300 DPI). 100% privado no navegador.',
      ogTitle: 'Conversor de Tamanho Foto 4x6 — 1200x1800 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Conversor online gratuito de tamanho foto 4x6 (10x15 cm). Redimensione para 1200 × 1800 px @ 300 DPI no navegador sem enviar arquivos.',
      twitterTitle: 'Conversor de Tamanho Foto 4x6 — 1200x1800 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Tamanho foto 4x6 em cm, mm e pixels. Redimensione suas imagens para 1200 × 1800 px @ 300 DPI com privacidade total.',
    },
    techSpec: {
      badge: 'ESPECIFICAÇÃO DE PRÉ-IMPRESSÃO',
      heading: 'QUAL É O TAMANHO FOTO 4X6 EM PIXELS?',
      introHtml:
        'Uma cópia fotográfica padrão de 4x6 polegadas (10x15 cm) mede exatamente <strong>4,0 &times; 6,0 polegadas</strong> (<strong>101,6 &times; 152,4 mm</strong> / <strong>10,16 &times; 15,24 cm</strong>). Laboratórios fotográficos imprimem a <strong>300 DPI</strong> para máxima nitidez.',
      matrix: {
        row1Label: '300 DPI (ALTA QUALIDADE PADRÃO):',
        row1Value: '1200 × 1800 PX',
        row2Label: '300 DPI + 0,125" SANGRIA (SEM BORDAS):',
        row2Value: '1275 × 1875 PX',
        row3Label: '600 DPI (IMPRESSÃO FINE-ART GICLÉE):',
        row3Value: '2400 × 3600 PX',
        row4Label: 'PROPORÇÃO DE ASPECTO:',
        row4Value: '2:3 (1 : 1,50)',
      },
      croppedTitle: 'POR QUE FOTOS DE CELULAR SÃO CORTADAS NOS QUIOSQUES?',
      croppedP1Html:
        'A maioria dos smartphones (iPhone e Android) captura fotos na <strong>proporção 4:3</strong>, mas o papel fotográfico 4x6 usa <strong>2:3</strong>. Nos quiosques automáticos, a máquina amplia e corta até 12% da imagem.',
      croppedP2Html:
        'Com nosso <strong>Estúdio de Precisão 4x6</strong>, você controla o enquadramento manualmente ou escolhe <em>"Ajustar com borda"</em> para preservar todos os pixels com uma borda branca clássica.',
      benchmarksBadge: 'REFERÊNCIAS DE IMPRESSÃO',
      benchmarksHeading: 'TAMANHOS POPULARES DE FOTO',
      ratioLabel: 'Proporção:',
      comparePrompt: 'Quer comparar visualmente 4x6 contra 5x7 ou 8x10?',
      compareCta: 'COMPARAR TAMANHOS →',
    },
    printSizes: [
      { size: '4 x 6 pol (10x15 cm)', px300: '1200 x 1800 px', ratio: '2:3 (1:1.5)', bestFor: 'Cópias padrão, álbuns, cartões-postais', active: true },
      { size: '5 x 7 pol (13x18 cm)', px300: '1500 x 2100 px', ratio: '5:7 (1:1.4)', bestFor: 'Porta-retratos, cartões, retratos', active: false },
      { size: '8 x 10 pol (20x25 cm)', px300: '2400 x 3000 px', ratio: '4:5 (1:1.25)', bestFor: 'Quadros de parede, diplomas, retratos', active: false },
      { size: '2 x 3 pol (Carteira)', px300: '600 x 900 px', ratio: '2:3 (1:1.5)', bestFor: 'Fotos de carteira, mini lembranças', active: false },
      { size: '11 x 14 pol', px300: '4200 x 3300 px', ratio: '14:11 (1.27:1)', bestFor: 'Impressões de galeria, quadros médios', active: false },
    ],
    toolsSection: {
      badge: 'SUÍTE DE INSTRUMENTOS DE PRECISÃO',
      heading: 'EXPLORE AS FERRAMENTAS',
      subheading: 'Cálculo local sem latência diretamente no navegador para pré-impressão precisa.',
      inBrowser: '100% NO NAVEGADOR',
      launchTool: 'ABRIR FERRAMENTA →',
    },
    toolsCatalog: [
      { title: 'RÉGUA DE PIXELS', desc: 'Meça distâncias exatas, caixas e coordenadas em qualquer imagem com zoom e deslocamento.', href: '/tools/pixel-ruler/', icon: 'RÉGUA' },
      { title: 'COMPARAR TAMANHOS', desc: 'Comparador visual proporcional lado a lado para formatos de papel, tela e foto.', href: '/tools/compare-sizes/', icon: 'ESCALA' },
      { title: 'CALCULADORA DE PROPORÇÃO', desc: 'Reduza dimensões arbitrárias para proporções inteiras simples (ex. 1920x1080 para 16:9).', href: '/tools/aspect-ratio-calculator/', icon: 'PROPORÇÃO' },
      { title: 'CALCULADORA DPI / PPI', desc: 'Verifique a nitidez de impressão entre pixels, polegadas/cm e limites de qualidade DPI.', href: '/tools/dpi-calculator/', icon: 'NITIDEZ' },
      { title: 'CALCULADORA DE SANGRIA', desc: 'Calcule tamanho final de corte, sangria (0,125") e pixels totais de pré-impressão.', href: '/tools/print-bleed-calculator/', icon: 'SANGRIA' },
      { title: 'CALCULADORA CAPA KDP', desc: 'Calcule dimensões completas de capa Amazon KDP, espessura da lombada e sangria.', href: '/tools/kdp-cover-calculator/', icon: 'LIVRO' },
    ],
    guide: {
      badge: 'GUIA DO TAMANHO FOTO 4X6',
      headingPrefix: 'TUDO O QUE VOCÊ PRECISA SABER SOBRE',
      headingHighlight: 'TAMANHO FOTO 4X6',
      introP1:
        'O tamanho foto 4x6 é o formato padrão de revelação mais comum do mundo. Seja procurando as medidas em cm, mm ou pixels a 300 DPI, este guia reúne todas as especificações e mostra como usar nosso conversor online gratuito.',
      introP2:
        'Mesmo na era digital, a foto 4x6 (10x15 cm) continua sendo o padrão para álbuns, molduras e cartões-postais em laboratórios como Walgreens, CVS, Walmart, Costco e Shutterfly.',
      whatIs: {
        title: 'O QUE É O TAMANHO FOTO 4X6?',
        p1Html:
          'Uma <strong>foto 4x6 padrão</strong> mede exatamente <strong>4,0 × 6,0 polegadas</strong>, equivalente a <strong>10,16 × 15,24 cm</strong> ou <strong>101,6 × 152,4 mm</strong>. A proporção é <strong>2:3 (1:1,5)</strong>.',
        p2: 'É o tamanho padrão dos quiosques fotográficos e encaixa perfeitamente em álbuns e porta-retratos 10x15 cm.',
        imperialLabel: 'Imperial (polegadas)',
        imperialValue: '4,0 × 6,0 pol',
        cmLabel: 'Métrico (centímetros)',
        cmValue: '10,16 × 15,24 cm',
        mmLabel: 'Métrico (milímetros)',
        mmValue: '101,6 × 152,4 mm',
        pxLabel: 'Pixels @ 300 DPI',
        pxValue: '1200 × 1800 px',
        ratioLabel: 'Proporção',
        ratioValue: '2:3 (1 : 1,50)',
      },
      inPixels: {
        title: 'TAMANHO FOTO 4X6 EM PIXELS',
        p1Html:
          'As dimensões digitais dependem da resolução (DPI/PPI). Na qualidade padrão de laboratório (<strong>300 DPI</strong>):',
        rows: [
          { label: '300 DPI (Qualidade padrão de impressão)', value: '1200 × 1800 px', tone: 'gold' },
          { label: '300 DPI + 0,125″ Sangria (Sem bordas)', value: '1275 × 1875 px', tone: 'blue' },
          { label: '600 DPI (Fine-Art / Giclée)', value: '2400 × 3600 px', tone: 'white' },
          { label: '150 DPI (Rascunho / Apenas Web)', value: '600 × 900 px', tone: 'muted' },
        ],
        p2Html:
          'Fotos com poucos pixels ficam borradas ao imprimir. Nosso <strong>conversor 4x6</strong> ajusta exatamente para o tamanho ideal.',
      },
      howTo: {
        title: 'COMO USAR O CONVERSOR 4X6 ONLINE',
        subtitle: 'Grátis • No navegador • Sem upload • Sem cadastro',
        steps: [
          { lead: 'Abra a ferramenta 4x6 online.', body: 'Funciona 100% no seu navegador; suas imagens nunca saem do dispositivo.' },
          { lead: 'Envie sua foto', body: '(JPEG, PNG ou WEBP) ou arraste para a área de upload.' },
          { lead: 'Escolha o modo de ajuste.', body: '"Cortar para preencher" para impressão sem bordas ou "Ajustar com borda" para manter a foto inteira.' },
          { lead: 'Defina a resolução.', body: 'Use 300 DPI (1200 × 1800 px) para impressão padrão ou 600 DPI (2400 × 3600 px) para fine-art.' },
          { lead: 'Ajuste o recorte.', body: 'Posicione o quadro para não cortar rostos ao converter de 4:3 (celular) para 2:3 (4x6).' },
          { lead: 'Baixe.', body: 'Exporte em JPG 100% ou PNG sem perdas, pronto para revelação.' },
        ],
      },
      cmMm: {
        title: 'TAMANHO FOTO 4X6 EM CM E MM',
        p1Html:
          'Como 1 polegada equivale a 25,4 mm, as medidas métricas do <strong>tamanho foto 4x6</strong> são:',
        rows: [
          { label: 'Tamanho foto 4x6 em cm', value: '10,16 × 15,24 cm' },
          { label: 'Tamanho foto 4x6 em mm', value: '101,6 × 152,4 mm' },
          { label: 'Tamanho foto 4x6 em polegadas', value: '4,0 × 6,0 pol' },
        ],
      },
      whyCropped: {
        title: 'POR QUE FOTOS DE CELULAR SÃO CORTADAS EM 4X6',
        p1Html:
          'Celulares fotografam em <strong>4:3</strong>, mas o papel 4x6 usa <strong>2:3</strong>. Sem ajuste prévio, o quiosque corta até 12% das bordas.',
        p2Html:
          'Um <strong>conversor de tamanho foto 4x6</strong> permite controlar o corte ou adicionar borda branca limpa.',
      },
      comparison: {
        title: 'TAMANHO 4X6 VS OUTRAS IMPRESSÕES POPULARES',
        headers: ['TAMANHO', 'POLEGADAS', 'CM', 'PIXELS @ 300 DPI', 'IDEAL PARA'],
        rows: [
          { name: 'Foto 4x6', inches: '4 × 6 pol', cm: '10,16 × 15,24 cm', pixels: '1200 × 1800 px', bestFor: 'Cópias padrão, álbuns, postais', highlight: true },
          { name: 'Foto 5x7', inches: '5 × 7 pol', cm: '12,7 × 17,78 cm', pixels: '1500 × 2100 px', bestFor: 'Porta-retratos, retratos', highlight: false },
          { name: 'Foto 8x10', inches: '8 × 10 pol', cm: '20,32 × 25,4 cm', pixels: '2400 × 3000 px', bestFor: 'Quadros de parede, diplomas', highlight: false },
          { name: 'Carteira (2x3)', inches: '2 × 3 pol', cm: '5,08 × 7,62 cm', pixels: '600 × 900 px', bestFor: 'Mini lembranças, presentes', highlight: false },
        ],
      },
      faq: {
        title: 'PERGUNTAS FREQUENTES SOBRE TAMANHO FOTO 4X6',
        items: [
          { q: 'P: Qual é o tamanho foto 4x6 em pixels?', a: 'R: A 300 DPI é 1200 × 1800 px. Com sangria de 0,125″ para impressão sem bordas, é 1275 × 1875 px.' },
          { q: 'P: Qual é o tamanho foto 4x6 em cm?', a: 'R: 10,16 × 15,24 cm (ou 101,6 × 152,4 mm).' },
          { q: 'P: Existe um conversor 4x6 online gratuito?', a: 'R: Sim. O 4x6photosize roda 100% no navegador sem enviar fotos ao servidor.' },
          { q: 'P: Qual a proporção de uma foto 4x6?', a: 'R: 2:3 (1 : 1,50). Fotos de celular costumam ser 4:3.' },
          { q: 'P: Qual DPI usar para cópias 4x6?', a: 'R: 300 DPI (1200 × 1800 px) para quiosques e 600 DPI (2400 × 3600 px) para fine-art.' },
        ],
      },
      labs: {
        title: 'COMPATIBILIDADE COM LABORATÓRIOS',
        p1Html:
          'O 4x6 é o formato nativo da maioria dos quiosques. Arquivos do nosso <strong>conversor 4x6</strong> funcionam perfeitamente em:',
        list: [
          { name: 'Walgreens', desc: '— cópias 4x6 a 300 DPI, com ou sem borda.' },
          { name: 'CVS', desc: '— revelação instantânea 4x6 no mesmo dia.' },
          { name: 'Walmart', desc: '— impressão 4x6 via cartão SD, USB ou celular.' },
          { name: 'Costco', desc: '— centro fotográfico de alta qualidade.' },
          { name: 'Shutterfly / Snapfish', desc: '— pedidos online de cópias 4x6.' },
        ],
        p2: 'Levar um arquivo pronto em 1200 × 1800 px evita reamostragem ou cortes automáticos no quiosque.',
      },
      dpiCalc: {
        title: 'COMO CALCULAR PIXELS 4X6 EM QUALQUER DPI',
        p1: 'Multiplique cada dimensão em polegadas pelo DPI desejado:',
        widthFormula: 'Largura: 4 polegadas × DPI',
        heightFormula: 'Altura: 6 polegadas × DPI',
        examples: [
          { prefix: 'Exemplo @ 300 DPI: 4 × 300 = 1200 px, 6 × 300 = 1800 px →', result: '1200 × 1800 px' },
          { prefix: 'Exemplo @ 150 DPI: 4 × 150 = 600 px, 6 × 150 = 900 px →', result: '600 × 900 px', suffix: '(rascunho)' },
          { prefix: 'Exemplo @ 600 DPI: 4 × 600 = 2400 px, 6 × 600 = 3600 px →', result: '2400 × 3600 px' },
        ],
        p2Html: 'Nosso <strong>conversor 4x6 online</strong> faz toda a matemática automaticamente.',
      },
      bestPractices: {
        title: 'BOAS PRÁTICAS PARA CÓPIAS 4X6 NÍTIDAS',
        items: [
          { title: '1. Comece em alta resolução', body: 'Use sempre a maior foto original disponível.' },
          { title: '2. Controle o recorte', body: 'Ao passar de 4:3 para 2:3, mantenha rostos dentro do quadro.' },
          { title: '3. Exporte a 300 DPI', body: '1200 × 1800 px é o padrão ideal para laboratórios.' },
          { title: '4. Qualidade máxima JPG', body: 'Exporte em JPG 100% ou PNG sem perdas.' },
          { title: '5. Mantenha a privacidade', body: 'Tudo roda no navegador; suas fotos não saem do dispositivo.' },
          { title: '6. Use sangria sem bordas', body: 'Para impressão sangrada, use 1275 × 1875 px com margem de 0,125″.' },
        ],
      },
      cta: {
        badge: 'PRONTO PARA REDIMENSIONAR?',
        headingPrefix: 'CONVERTA SUA IMAGEM PARA',
        headingHighlight: 'TAMANHO FOTO 4X6',
        button: 'USAR CONVERSOR 4X6',
      },
    },
  },

  ko: {
    meta: {
      title: '4x6 사진 크기 변환기 — 1200x1800 px @ 300 DPI (4x6 인치 픽셀·cm 환산) | 4x6photosize',
      description:
        '무료 4x6 사진 크기 변환 및 리사이즈 도구. 정확한 4x6 인치 사진의 cm(10.16 × 15.24 cm), mm(101.6 × 152.4 mm), 픽셀(1200 × 1800 px @ 300 DPI) 규격을 지원합니다. 서버 업로드 없이 100% 브라우저에서 안전하게 처리.',
      ogTitle: '4x6 사진 크기 변환기 — 1200x1800 px @ 300 DPI | 4x6photosize',
      ogDescription:
        '무료 온라인 4x6 사진 크기 변환기. 1200 × 1800 px @ 300 DPI 규격으로 브라우저에서 즉시 변환하세요.',
      twitterTitle: '4x6 사진 크기 변환기 — 1200x1800 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        '4x6 사진 크기(cm, mm, 픽셀) 안내 및 1200 × 1800 px @ 300 DPI 무료 변환 도구.',
    },
    techSpec: {
      badge: '프리프레스 사양',
      heading: '4X6 사진 크기는 몇 픽셀인가요?',
      introHtml:
        '표준 4x6 인치 사진 인화는 정확히 <strong>4.0 &times; 6.0 인치</strong>(<strong>101.6 &times; 152.4 mm</strong> / <strong>10.16 &times; 15.24 cm</strong>)입니다. 사진관과 상업 인쇄소는 최상의 선명도를 위해 <strong>300 DPI</strong>로 출력합니다.',
      matrix: {
        row1Label: '300 DPI (표준 고화질):',
        row1Value: '1200 × 1800 PX',
        row2Label: '300 DPI + 0.125" 도련 (여백 없음):',
        row2Value: '1275 × 1875 PX',
        row3Label: '600 DPI (파인아트 지클레 출력):',
        row3Value: '2400 × 3600 PX',
        row4Label: '화면 비율:',
        row4Value: '2:3 (1 : 1.50)',
      },
      croppedTitle: '스마트폰 사진이 인화 키오스크에서 잘리는 이유',
      croppedP1Html:
        '대부분의 스마트폰(아이폰·안드로이드)은 <strong>4:3 비율</strong>로 촬영하지만, 표준 4x6 인화지는 <strong>2:3 비율</strong>입니다. 그대로 인화기에 보내면 자동 확대되면서 최대 12%가 잘려 인물 머리나 발이 잘릴 수 있습니다.',
      croppedP2Html:
        '<strong>정밀 4x6 스튜디오</strong>를 사용하면 원하는 대로 자르기 영역을 직접 지정하거나 <em>"여백 맞춤"</em>을 선택해 흰색 테두리와 함께 원본을 100% 보존할 수 있습니다.',
      benchmarksBadge: '참고 기준',
      benchmarksHeading: '주요 사진 인화 규격',
      ratioLabel: '비율:',
      comparePrompt: '4x6과 5x7, 8x10의 실제 크기 차이를 시각적으로 비교해 보시겠어요?',
      compareCta: '크기 비교하기 →',
    },
    printSizes: [
      { size: '4 x 6 in (4x6)', px300: '1200 x 1800 px', ratio: '2:3 (1:1.5)', bestFor: '표준 스냅사진, 앨범, 엽서', active: true },
      { size: '5 x 7 in (5x7)', px300: '1500 x 2100 px', ratio: '5:7 (1:1.4)', bestFor: '탁상용 액자, 카드, 인물 사진', active: false },
      { size: '8 x 10 in (8x10)', px300: '2400 x 3000 px', ratio: '4:5 (1:1.25)', bestFor: '벽걸이 액자, 상장, 기념 사진', active: false },
      { size: '2 x 3 in (지갑용)', px300: '600 x 900 px', ratio: '2:3 (1:1.5)', bestFor: '미니 기념 사진, 선물', active: false },
      { size: '11 x 14 in', px300: '4200 x 3300 px', ratio: '14:11 (1.27:1)', bestFor: '갤러리 전시, 중형 액자', active: false },
    ],
    toolsSection: {
      badge: '정밀 계측 도구 모음',
      heading: '연관 도구 살펴보기',
      subheading: '100% 브라우저 로컬 연산으로 지연 없이 정확한 프리프레스 측정을 제공합니다.',
      inBrowser: '100% 브라우저 처리',
      launchTool: '도구 열기 →',
    },
    toolsCatalog: [
      { title: '픽셀 눈금자', desc: '업로드한 이미지의 거리, 박스 영역, 좌표를 확대/이동하며 정밀 측정합니다.', href: '/tools/pixel-ruler/', icon: '눈금자' },
      { title: '크기 비교기', desc: '용지, 화면, 인쇄, 사진 규격을 실제 비율로 나란히 비교합니다.', href: '/tools/compare-sizes/', icon: '비교' },
      { title: '화면 비율 계산기', desc: '임의의 해상도를 가장 간단한 정수 비율(예: 1920x1080 → 16:9)로 즉시 환산합니다.', href: '/tools/aspect-ratio-calculator/', icon: '비율' },
      { title: 'DPI / PPI 계산기', desc: '픽셀 수, 물리적 인치/cm 및 DPI 기준을 통해 인쇄 선명도를 확인합니다.', href: '/tools/dpi-calculator/', icon: '선명도' },
      { title: '인쇄 도련 계산기', desc: '재단 크기, 0.125" 도련 여백 및 최종 인쇄용 픽셀 크기를 계산합니다.', href: '/tools/print-bleed-calculator/', icon: '도련' },
      { title: 'KDP 표지 계산기', desc: 'Amazon KDP 페이퍼백·하드커버 책등 두께와 전체 표지 치수를 계산합니다.', href: '/tools/kdp-cover-calculator/', icon: '도서' },
    ],
    guide: {
      badge: '4X6 사진 크기 완벽 가이드',
      headingPrefix: '알아두면 좋은',
      headingHighlight: '4X6 사진 크기 총정리',
      introP1:
        '4x6 사진 크기는 전 세계에서 가장 널리 쓰이는 표준 인화 규격입니다. cm·mm 단위 크기부터 300 DPI 기준 정확한 픽셀 수, 무료 온라인 변환기 사용법까지 한눈에 확인하세요.',
      introP2:
        '디지털 공유 시대에도 앨범, 액자, 엽서의 기본은 여전히 4x6입니다. Walgreens, CVS, Walmart, Costco 등 주요 인화소 규격에 맞춰 미리 변환하면 선명하고 잘림 없는 결과물을 얻을 수 있습니다.',
      whatIs: {
        title: '4X6 사진 크기란?',
        p1Html:
          '표준 <strong>4x6 사진</strong>은 정확히 <strong>4.0 × 6.0 인치</strong>입니다. 미터법으로는 <strong>10.16 × 15.24 cm</strong> 또는 <strong>101.6 × 152.4 mm</strong>이며, 비율은 <strong>2:3 (1:1.5)</strong>입니다.',
        p2: '일반 사진 인화 키오스크의 기본 규격이며 표준 4x6 앨범 및 액자에 딱 맞습니다.',
        imperialLabel: '인치 (Imperial)',
        imperialValue: '4.0 × 6.0 in',
        cmLabel: '센티미터 (cm)',
        cmValue: '10.16 × 15.24 cm',
        mmLabel: '밀리미터 (mm)',
        mmValue: '101.6 × 152.4 mm',
        pxLabel: '픽셀 @ 300 DPI',
        pxValue: '1200 × 1800 px',
        ratioLabel: '화면 비율',
        ratioValue: '2:3 (1 : 1.50)',
      },
      inPixels: {
        title: '4X6 인치 사진의 픽셀 규격',
        p1Html:
          '디지털 픽셀 수는 인쇄 해상도(DPI/PPI)에 따라 달라집니다. 표준 인화 품질인 <strong>300 DPI</strong> 기준 규격은 다음과 같습니다:',
        rows: [
          { label: '300 DPI (표준 인화 품질)', value: '1200 × 1800 px', tone: 'gold' },
          { label: '300 DPI + 0.125″ 도련 (여백 없음)', value: '1275 × 1875 px', tone: 'blue' },
          { label: '600 DPI (파인아트 / 지클레)', value: '2400 × 3600 px', tone: 'white' },
          { label: '150 DPI (시안 / 웹 전용)', value: '600 × 900 px', tone: 'muted' },
        ],
        p2Html:
          '픽셀이 부족하면 인화 시 흐릿하게 보입니다. <strong>4x6 사진 크기 변환기</strong>로 정확한 픽셀에 맞춰 미리 준비하세요.',
      },
      howTo: {
        title: '온라인 4X6 사진 변환기 사용 방법',
        subtitle: '무료 • 브라우저 실행 • 업로드 없음 • 회원가입 불필요',
        steps: [
          { lead: '온라인 4x6 도구를 엽니다.', body: '모든 처리가 브라우저 내에서 실행되므로 사진이 외부로 전송되지 않습니다.' },
          { lead: '사진 업로드', body: '(JPEG, PNG, WEBP) 또는 드래그 앤 드롭으로 이미지를 불러옵니다.' },
          { lead: '맞춤 모드 선택.', body: '여백 없는 인화는 "채우기 자르기", 전체 보존은 "여백 맞춤"을 선택하세요.' },
          { lead: '해상도 설정.', body: '일반 인화는 300 DPI(1200 × 1800 px), 고급 인쇄는 600 DPI(2400 × 3600 px)를 선택합니다.' },
          { lead: '자르기 위치 조정.', body: '4:3 스마트폰 사진을 2:3으로 변환할 때 얼굴이 잘리지 않도록 위치를 조정합니다.' },
          { lead: '다운로드.', body: '최고 화질 JPG(100%) 또는 무손실 PNG로 저장해 바로 인화하세요.' },
        ],
      },
      cmMm: {
        title: '4X6 사진 크기 (CM 및 MM)',
        p1Html:
          '1인치는 정확히 25.4 mm이므로, 미터법 액자 및 용지 규격에 맞춘 <strong>4x6 사진 크기</strong>는 다음과 같습니다:',
        rows: [
          { label: '4x6 사진 크기 (cm)', value: '10.16 × 15.24 cm' },
          { label: '4x6 사진 크기 (mm)', value: '101.6 × 152.4 mm' },
          { label: '4x6 사진 크기 (인치)', value: '4.0 × 6.0 in' },
        ],
      },
      whyCropped: {
        title: '스마트폰 사진이 4X6에서 잘리는 이유',
        p1Html:
          '스마트폰은 <strong>4:3 비율</strong>, 4x6 인화지는 <strong>2:3 비율</strong>을 사용합니다. 변환 없이 출력하면 최대 12%가 자동 절단됩니다.',
        p2Html:
          '전용 <strong>4x6 변환기</strong>로 자르기 영역을 직접 제어하거나 흰색 테두리 모드를 활용하세요.',
      },
      comparison: {
        title: '4X6과 다른 인기 인화 규격 비교',
        headers: ['인화 크기', '인치', 'CM', '픽셀 @ 300 DPI', '추천 용도'],
        rows: [
          { name: '4x6 사진', inches: '4 × 6 in', cm: '10.16 × 15.24 cm', pixels: '1200 × 1800 px', bestFor: '스냅사진, 앨범, 엽서', highlight: true },
          { name: '5x7 사진', inches: '5 × 7 in', cm: '12.7 × 17.78 cm', pixels: '1500 × 2100 px', bestFor: '탁상 액자, 인물 사진', highlight: false },
          { name: '8x10 사진', inches: '8 × 10 in', cm: '20.32 × 25.4 cm', pixels: '2400 × 3000 px', bestFor: '벽걸이 액자, 상장', highlight: false },
          { name: '지갑용 (2x3)', inches: '2 × 3 in', cm: '5.08 × 7.62 cm', pixels: '600 × 900 px', bestFor: '미니 기념품, 선물', highlight: false },
        ],
      },
      faq: {
        title: '4X6 사진 크기 자주 묻는 질문',
        items: [
          { q: 'Q: 4x6 사진 크기는 몇 픽셀인가요?', a: 'A: 표준 300 DPI 기준 1200 × 1800 px입니다. 여백 없는 인쇄용 0.125″ 도련 포함 시 1275 × 1875 px입니다.' },
          { q: 'Q: 4x6 사진 크기는 몇 cm인가요?', a: 'A: 10.16 × 15.24 cm(101.6 × 152.4 mm)입니다.' },
          { q: 'Q: 무료 온라인 4x6 변환기가 있나요?', a: 'A: 네, 4x6photosize는 서버 업로드 없이 브라우저에서 100% 무료로 작동합니다.' },
          { q: 'Q: 4x6 사진의 비율은?', a: 'A: 2:3(1 : 1.50)입니다. 스마트폰 사진은 주로 4:3이므로 사전 변환이 필요합니다.' },
          { q: 'Q: 4x6 인화에 적합한 DPI는?', a: 'A: 일반 인화소는 300 DPI(1200 × 1800 px), 고급 아트 출력은 600 DPI(2400 × 3600 px)가 좋습니다.' },
        ],
      },
      labs: {
        title: '사진 인화소 및 키오스크 호환성',
        p1Html:
          '4x6은 대부분의 인화 키오스크 기본 규격입니다. <strong>4x6 변환기</strong>로 생성한 파일은 다음 서비스에서 바로 사용할 수 있습니다:',
        list: [
          { name: 'Walgreens', desc: '— 300 DPI 4x6 인화 (여백 없음/있음)' },
          { name: 'CVS', desc: '— 당일 4x6 스냅 인화' },
          { name: 'Walmart', desc: '— SD카드, USB, 모바일 업로드 4x6 인화' },
          { name: 'Costco', desc: '— 고화질 4x6 포토센터 인화' },
          { name: 'Shutterfly / Snapfish', desc: '— 온라인 4x6 인화 주문' },
        ],
        p2: '1200 × 1800 px로 미리 맞춰 가면 인화기의 임의 리샘플링과 얼굴 잘림을 방지할 수 있습니다.',
      },
      dpiCalc: {
        title: '원하는 DPI에서 4X6 픽셀 계산법',
        p1: '인치 치수에 원하는 DPI를 곱하면 픽셀 크기를 구할 수 있습니다:',
        widthFormula: '가로: 4 인치 × DPI',
        heightFormula: '세로: 6 인치 × DPI',
        examples: [
          { prefix: '300 DPI 예시: 4 × 300 = 1200 px, 6 × 300 = 1800 px →', result: '1200 × 1800 px' },
          { prefix: '150 DPI 예시: 4 × 150 = 600 px, 6 × 150 = 900 px →', result: '600 × 900 px', suffix: '(시안용)' },
          { prefix: '600 DPI 예시: 4 × 600 = 2400 px, 6 × 600 = 3600 px →', result: '2400 × 3600 px' },
        ],
        p2Html: '<strong>온라인 4x6 변환기</strong>를 이용하면 계산 없이 정확한 캔버스를 바로 출력할 수 있습니다.',
      },
      bestPractices: {
        title: '선명한 4X6 인화를 위한 6가지 팁',
        items: [
          { title: '1. 고해상도 원본 사용', body: '가능한 가장 큰 원본 사진을 사용하고, 작은 이미지를 억지로 확대하지 마세요.' },
          { title: '2. 자르기 직접 조절', body: '4:3에서 2:3으로 변환 시 인물과 피사체가 프레임 안에 들어오도록 조정하세요.' },
          { title: '3. 300 DPI로 내보내기', body: '1200 × 1800 px가 인화 키오스크의 최적 규격입니다.' },
          { title: '4. 최고 화질 JPG 사용', body: '100% 품질 JPG 또는 무손실 PNG로 저장하세요.' },
          { title: '5. 개인정보 보호', body: '100% 브라우저 로컬 처리로 가족 사진이 외부로 유출되지 않습니다.' },
          { title: '6. 여백 없는 인화는 도련 추가', body: '완전 무여백 인쇄에는 0.125″ 도련이 포함된 1275 × 1875 px를 사용하세요.' },
        ],
      },
      cta: {
        badge: '리사이즈 준비 되셨나요?',
        headingPrefix: '이미지를 정확한',
        headingHighlight: '4X6 사진 크기로 변환',
        button: '4X6 변환기 사용하기',
      },
    },
  },

  it: {
    meta: {
      title: 'Convertitore Formato Foto 4x6 — 1200x1800 px @ 300 DPI (10x15 cm in pixel) | 4x6photosize',
      description:
        'Convertitore e ridimensionatore gratuito per formato foto 4x6. Ottieni le misure esatte in cm (10,16 × 15,24 cm), mm (101,6 × 152,4 mm) e pixel (1200 × 1800 px @ 300 DPI). 100% privato nel browser, senza caricamenti sul server.',
      ogTitle: 'Convertitore Formato Foto 4x6 — 1200x1800 px @ 300 DPI | 4x6photosize',
      ogDescription:
        'Convertitore online gratuito formato foto 4x6 (10x15 cm). Ridimensiona a 1200 × 1800 px @ 300 DPI localmente nel browser.',
      twitterTitle: 'Convertitore Formato Foto 4x6 — 1200x1800 px @ 300 DPI | 4x6photosize',
      twitterDescription:
        'Formato foto 4x6 in cm, mm e pixel. Prepara le tue foto a 1200 × 1800 px @ 300 DPI in totale privacy.',
    },
    techSpec: {
      badge: 'SPECIFICA PRE-STAMPA',
      heading: 'QUAL È IL FORMATO FOTO 4X6 IN PIXEL?',
      introHtml:
        'Una stampa fotografica standard da 4x6 pollici (10x15 cm) misura esattamente <strong>4,0 &times; 6,0 pollici</strong> (<strong>101,6 &times; 152,4 mm</strong> / <strong>10,16 &times; 15,24 cm</strong>). I laboratori stampano a <strong>300 DPI</strong> per la massima nitidezza.',
      matrix: {
        row1Label: '300 DPI (ALTA QUALITÀ STANDARD):',
        row1Value: '1200 × 1800 PX',
        row2Label: '300 DPI + 0,125" ABBONDANZA (SENZA BORDI):',
        row2Value: '1275 × 1875 PX',
        row3Label: '600 DPI (STAMPA FINE-ART GICLÉE):',
        row3Value: '2400 × 3600 PX',
        row4Label: 'PROPORZIONI:',
        row4Value: '2:3 (1 : 1,50)',
      },
      croppedTitle: 'PERCHÉ LE FOTO DEL TELEFONO VENGONO TAGLIATE AI CHIOSCHI?',
      croppedP1Html:
        'La maggior parte degli smartphone (iPhone e Android) scatta in <strong>proporzione 4:3</strong>, mentre la carta fotografica 4x6 ha un <strong>rapporto 2:3</strong>. I chioschi automatici ingrandiscono l’immagine tagliando fino al 12% dei bordi.',
      croppedP2Html:
        'Con il nostro <strong>Studio di Precisione 4x6</strong> puoi scegliere tu l’inquadratura o selezionare <em>"Adatta con bordo"</em> per conservare ogni pixel con una cornice bianca classica.',
      benchmarksBadge: 'RIFERIMENTI DI STAMPA',
      benchmarksHeading: 'FORMATI FOTO POPOLARI',
      ratioLabel: 'Rapporto:',
      comparePrompt: 'Vuoi confrontare visivamente il 4x6 con il 5x7 o l’8x10?',
      compareCta: 'CONFRONTA FORMATI →',
    },
    printSizes: [
      { size: '4 x 6 pol (10x15 cm)', px300: '1200 x 1800 px', ratio: '2:3 (1:1.5)', bestFor: 'Stampe standard, album, cartoline', active: true },
      { size: '5 x 7 pol (13x18 cm)', px300: '1500 x 2100 px', ratio: '5:7 (1:1.4)', bestFor: 'Cornici da tavolo, biglietti, ritratti', active: false },
      { size: '8 x 10 pol (20x25 cm)', px300: '2400 x 3000 px', ratio: '4:5 (1:1.25)', bestFor: 'Quadri da parete, diplomi, ritratti', active: false },
      { size: '2 x 3 pol (Portafoglio)', px300: '600 x 900 px', ratio: '2:3 (1:1.5)', bestFor: 'Mini ricordi, regali fotografici', active: false },
      { size: '11 x 14 pol', px300: '4200 x 3300 px', ratio: '14:11 (1.27:1)', bestFor: 'Stampe da galleria, quadri medi', active: false },
    ],
    toolsSection: {
      badge: 'SUITE DI STRUMENTI DI PRECISIONE',
      heading: 'ESPLORA GLI STRUMENTI',
      subheading: 'Calcolo locale a latenza zero direttamente nel browser per una pre-stampa impeccabile.',
      inBrowser: '100% NEL BROWSER',
      launchTool: 'APRI STRUMENTO →',
    },
    toolsCatalog: [
      { title: 'RIGHELLO PIXEL', desc: 'Misura distanze esatte, riquadri e coordinate su qualsiasi immagine con zoom e pan.', href: '/tools/pixel-ruler/', icon: 'RIGHELLO' },
      { title: 'CONFRONTA FORMATI', desc: 'Comparatore visivo proporzionale fianco a fianco per formati carta, schermo e foto.', href: '/tools/compare-sizes/', icon: 'SCALA' },
      { title: 'CALCOLATORE PROPORZIONI', desc: 'Riduci istantaneamente qualsiasi dimensione al rapporto intero più semplice (es. 1920x1080 → 16:9).', href: '/tools/aspect-ratio-calculator/', icon: 'RAPPORTO' },
      { title: 'CALCOLATORE DPI / PPI', desc: 'Verifica la nitidezza di stampa tra pixel, pollici/cm e soglie di qualità DPI.', href: '/tools/dpi-calculator/', icon: 'NITIDEZZA' },
      { title: 'CALCOLATORE ABBONDANZA', desc: 'Calcola formato finito, margine di abbondanza (0,125") e pixel totali per la pre-stampa.', href: '/tools/print-bleed-calculator/', icon: 'ABBONDANZA' },
      { title: 'CALCOLATORE COPERTINA KDP', desc: 'Calcola le dimensioni complete della copertina Amazon KDP, spessore del dorso e abbondanza.', href: '/tools/kdp-cover-calculator/', icon: 'LIBRO' },
    ],
    guide: {
      badge: 'GUIDA AL FORMATO FOTO 4X6',
      headingPrefix: 'TUTTO QUELLO CHE DEVI SAPERE SUL',
      headingHighlight: 'FORMATO FOTO 4X6',
      introP1:
        'Il formato foto 4x6 è la dimensione di stampa standard più diffusa al mondo. Che tu stia cercando il formato 4x6 in cm, mm o pixel a 300 DPI, questa guida completa ti fornisce tutte le conversioni e ti mostra come usare il nostro convertitore online gratuito.',
      introP2:
        'Nonostante la condivisione digitale, la foto 4x6 (10x15 cm) resta la scelta predefinita per album, cornici e cartoline presso laboratori come Walgreens, CVS, Walmart, Costco e servizi online.',
      whatIs: {
        title: 'COS’È IL FORMATO FOTO 4X6?',
        p1Html:
          'Una <strong>foto 4x6 standard</strong> misura esattamente <strong>4,0 × 6,0 pollici</strong>, pari a <strong>10,16 × 15,24 cm</strong> o <strong>101,6 × 152,4 mm</strong>. Il rapporto d’aspetto è <strong>2:3 (1:1,5)</strong>.',
        p2: 'È il formato predefinito dei chioschi fotografici e si adatta perfettamente ad album e cornici 10x15 cm.',
        imperialLabel: 'Imperiale (pollici)',
        imperialValue: '4,0 × 6,0 pol',
        cmLabel: 'Metrico (centimetri)',
        cmValue: '10,16 × 15,24 cm',
        mmLabel: 'Metrico (millimetri)',
        mmValue: '101,6 × 152,4 mm',
        pxLabel: 'Pixel @ 300 DPI',
        pxValue: '1200 × 1800 px',
        ratioLabel: 'Proporzioni',
        ratioValue: '2:3 (1 : 1,50)',
      },
      inPixels: {
        title: 'FORMATO FOTO 4X6 IN PIXEL',
        p1Html:
          'Le dimensioni digitali dipendono dalla risoluzione di stampa (DPI/PPI). Alla qualità standard di laboratorio di <strong>300 DPI</strong>:',
        rows: [
          { label: '300 DPI (Qualità di stampa standard)', value: '1200 × 1800 px', tone: 'gold' },
          { label: '300 DPI + 0,125″ Abbondanza (Senza bordi)', value: '1275 × 1875 px', tone: 'blue' },
          { label: '600 DPI (Fine-Art / Giclée)', value: '2400 × 3600 px', tone: 'white' },
          { label: '150 DPI (Bozza / Solo Web)', value: '600 × 900 px', tone: 'muted' },
        ],
        p2Html:
          'Un file con pochi pixel risulterà sfocato in stampa. Il nostro <strong>convertitore 4x6</strong> ridimensiona e ritaglia al pixel esatto.',
      },
      howTo: {
        title: 'COME USARE IL CONVERTITORE 4X6 ONLINE',
        subtitle: 'Gratuito • Nel browser • Nessun upload • Nessun account',
        steps: [
          { lead: 'Apri lo strumento 4x6 online.', body: 'Tutto avviene nel tuo browser: le immagini non lasciano mai il tuo dispositivo.' },
          { lead: 'Carica la foto', body: '(JPEG, PNG o WEBP) oppure trascinala nell’area di rilascio.' },
          { lead: 'Scegli la modalità di adattamento.', body: '"Ritaglia per riempire" per stampe senza bordi, o "Adatta con bordo" per mantenere tutta la foto.' },
          { lead: 'Imposta la risoluzione.', body: '300 DPI per stampe standard (1200 × 1800 px) o 600 DPI per stampe fine-art (2400 × 3600 px).' },
          { lead: 'Regola il ritaglio.', body: 'Sposta la selezione per non tagliare volti passando da 4:3 (smartphone) a 2:3 (4x6).' },
          { lead: 'Scarica.', body: 'Esporta in JPG alla massima qualità (100%) o PNG senza perdita, pronto per la stampa.' },
        ],
      },
      cmMm: {
        title: 'FORMATO FOTO 4X6 IN CM E MM',
        p1Html:
          'Un pollice equivale esattamente a 25,4 mm, quindi le misure metriche del <strong>formato foto 4x6</strong> sono:',
        rows: [
          { label: 'Formato foto 4x6 in cm', value: '10,16 × 15,24 cm' },
          { label: 'Formato foto 4x6 in mm', value: '101,6 × 152,4 mm' },
          { label: 'Formato foto 4x6 in pollici', value: '4,0 × 6,0 pol' },
        ],
      },
      whyCropped: {
        title: 'PERCHÉ LE FOTO DA CELLULARE VENGONO TAGLIATE IN 4X6',
        p1Html:
          'Gli smartphone scattano in <strong>4:3</strong>, ma la carta 4x6 usa il formato <strong>2:3</strong>. Senza adattamento, il chiosco taglia fino al 12% dei bordi.',
        p2Html:
          'Un <strong>convertitore foto 4x6</strong> ti dà il pieno controllo sul taglio o ti permette di aggiungere un bordo bianco pulito.',
      },
      comparison: {
        title: 'FORMATO 4X6 VS ALTRI FORMATI POPOLARI',
        headers: ['FORMATO', 'POLLICI', 'CM', 'PIXEL @ 300 DPI', 'IDEALE PER'],
        rows: [
          { name: 'Foto 4x6', inches: '4 × 6 pol', cm: '10,16 × 15,24 cm', pixels: '1200 × 1800 px', bestFor: 'Stampe standard, album, cartoline', highlight: true },
          { name: 'Foto 5x7', inches: '5 × 7 pol', cm: '12,7 × 17,78 cm', pixels: '1500 × 2100 px', bestFor: 'Cornici da tavolo, ritratti', highlight: false },
          { name: 'Foto 8x10', inches: '8 × 10 pol', cm: '20,32 × 25,4 cm', pixels: '2400 × 3000 px', bestFor: 'Quadri da parete, diplomi', highlight: false },
          { name: 'Portafoglio (2x3)', inches: '2 × 3 pol', cm: '5,08 × 7,62 cm', pixels: '600 × 900 px', bestFor: 'Mini ricordi, regali', highlight: false },
        ],
      },
      faq: {
        title: 'DOMANDE FREQUENTI SUL FORMATO FOTO 4X6',
        items: [
          { q: 'D: Qual è il formato foto 4x6 in pixel?', a: 'R: A 300 DPI standard è 1200 × 1800 px. Con abbondanza di 0,125″ per stampa senza bordi è 1275 × 1875 px.' },
          { q: 'D: Qual è il formato foto 4x6 in cm?', a: 'R: 10,16 × 15,24 cm (ovvero 101,6 × 152,4 mm).' },
          { q: 'D: Esiste un convertitore 4x6 online gratuito?', a: 'R: Sì. 4x6photosize funziona al 100% nel browser senza caricare immagini su alcun server.' },
          { q: 'D: Qual è il rapporto d’aspetto di una foto 4x6?', a: 'R: 2:3 (1 : 1,50). Le foto da smartphone sono di solito 4:3.' },
          { q: 'D: Quale DPI usare per stampe 4x6?', a: 'R: 300 DPI (1200 × 1800 px) per chioschi e laboratori, 600 DPI (2400 × 3600 px) per fine-art.' },
        ],
      },
      labs: {
        title: 'COMPATIBILITÀ CON LABORATORI E CHIOSCHI',
        p1Html:
          'Il 4x6 è il formato nativo della maggior parte dei chioschi. I file preparati con il nostro <strong>convertitore 4x6</strong> funzionano direttamente su:',
        list: [
          { name: 'Walgreens', desc: '— stampe 4x6 a 300 DPI, con o senza bordi.' },
          { name: 'CVS', desc: '— stampe 4x6 in giornata.' },
          { name: 'Walmart', desc: '— stampe 4x6 da SD, USB o smartphone.' },
          { name: 'Costco', desc: '— stampe fotografiche ad alta qualità.' },
          { name: 'Shutterfly / Snapfish', desc: '— ordini online di stampe 4x6.' },
        ],
        p2: 'Portare un file già pronto a 1200 × 1800 px evita ricampionamenti e tagli automatici al chiosco.',
      },
      dpiCalc: {
        title: 'COME CALCOLARE I PIXEL 4X6 A QUALSIASI DPI',
        p1: 'Moltiplica ciascuna dimensione in pollici per il DPI desiderato:',
        widthFormula: 'Larghezza: 4 pollici × DPI',
        heightFormula: 'Altezza: 6 pollici × DPI',
        examples: [
          { prefix: 'Esempio @ 300 DPI: 4 × 300 = 1200 px, 6 × 300 = 1800 px →', result: '1200 × 1800 px' },
          { prefix: 'Esempio @ 150 DPI: 4 × 150 = 600 px, 6 × 150 = 900 px →', result: '600 × 900 px', suffix: '(solo bozza)' },
          { prefix: 'Esempio @ 600 DPI: 4 × 600 = 2400 px, 6 × 600 = 3600 px →', result: '2400 × 3600 px' },
        ],
        p2Html: 'Il nostro <strong>convertitore 4x6 online</strong> esegue automaticamente tutti i calcoli.',
      },
      bestPractices: {
        title: 'BUONE PRATICHE PER STAMPE 4X6 NITIDE',
        items: [
          { title: '1. Parti dall’alta risoluzione', body: 'Usa sempre la foto originale più grande disponibile.' },
          { title: '2. Controlla il ritaglio', body: 'Passando da 4:3 a 2:3, mantieni volti e soggetti ben centrati.' },
          { title: '3. Esporta a 300 DPI', body: '1200 × 1800 px è lo standard ottimale per i laboratori.' },
          { title: '4. Qualità JPG massima', body: 'Esporta in JPG al 100% o PNG senza perdita.' },
          { title: '5. Massima privacy', body: 'Tutto viene elaborato nel browser, senza invio di file.' },
          { title: '6. Abbondanza senza bordi', body: 'Per stampe al vivo usa 1275 × 1875 px con 0,125″ di abbondanza.' },
        ],
      },
      cta: {
        badge: 'PRONTO A RIDIMENSIONARE?',
        headingPrefix: 'CONVERTI LA TUA IMMAGINE IN',
        headingHighlight: 'FORMATO FOTO 4X6',
        button: 'USA IL CONVERTITORE 4X6',
      },
    },
  },
};
