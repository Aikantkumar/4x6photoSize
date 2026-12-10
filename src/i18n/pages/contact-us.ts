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
  en: { meta: { title: 'Contact Us — 4x6photosize', description: 'Contact 4x6photosize. Get in touch with our precision photo size converter and prepress measurement tool team.', ogTitle: 'Contact Us — 4x6photosize', ogDescription: 'Contact 4x6photosize. 4x6 photo size converter and prepress measurement tool team.', twitterTitle: 'Contact Us — 4x6photosize', twitterDescription: 'Contact 4x6photosize team.' }, eyebrow: 'CONTACT', heading: 'CONTACT US' },
  es: { meta: { title: 'Contacto — 4x6photosize', description: 'Contacte con 4x6photosize. Equipo del conversor de tamaño foto 4x6 y herramienta de medición de preimpresión.', ogTitle: 'Contacto — 4x6photosize', ogDescription: 'Contacte con 4x6photosize. Equipo de conversor de foto 4x6.', twitterTitle: 'Contacto — 4x6photosize', twitterDescription: 'Contacte con el equipo de 4x6photosize.' }, eyebrow: 'CONTACTO', heading: 'CONTACTO' },
  ja: { meta: { title: 'お問い合わせ — 4x6photosize', description: '4x6photosizeへのお問い合わせ。精密4x6写真サイズ変換ツールとプリプレス測定ツールチーム。', ogTitle: 'お問い合わせ — 4x6photosize', ogDescription: '4x6photosizeチームへのお問い合わせ。', twitterTitle: 'お問い合わせ — 4x6photosize', twitterDescription: '4x6photosizeチームへお問い合わせ。' }, eyebrow: 'お問い合わせ', heading: 'お問い合わせ' },
  zh: { meta: { title: '联系我们 — 4x6photosize', description: '联系4x6photosize。精密4x6照片尺寸转换与印前测量工具团队。', ogTitle: '联系我们 — 4x6photosize', ogDescription: '联系4x6photosize团队。', twitterTitle: '联系我们 — 4x6photosize', twitterDescription: '联系4x6photosize团队。' }, eyebrow: '联系我们', heading: '联系我们' },
  fr: { meta: { title: 'Contact — 4x6photosize', description: 'Contactez 4x6photosize. Équipe de l\'outil de conversion de photo 4x6 et de mesure prépresse.', ogTitle: 'Contact — 4x6photosize', ogDescription: 'Contactez 4x6photosize. Équipe du convertisseur de photo 4x6.', twitterTitle: 'Contact — 4x6photosize', twitterDescription: 'Contactez l\'équipe 4x6photosize.' }, eyebrow: 'CONTACT', heading: 'CONTACT' },
  de: { meta: { title: 'Kontakt — 4x6photosize', description: 'Kontaktieren Sie 4x6photosize. Team des präzisen 4x6 Foto-Konverters und Druckvorstufen-Messwerkzeugs.', ogTitle: 'Kontakt — 4x6photosize', ogDescription: 'Kontaktieren Sie das 4x6photosize Team.', twitterTitle: 'Kontakt — 4x6photosize', twitterDescription: 'Kontaktieren Sie das 4x6photosize Team.' }, eyebrow: 'KONTAKT', heading: 'KONTAKT' },
  pt: { meta: { title: 'Contato — 4x6photosize', description: 'Entre em contato com a 4x6photosize. Equipe da ferramenta de conversão de tamanho de foto 4x6 e medição pré-impressão.', ogTitle: 'Contato — 4x6photosize', ogDescription: 'Entre em contato com a 4x6photosize.', twitterTitle: 'Contato — 4x6photosize', twitterDescription: 'Entre em contato com a equipe da 4x6photosize.' }, eyebrow: 'CONTATO', heading: 'CONTATO' },
  ko: { meta: { title: '문의하기 — 4x6photosize', description: '4x6photosize에 문의하세요. 정밀 4x6 사진 크기 변환기 및 프리프레스 측정 도구 팀.', ogTitle: '문의하기 — 4x6photosize', ogDescription: '4x6photosize 팀에 문의하세요.', twitterTitle: '문의하기 — 4x6photosize', twitterDescription: '4x6photosize 팀에 문의하세요.' }, eyebrow: '문의하기', heading: '문의하기' },
  it: { meta: { title: 'Contatti — 4x6photosize', description: 'Contatta 4x6photosize. Team dello strumento di conversione foto 4x6 e misurazione prestampa.', ogTitle: 'Contatti — 4x6photosize', ogDescription: 'Contatta il team 4x6photosize.', twitterTitle: 'Contatti — 4x6photosize', twitterDescription: 'Contatta il team 4x6photosize.' }, eyebrow: 'CONTATTI', heading: 'CONTATTI' },
};
