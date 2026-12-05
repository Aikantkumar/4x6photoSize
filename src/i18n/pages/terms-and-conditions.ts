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
}

export const dict: Record<Lang, InfoPageCopy> = {
  en: { meta: { title: 'Terms & Conditions — PrecisionPrint', description: 'PrecisionPrint Terms & Conditions. Terms of use for the precision photo size converter and prepress measurement tools.', ogTitle: 'Terms & Conditions — PrecisionPrint', ogDescription: 'PrecisionPrint Terms & Conditions. Terms of use for photo size converter tools.', twitterTitle: 'Terms & Conditions — PrecisionPrint', twitterDescription: 'PrecisionPrint Terms & Conditions.' }, eyebrow: 'LEGAL', heading: 'TERMS & CONDITIONS' },
  es: { meta: { title: 'Términos y Condiciones — PrecisiónPrint', description: 'Términos y condiciones de PrecisiónPrint. Términos de uso para el conversor de tamaño foto 4x6 y herramientas de preimpresión.', ogTitle: 'Términos y Condiciones — PrecisiónPrint', ogDescription: 'Términos y condiciones. Términos de uso para herramientas de conversor de foto.', twitterTitle: 'Términos y Condiciones — PrecisiónPrint', twitterDescription: 'Términos y condiciones de PrecisiónPrint.' }, eyebrow: 'LEGAL', heading: 'TÉRMINOS Y CONDICIONES' },
  ja: { meta: { title: '利用規約 — 精密プリント', description: '精密プリントの利用規約。精密4x6写真サイズ変換ツールとプリプレス測定ツールの利用規約。', ogTitle: '利用規約 — 精密プリント', ogDescription: '利用規約。写真サイズ変換ツールの利用規約。', twitterTitle: '利用規約 — 精密プリント', twitterDescription: '精密プリントの利用規約。' }, eyebrow: '規約', heading: '利用規約' },
  zh: { meta: { title: '条款与条件 — 精准印艺', description: '精准印艺的条款与条件。精密4x6照片尺寸转换器和印前测量工具的使用条款。', ogTitle: '条款与条件 — 精准印艺', ogDescription: '条款与条件。照片尺寸转换器工具的使用条款。', twitterTitle: '条款与条件 — 精准印艺', twitterDescription: '精准印艺的条款与条件。' }, eyebrow: '条款', heading: '条款与条件' },
  fr: { meta: { title: 'Conditions Générales — PrécisionPrint', description: 'Conditions générales de PrécisionPrint. Conditions d\'utilisation pour l\'outil de conversion de photo 4x6 et les outils de mesure prépresse.', ogTitle: 'Conditions Générales — PrécisionPrint', ogDescription: 'Conditions générales. Conditions d\'utilisation pour les outils de conversion de photo.', twitterTitle: 'Conditions Générales — PrécisionPrint', twitterDescription: 'Conditions générales de PrécisionPrint.' }, eyebrow: 'LÉGAL', heading: 'CONDITIONS GÉNÉRALES' },
  de: { meta: { title: 'AGB — PräzisionPrint', description: 'AGB von PräzisionPrint. Nutzungsbedingungen für den präzisen 4x6 Foto-Konverter und Druckvorstufen-Messwerkzeuge.', ogTitle: 'AGB — PräzisionPrint', ogDescription: 'AGB. Nutzungsbedingungen für Foto-Konverter-Tools.', twitterTitle: 'AGB — PräzisionPrint', twitterDescription: 'AGB von PräzisionPrint.' }, eyebrow: 'RECHTLICHES', heading: 'AGB' },
  pt: { meta: { title: 'Termos e Condições — PrecisãoPrint', description: 'Termos e condições da PrecisãoPrint. Termos de uso para o conversor de tamanho de foto 4x6 e ferramentas de medição pré-impressão.', ogTitle: 'Termos e Condições — PrecisãoPrint', ogDescription: 'Termos e condições. Termos de uso para ferramentas de conversor de foto.', twitterTitle: 'Termos e Condições — PrecisãoPrint', twitterDescription: 'Termos e condições da PrecisãoPrint.' }, eyebrow: 'LEGAL', heading: 'TERMOS E CONDIÇÕES' },
  ko: { meta: { title: '이용약관 — 정밀프린트', description: '정밀프린트의 이용약관. 정밀 4x6 사진 크기 변환기 및 프리프레스 측정 도구의 사용 약관.', ogTitle: '이용약관 — 정밀프린트', ogDescription: '이용약관. 사진 크기 변환기 도구의 사용 약관.', twitterTitle: '이용약관 — 정밀프린트', twitterDescription: '정밀프린트의 이용약관.' }, eyebrow: '법률', heading: '이용약관' },
  it: { meta: { title: 'Termini e Condizioni — PrecisionePrint', description: 'Termini e Condizioni di PrecisionePrint. Termini di utilizzo per lo strumento di conversione foto 4x6 e gli strumenti di misurazione prestampa.', ogTitle: 'Termini e Condizioni — PrecisionePrint', ogDescription: 'Termini e Condizioni. Termini di utilizzo per strumenti di conversione foto.', twitterTitle: 'Termini e Condizioni — PrecisionePrint', twitterDescription: 'Termini e Condizioni di PrecisionePrint.' }, eyebrow: 'LEGALE', heading: 'TERMINI E CONDIZIONI' },
};
