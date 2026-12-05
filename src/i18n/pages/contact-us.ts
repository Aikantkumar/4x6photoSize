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
  en: { meta: { title: 'Contact Us — PrecisionPrint', description: 'Contact PrecisionPrint. Get in touch with our precision photo size converter and prepress measurement tool team.', ogTitle: 'Contact Us — PrecisionPrint', ogDescription: 'Contact PrecisionPrint. Precision 4x6 photo size converter and prepress measurement tool team.', twitterTitle: 'Contact Us — PrecisionPrint', twitterDescription: 'Contact PrecisionPrint team.' }, eyebrow: 'CONTACT', heading: 'CONTACT US' },
  es: { meta: { title: 'Contacto — PrecisiónPrint', description: 'Contacte con PrecisiónPrint. Equipo del conversor de tamaño foto 4x6 y herramienta de medición de preimpresión.', ogTitle: 'Contacto — PrecisiónPrint', ogDescription: 'Contacte con PrecisiónPrint. Equipo de conversor de foto 4x6.', twitterTitle: 'Contacto — PrecisiónPrint', twitterDescription: 'Contacte con el equipo de PrecisiónPrint.' }, eyebrow: 'CONTACTO', heading: 'CONTACTO' },
  ja: { meta: { title: 'お問い合わせ — 精密プリント', description: '精密プリントへのお問い合わせ。精密4x6写真サイズ変換ツールとプリプレス測定ツールチーム。', ogTitle: 'お問い合わせ — 精密プリント', ogDescription: '精密プリントチームへのお問い合わせ。', twitterTitle: 'お問い合わせ — 精密プリント', twitterDescription: '精密プリントチームへお問い合わせ。' }, eyebrow: 'お問い合わせ', heading: 'お問い合わせ' },
  zh: { meta: { title: '联系我们 — 精准印艺', description: '联系精准印艺。精密4x6照片尺寸转换与印前测量工具团队。', ogTitle: '联系我们 — 精准印艺', ogDescription: '联系精准印艺团队。', twitterTitle: '联系我们 — 精准印艺', twitterDescription: '联系精准印艺团队。' }, eyebrow: '联系我们', heading: '联系我们' },
  fr: { meta: { title: 'Contact — PrécisionPrint', description: 'Contactez PrécisionPrint. Équipe de l\'outil de conversion de photo 4x6 et de mesure prépresse.', ogTitle: 'Contact — PrécisionPrint', ogDescription: 'Contactez PrécisionPrint. Équipe du convertisseur de photo 4x6.', twitterTitle: 'Contact — PrécisionPrint', twitterDescription: 'Contactez l\'équipe PrécisionPrint.' }, eyebrow: 'CONTACT', heading: 'CONTACT' },
  de: { meta: { title: 'Kontakt — PräzisionPrint', description: 'Kontaktieren Sie PräzisionPrint. Team des präzisen 4x6 Foto-Konverters und Druckvorstufen-Messwerkzeugs.', ogTitle: 'Kontakt — PräzisionPrint', ogDescription: 'Kontaktieren Sie das PräzisionPrint Team.', twitterTitle: 'Kontakt — PräzisionPrint', twitterDescription: 'Kontaktieren Sie das PräzisionPrint Team.' }, eyebrow: 'KONTAKT', heading: 'KONTAKT' },
  pt: { meta: { title: 'Contato — PrecisãoPrint', description: 'Entre em contato com a PrecisãoPrint. Equipe da ferramenta de conversão de tamanho de foto 4x6 e medição pré-impressão.', ogTitle: 'Contato — PrecisãoPrint', ogDescription: 'Entre em contato com a PrecisãoPrint.', twitterTitle: 'Contato — PrecisãoPrint', twitterDescription: 'Entre em contato com a equipe da PrecisãoPrint.' }, eyebrow: 'CONTATO', heading: 'CONTATO' },
  ko: { meta: { title: '문의하기 — 정밀프린트', description: '정밀프린트에 문의하세요. 정밀 4x6 사진 크기 변환기 및 프리프레스 측정 도구 팀.', ogTitle: '문의하기 — 정밀프린트', ogDescription: '정밀프린트 팀에 문의하세요.', twitterTitle: '문의하기 — 정밀프린트', twitterDescription: '정밀프린트 팀에 문의하세요.' }, eyebrow: '문의하기', heading: '문의하기' },
  it: { meta: { title: 'Contatti — PrecisionePrint', description: 'Contatta PrecisionePrint. Team dello strumento di conversione foto 4x6 e misurazione prestampa.', ogTitle: 'Contatti — PrecisionePrint', ogDescription: 'Contatta il team PrecisionePrint.', twitterTitle: 'Contatti — PrecisionePrint', twitterDescription: 'Contatta il team PrecisionePrint.' }, eyebrow: 'CONTATTI', heading: 'CONTATTI' },
};
