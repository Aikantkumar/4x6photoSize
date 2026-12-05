import type { Lang } from '../../../ui';

export interface InfoPageCopy {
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
  philosophyTitle: string;
  philosophyBody: string;
  designTitle: string;
  designBody: string;
}

export const dict: Record<Lang, InfoPageCopy> = {
  en: {
    meta: {
      title: 'About Us — PrecisionPrint',
      description: 'About PrecisionPrint: a precision 4x6 photo size converter and prepress measurement tool built with Lamborghini-inspired design and 100% client-side privacy.',
      ogTitle: 'About Us — PrecisionPrint',
      ogDescription: 'About PrecisionPrint. Precision 4x6 photo size converter built with aerodynamic precision and 100% client-side privacy.',
      twitterTitle: 'About Us — PrecisionPrint',
      twitterDescription: 'About PrecisionPrint. Precision 4x6 photo size converter built with aerodynamic precision and 100% client-side privacy.',
    },
    eyebrow: 'COMPANY',
    heading: 'ABOUT US',
    philosophyTitle: 'OUR PHILOSOPHY',
    philosophyBody: 'We believe print should be predictable. Phone photos get cropped at kiosks because aspect ratios mismatch. PrecisionPrint gives you full control over your crop, resolution, and bleed.',
    designTitle: 'LAMBORGHINI-INSPIRED DESIGN',
    designBody: 'Our interface follows Lamborghini architectural rules: sharp angles, aerodynamic precision, zero-latency performance, and a dark, focused aesthetic.',
  },
  es: {
    meta: {
      title: 'Sobre Nosotros — PrecisiónPrint',
      description: 'Sobre PrecisiónPrint: un conversor de tamaño foto 4x6 de precisión y herramienta de medición de preimpresión.',
      ogTitle: 'Sobre Nosotros — PrecisiónPrint',
      ogDescription: 'Sobre PrecisiónPrint. Conversor de foto 4x6 con precisión aerodinámica y privacidad 100% local.',
      twitterTitle: 'Sobre Nosotros — PrecisiónPrint',
      twitterDescription: 'Sobre PrecisiónPrint. Conversor de foto 4x6 con privacidad 100% local.',
    },
    eyebrow: 'EMPRESA',
    heading: 'SOBRE NOSOTROS',
    philosophyTitle: 'NUESTRA FILOSOFÍA',
    philosophyBody: 'Creemos que la impresión debería ser predecible. Las fotos de teléfono se recortan en los quioscos porque las relaciones de aspecto no coinciden.',
    designTitle: 'DISEÑO INSPIRADO EN LAMBORGHINI',
    designBody: 'Nuestra interfaz sigue las reglas arquitectónicas de Lamborghini: ángulos agudos, precisión aerodinámica, rendimiento de latencia cero.',
  },
  ja: {
    meta: {
      title: '私たちについて — 精密プリント',
      description: '精密プリントについて: ランボルギーニインスパイアデザインと100%クライアントサイドプライバシーの精密4x6写真サイズ変換ツール。',
      ogTitle: '私たちについて — 精密プリント',
      ogDescription: '精密プリント。空力的な精密さと100%クライアントサイドプライバシーの4x6写真サイズ変換ツール。',
      twitterTitle: '私たちについて — 精密プリント',
      twitterDescription: '精密プリント。空力的な精密さと100%クライアントサイドプライバシーの4x6写真サイズ変換ツール。',
    },
    eyebrow: '会社情報',
    heading: '私たちについて',
    philosophyTitle: '私たちの哲学',
    philosophyBody: '私たちは印刷が予測可能であるべきだと信じています。スマホ写真はアスペクト比の不一致でキオスクでトリミングされます。',
    designTitle: 'ランボルギーニインスパイアデザイン',
    designBody: 'インターフェースはランボルギーニ建築ルールに従います：鋭い角度、空力的な精密さ、ゼロレイテンシー性能。',
  },
  zh: {
    meta: {
      title: '关于我们 — 精准印艺',
      description: '关于精准印艺：带有兰博基尼灵感设计和100%浏览器本地隐私保护的精密4x6照片尺寸转换与印前测量工具。',
      ogTitle: '关于我们 — 精准印艺',
      ogDescription: '精准印艺。带有空气动力学级精准设计和100%浏览器本地隐私保护的4x6照片尺寸转换工具。',
      twitterTitle: '关于我们 — 精准印艺',
      twitterDescription: '精准印艺。带有空气动力学级精准设计和100%浏览器本地隐私保护的4x6照片尺寸转换工具。',
    },
    eyebrow: '公司',
    heading: '关于我们',
    philosophyTitle: '我们的理念',
    philosophyBody: '我们相信打印应该是可预测的。手机照片在照相亭被裁剪是因为宽高比不匹配。',
    designTitle: '兰博基尼灵感设计',
    designBody: '我们的界面遵循兰博基尼建筑规则：锐利的角度、空气动力学级精度、零延迟性能。',
  },
};
