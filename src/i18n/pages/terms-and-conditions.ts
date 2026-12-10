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
}

export const dict: Record<Lang, InfoPageCopy> = {
  en: { meta: { title: 'Terms & Conditions — 4x6photosize', description: '4x6photosize Terms & Conditions. Terms of use for the precision photo size converter and prepress measurement tools.', ogTitle: 'Terms & Conditions — 4x6photosize', ogDescription: '4x6photosize Terms & Conditions. Terms of use for photo size converter tools.', twitterTitle: 'Terms & Conditions — 4x6photosize', twitterDescription: '4x6photosize Terms & Conditions.' }, eyebrow: 'LEGAL', heading: 'TERMS & CONDITIONS' },
  es: { meta: { title: 'Términos y Condiciones — 4x6photosize', description: 'Términos y condiciones de 4x6photosize. Términos de uso para el conversor de tamaño foto 4x6 y herramientas de preimpresión.', ogTitle: 'Términos y Condiciones — 4x6photosize', ogDescription: 'Términos y condiciones. Términos de uso para herramientas de conversor de foto.', twitterTitle: 'Términos y Condiciones — 4x6photosize', twitterDescription: 'Términos y condiciones de 4x6photosize.' }, eyebrow: 'LEGAL', heading: 'TÉRMINOS Y CONDICIONES' },
  ja: { meta: { title: '利用規約 — 4x6photosize', description: '4x6photosizeの利用規約。精密4x6写真サイズ変換ツールとプリプレス測定ツールの利用規約。', ogTitle: '利用規約 — 4x6photosize', ogDescription: '利用規約。写真サイズ変換ツールの利用規約。', twitterTitle: '利用規約 — 4x6photosize', twitterDescription: '4x6photosizeの利用規約。' }, eyebrow: '規約', heading: '利用規約' },
  zh: { meta: { title: '条款与条件 — 4x6photosize', description: '4x6photosize的条款与条件。精密4x6照片尺寸转换器和印前测量工具的使用条款。', ogTitle: '条款与条件 — 4x6photosize', ogDescription: '条款与条件。照片尺寸转换器工具的使用条款。', twitterTitle: '条款与条件 — 4x6photosize', twitterDescription: '4x6photosize的条款与条件。' }, eyebrow: '条款', heading: '条款与条件' },
  fr: { meta: { title: 'Conditions Générales — 4x6photosize', description: 'Conditions générales de 4x6photosize. Conditions d\'utilisation pour l\'outil de conversion de photo 4x6 et les outils de mesure prépresse.', ogTitle: 'Conditions Générales — 4x6photosize', ogDescription: 'Conditions générales. Conditions d\'utilisation pour les outils de conversion de photo.', twitterTitle: 'Conditions Générales — 4x6photosize', twitterDescription: 'Conditions générales de 4x6photosize.' }, eyebrow: 'LÉGAL', heading: 'CONDITIONS GÉNÉRALES' },
  de: { meta: { title: 'AGB — 4x6photosize', description: 'AGB von 4x6photosize. Nutzungsbedingungen für den präzisen 4x6 Foto-Konverter und Druckvorstufen-Messwerkzeuge.', ogTitle: 'AGB — 4x6photosize', ogDescription: 'AGB. Nutzungsbedingungen für Foto-Konverter-Tools.', twitterTitle: 'AGB — 4x6photosize', twitterDescription: 'AGB von 4x6photosize.' }, eyebrow: 'RECHTLICHES', heading: 'AGB' },
  pt: { meta: { title: 'Termos e Condições — 4x6photosize', description: 'Termos e condições da 4x6photosize. Termos de uso para o conversor de tamanho de foto 4x6 e ferramentas de medição pré-impressão.', ogTitle: 'Termos e Condições — 4x6photosize', ogDescription: 'Termos e condições. Termos de uso para ferramentas de conversor de foto.', twitterTitle: 'Termos e Condições — 4x6photosize', twitterDescription: 'Termos e condições da 4x6photosize.' }, eyebrow: 'LEGAL', heading: 'TERMOS E CONDIÇÕES' },
  ko: { meta: { title: '이용약관 — 4x6photosize', description: '4x6photosize의 이용약관. 정밀 4x6 사진 크기 변환기 및 프리프레스 측정 도구의 사용 약관.', ogTitle: '이용약관 — 4x6photosize', ogDescription: '이용약관. 사진 크기 변환기 도구의 사용 약관.', twitterTitle: '이용약관 — 4x6photosize', twitterDescription: '4x6photosize의 이용약관.' }, eyebrow: '법률', heading: '이용약관' },
  it: { meta: { title: 'Termini e Condizioni — 4x6photosize', description: 'Termini e Condizioni di 4x6photosize. Termini di utilizzo per lo strumento di conversione foto 4x6 e gli strumenti di misurazione prestampa.', ogTitle: 'Termini e Condizioni — 4x6photosize', ogDescription: 'Termini e Condizioni. Termini di utilizzo per strumenti di conversione foto.', twitterTitle: 'Termini e Condizioni — 4x6photosize', twitterDescription: 'Termini e Condizioni di 4x6photosize.' }, eyebrow: 'LEGALE', heading: 'TERMINI E CONDIZIONI' },
};
