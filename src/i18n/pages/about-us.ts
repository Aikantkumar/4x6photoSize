import type { Lang } from '../ui';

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
      title: 'About Us — 4x6photosize',
      description: 'About 4x6photosize: a precision 4x6 photo size converter and prepress measurement tool built with Lamborghini-inspired design and 100% client-side privacy.',
      ogTitle: 'About Us — 4x6photosize',
      ogDescription: 'About 4x6photosize. 4x6 photo size converter built with aerodynamic precision and 100% client-side privacy.',
      twitterTitle: 'About Us — 4x6photosize',
      twitterDescription: 'About 4x6photosize. 4x6 photo size converter built with aerodynamic precision and 100% client-side privacy.',
    },
    eyebrow: 'COMPANY',
    heading: 'ABOUT US',
    philosophyTitle: 'OUR PHILOSOPHY',
    philosophyBody: 'We believe print should be predictable. Phone photos get cropped at kiosks because aspect ratios mismatch. 4x6photosize gives you full control over your crop, resolution, and bleed.',
    designTitle: 'LAMBORGHINI-INSPIRED DESIGN',
    designBody: 'Our interface follows Lamborghini architectural rules: sharp angles, aerodynamic precision, zero-latency performance, and a dark, focused aesthetic.',
  },
  es: {
    meta: {
      title: 'Sobre Nosotros — 4x6photosize',
      description: 'Sobre 4x6photosize: un conversor de tamaño foto 4x6 de precisión y herramienta de medición de preimpresión.',
      ogTitle: 'Sobre Nosotros — 4x6photosize',
      ogDescription: 'Sobre 4x6photosize. Conversor de foto 4x6 con precisión aerodinámica y privacidad 100% local.',
      twitterTitle: 'Sobre Nosotros — 4x6photosize',
      twitterDescription: 'Sobre 4x6photosize. Conversor de foto 4x6 con privacidad 100% local.',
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
      title: '私たちについて — 4x6photosize',
      description: '4x6photosizeについて: ランボルギーニインスパイアデザインと100%クライアントサイドプライバシーの精密4x6写真サイズ変換ツール。',
      ogTitle: '私たちについて — 4x6photosize',
      ogDescription: '4x6photosize。空力的な精密さと100%クライアントサイドプライバシーの4x6写真サイズ変換ツール。',
      twitterTitle: '私たちについて — 4x6photosize',
      twitterDescription: '4x6photosize。空力的な精密さと100%クライアントサイドプライバシーの4x6写真サイズ変換ツール。',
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
      title: '关于我们 — 4x6photosize',
      description: '关于4x6photosize：带有兰博基尼灵感设计和100%浏览器本地隐私保护的精密4x6照片尺寸转换与印前测量工具。',
      ogTitle: '关于我们 — 4x6photosize',
      ogDescription: '4x6photosize。带有空气动力学级精准设计和100%浏览器本地隐私保护的4x6照片尺寸转换工具。',
      twitterTitle: '关于我们 — 4x6photosize',
      twitterDescription: '4x6photosize。带有空气动力学级精准设计和100%浏览器本地隐私保护的4x6照片尺寸转换工具。',
    },
    eyebrow: '公司',
    heading: '关于我们',
    philosophyTitle: '我们的理念',
    philosophyBody: '我们相信打印应该是可预测的。手机照片在照相亭被裁剪是因为宽高比不匹配。',
    designTitle: '兰博基尼灵感设计',
    designBody: '我们的界面遵循兰博基尼建筑规则：锐利的角度、空气动力学级精度、零延迟性能。',
  },
  fr: {
    meta: {
      title: 'À Propos — 4x6photosize',
      description: 'À propos de 4x6photosize : un convertisseur de format photo 4x6 et outil de mesure prépresse conçu avec une précision aérodynamique et une confidentialité 100% locale.',
      ogTitle: 'À Propos — 4x6photosize',
      ogDescription: 'À propos de 4x6photosize. Convertisseur photo 4x6 100% côté client.',
      twitterTitle: 'À Propos — 4x6photosize',
      twitterDescription: 'Convertisseur photo 4x6 100% côté client sans envoi serveur.',
    },
    eyebrow: 'ENTREPRISE',
    heading: 'À PROPOS',
    philosophyTitle: 'NOTRE PHILOSOPHIE',
    philosophyBody: 'Nous pensons que l’impression doit être prévisible. Les photos de téléphone sont recadrées aux bornes à cause des différences de ratio. 4x6photosize vous donne un contrôle total.',
    designTitle: 'DESIGN INSPIRÉ DE LAMBORGHINI',
    designBody: 'Notre interface suit les règles architecturales Lamborghini : angles nets, précision aérodynamique, latence zéro et esthétique sombre épurée.',
  },
  de: {
    meta: {
      title: 'Über uns — 4x6photosize',
      description: 'Über 4x6photosize: ein präziser 4x6-Fotoformat-Konverter und Druckvorstufen-Messtool mit Lamborghini-inspiriertem Design und 100% lokaler Privatsphäre.',
      ogTitle: 'Über uns — 4x6photosize',
      ogDescription: 'Über 4x6photosize. Präziser 4x6 Foto-Konverter mit 100% lokaler Verarbeitung.',
      twitterTitle: 'Über uns — 4x6photosize',
      twitterDescription: 'Präziser 4x6 Foto-Konverter ohne Server-Upload.',
    },
    eyebrow: 'UNTERNEHMEN',
    heading: 'ÜBER UNS',
    philosophyTitle: 'UNSERE PHILOSOPHIE',
    philosophyBody: 'Wir glauben, dass Druck vorhersagbar sein sollte. Handyfotos werden an Kiosken beschnitten, weil Seitenverhältnisse nicht passen. 4x6photosize gibt Ihnen volle Kontrolle.',
    designTitle: 'LAMBORGHINI-INSPIRIERTES DESIGN',
    designBody: 'Unsere Oberfläche folgt Lamborghini-Architekturregeln: scharfe Winkel, aerodynamische Präzision, Null-Latenz-Performance und dunkle Ästhetik.',
  },
  pt: {
    meta: {
      title: 'Sobre Nós — 4x6photosize',
      description: 'Sobre a 4x6photosize: um conversor de tamanho de foto 4x6 e ferramenta de medição pré-impressão com design inspirado na Lamborghini e privacidade 100% local.',
      ogTitle: 'Sobre Nós — 4x6photosize',
      ogDescription: 'Sobre a 4x6photosize. Conversor de fotos 4x6 com privacidade 100% no navegador.',
      twitterTitle: 'Sobre Nós — 4x6photosize',
      twitterDescription: 'Conversor de fotos 4x6 100% local sem envio ao servidor.',
    },
    eyebrow: 'EMPRESA',
    heading: 'SOBRE NÓS',
    philosophyTitle: 'NOSSA FILOSOFIA',
    philosophyBody: 'Acreditamos que a impressão deve ser previsível. Fotos de celular são cortadas em quiosques porque as proporções não coincidem. A 4x6photosize dá controle total.',
    designTitle: 'DESIGN INSPIRADO NA LAMBORGHINI',
    designBody: 'Nossa interface segue regras arquitetônicas Lamborghini: ângulos precisos, desempenho de latência zero e estética escura focada.',
  },
  ko: {
    meta: {
      title: '회사 소개 — 4x6photosize',
      description: '4x6photosize 소개: 람보르기니 스타일의 정밀 디자인과 100% 클라이언트 측 개인정보 보호를 갖춘 4x6 사진 크기 변환기 및 프리프레스 측정 도구.',
      ogTitle: '회사 소개 — 4x6photosize',
      ogDescription: '4x6photosize. 100% 브라우저 로컬 처리 4x6 사진 크기 변환기.',
      twitterTitle: '회사 소개 — 4x6photosize',
      twitterDescription: '서버 업로드 없는 100% 로컬 4x6 사진 변환기.',
    },
    eyebrow: '회사',
    heading: '회사 소개',
    philosophyTitle: '우리의 철학',
    philosophyBody: '인쇄 결과는 예측 가능해야 합니다. 스마트폰 사진은 화면비 차이로 키오스크에서 잘리기 쉽습니다. 4x6photosize는 크롭, 해상도, 도련을 완벽히 제어합니다.',
    designTitle: '람보르기니 스타일 디자인',
    designBody: '날카로운 각도, 공기역학적 정밀함, 지연 없는 성능, 사진에 집중할 수 있는 다크 UI 아키텍처를 따릅니다.',
  },
  it: {
    meta: {
      title: 'Chi Siamo — 4x6photosize',
      description: 'Chi siamo: 4x6photosize è un convertitore formato foto 4x6 e strumento di misura prestampa con design ispirato a Lamborghini e privacy 100% locale.',
      ogTitle: 'Chi Siamo — 4x6photosize',
      ogDescription: '4x6photosize. Convertitore foto 4x6 100% lato client.',
      twitterTitle: 'Chi Siamo — 4x6photosize',
      twitterDescription: 'Convertitore foto 4x6 senza caricamento su server.',
    },
    eyebrow: 'AZIENDA',
    heading: 'CHI SIAMO',
    philosophyTitle: 'LA NOSTRA FILOSOFIA',
    philosophyBody: 'Crediamo che la stampa debba essere prevedibile. Le foto da smartphone vengono tagliate ai chioschi per via delle proporzioni diverse. 4x6photosize ti dà il controllo completo.',
    designTitle: 'DESIGN ISPIRATO A LAMBORGHINI',
    designBody: 'La nostra interfaccia segue regole architettoniche Lamborghini: angoli netti, precisione aerodinamica, latenza zero ed estetica scura essenziale.',
  },
};
