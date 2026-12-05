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
  en: { meta: { title: 'Privacy Policy — PrecisionPrint', description: 'PrecisionPrint Privacy Policy. 100% client-side processing — no images are uploaded to any server. Your photos stay private.', ogTitle: 'Privacy Policy — PrecisionPrint', ogDescription: 'PrecisionPrint Privacy Policy. 100% client-side processing, no server upload.', twitterTitle: 'Privacy Policy — PrecisionPrint', twitterDescription: 'PrecisionPrint Privacy Policy. 100% client-side, no server upload.' }, eyebrow: 'PRIVACY', heading: 'PRIVACY POLICY' },
  es: { meta: { title: 'Política de Privacidad — PrecisiónPrint', description: 'Política de privacidad de PrecisiónPrint. Procesamiento 100% local — ninguna imagen se sube a ningún servidor.', ogTitle: 'Política de Privacidad — PrecisiónPrint', ogDescription: 'Política de privacidad. Procesamiento 100% local, sin envío al servidor.', twitterTitle: 'Política de Privacidad — PrecisiónPrint', twitterDescription: 'Política de privacidad. Procesamiento 100% local.' }, eyebrow: 'PRIVACIDAD', heading: 'POLÍTICA DE PRIVACIDAD' },
  ja: { meta: { title: 'プライバシーポリシー — 精密プリント', description: '精密プリントのプライバシーポリシー。100%クライアントサイド処理 — 画像はサーバーにアップロードされません。', ogTitle: 'プライバシーポリシー — 精密プリント', ogDescription: 'プライバシーポリシー。100%クライアントサイド処理、サーバー送信なし。', twitterTitle: 'プライバシーポリシー — 精密プリント', twitterDescription: 'プライバシーポリシー。100%クライアントサイド処理。' }, eyebrow: 'プライバシー', heading: 'プライバシーポリシー' },
  zh: { meta: { title: '隐私政策 — 精准印艺', description: '精准印艺的隐私政策。100%浏览器本地处理 — 图片不会上传到任何服务器。', ogTitle: '隐私政策 — 精准印艺', ogDescription: '隐私政策。100%浏览器本地处理，无服务器上传。', twitterTitle: '隐私政策 — 精准印艺', twitterDescription: '隐私政策。100%本地处理。' }, eyebrow: '隐私政策', heading: '隐私政策' },
  fr: { meta: { title: 'Politique de Confidentialité — PrécisionPrint', description: 'Politique de confidentialité de PrécisionPrint. Traitement 100% côté client — aucune image n\'est envoyée à un serveur.', ogTitle: 'Politique de Confidentialité — PrécisionPrint', ogDescription: 'Politique de confidentialité. Traitement 100% côté client, pas d\'envoi serveur.', twitterTitle: 'Politique de Confidentialité — PrécisionPrint', twitterDescription: 'Politique de confidentialité. 100% côté client.' }, eyebrow: 'CONFIDENTIALITÉ', heading: 'POLITIQUE DE CONFIDENTIALITÉ' },
  de: { meta: { title: 'Datenschutz — PräzisionPrint', description: 'Datenschutz von PräzisionPrint. 100% lokale Verarbeitung — keine Bilder werden auf Server hochgeladen.', ogTitle: 'Datenschutz — PräzisionPrint', ogDescription: 'Datenschutz. 100% lokale Verarbeitung, kein Server-Upload.', twitterTitle: 'Datenschutz — PräzisionPrint', twitterDescription: 'Datenschutz. 100% lokale Verarbeitung.' }, eyebrow: 'DATENSCHUTZ', heading: 'DATENSCHUTZ' },
  pt: { meta: { title: 'Política de Privacidade — PrecisãoPrint', description: 'Política de privacidade da PrecisãoPrint. Processamento 100% local — nenhuma imagem é enviada a nenhum servidor.', ogTitle: 'Política de Privacidade — PrecisãoPrint', ogDescription: 'Política de privacidade. Processamento 100% local, sem envio ao servidor.', twitterTitle: 'Política de Privacidade — PrecisãoPrint', twitterDescription: 'Política de privacidade. Processamento 100% local.' }, eyebrow: 'PRIVACIDADE', heading: 'POLÍTICA DE PRIVACIDADE' },
  ko: { meta: { title: '개인정보 처리방침 — 정밀프린트', description: '정밀프린트의 개인정보 처리방침. 100% 클라이언트 측 처리 — 이미지는 서버에 업로드되지 않습니다.', ogTitle: '개인정보 처리방침 — 정밀프린트', ogDescription: '개인정보 처리방침. 100% 클라이언트 측 처리, 서버 전송 없음.', twitterTitle: '개인정보 처리방침 — 정밀프린트', twitterDescription: '개인정보 처리방침. 100% 클라이언트 측 처리.' }, eyebrow: '개인정보', heading: '개인정보 처리방침' },
  it: { meta: { title: 'Privacy Policy — PrecisionePrint', description: 'Privacy Policy di PrecisionePrint. Elaborazione 100% lato client — nessuna immagine viene caricata su alcun server.', ogTitle: 'Privacy Policy — PrecisionePrint', ogDescription: 'Privacy Policy. Elaborazione 100% lato client, nessun caricamento su server.', twitterTitle: 'Privacy Policy — PrecisionePrint', twitterDescription: 'Privacy Policy. Elaborazione 100% lato client.' }, eyebrow: 'PRIVACY', heading: 'PRIVACY POLICY' },
};
