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
  en: { meta: { title: 'Privacy Policy — 4x6photosize', description: '4x6photosize Privacy Policy. 100% client-side processing — no images are uploaded to any server. Your photos stay private.', ogTitle: 'Privacy Policy — 4x6photosize', ogDescription: '4x6photosize Privacy Policy. 100% client-side processing, no server upload.', twitterTitle: 'Privacy Policy — 4x6photosize', twitterDescription: '4x6photosize Privacy Policy. 100% client-side, no server upload.' }, eyebrow: 'PRIVACY', heading: 'PRIVACY POLICY' },
  es: { meta: { title: 'Política de Privacidad — 4x6photosize', description: 'Política de privacidad de 4x6photosize. Procesamiento 100% local — ninguna imagen se sube a ningún servidor.', ogTitle: 'Política de Privacidad — 4x6photosize', ogDescription: 'Política de privacidad. Procesamiento 100% local, sin envío al servidor.', twitterTitle: 'Política de Privacidad — 4x6photosize', twitterDescription: 'Política de privacidad. Procesamiento 100% local.' }, eyebrow: 'PRIVACIDAD', heading: 'POLÍTICA DE PRIVACIDAD' },
  ja: { meta: { title: 'プライバシーポリシー — 4x6photosize', description: '4x6photosizeのプライバシーポリシー。100%クライアントサイド処理 — 画像はサーバーにアップロードされません。', ogTitle: 'プライバシーポリシー — 4x6photosize', ogDescription: 'プライバシーポリシー。100%クライアントサイド処理、サーバー送信なし。', twitterTitle: 'プライバシーポリシー — 4x6photosize', twitterDescription: 'プライバシーポリシー。100%クライアントサイド処理。' }, eyebrow: 'プライバシー', heading: 'プライバシーポリシー' },
  zh: { meta: { title: '隐私政策 — 4x6photosize', description: '4x6photosize的隐私政策。100%浏览器本地处理 — 图片不会上传到任何服务器。', ogTitle: '隐私政策 — 4x6photosize', ogDescription: '隐私政策。100%浏览器本地处理，无服务器上传。', twitterTitle: '隐私政策 — 4x6photosize', twitterDescription: '隐私政策。100%本地处理。' }, eyebrow: '隐私政策', heading: '隐私政策' },
  fr: { meta: { title: 'Politique de Confidentialité — 4x6photosize', description: 'Politique de confidentialité de 4x6photosize. Traitement 100% côté client — aucune image n\'est envoyée à un serveur.', ogTitle: 'Politique de Confidentialité — 4x6photosize', ogDescription: 'Politique de confidentialité. Traitement 100% côté client, pas d\'envoi serveur.', twitterTitle: 'Politique de Confidentialité — 4x6photosize', twitterDescription: 'Politique de confidentialité. 100% côté client.' }, eyebrow: 'CONFIDENTIALITÉ', heading: 'POLITIQUE DE CONFIDENTIALITÉ' },
  de: { meta: { title: 'Datenschutz — 4x6photosize', description: 'Datenschutz von 4x6photosize. 100% lokale Verarbeitung — keine Bilder werden auf Server hochgeladen.', ogTitle: 'Datenschutz — 4x6photosize', ogDescription: 'Datenschutz. 100% lokale Verarbeitung, kein Server-Upload.', twitterTitle: 'Datenschutz — 4x6photosize', twitterDescription: 'Datenschutz. 100% lokale Verarbeitung.' }, eyebrow: 'DATENSCHUTZ', heading: 'DATENSCHUTZ' },
  pt: { meta: { title: 'Política de Privacidade — 4x6photosize', description: 'Política de privacidade da 4x6photosize. Processamento 100% local — nenhuma imagem é enviada a nenhum servidor.', ogTitle: 'Política de Privacidade — 4x6photosize', ogDescription: 'Política de privacidade. Processamento 100% local, sem envio ao servidor.', twitterTitle: 'Política de Privacidade — 4x6photosize', twitterDescription: 'Política de privacidade. Processamento 100% local.' }, eyebrow: 'PRIVACIDADE', heading: 'POLÍTICA DE PRIVACIDADE' },
  ko: { meta: { title: '개인정보 처리방침 — 4x6photosize', description: '4x6photosize의 개인정보 처리방침. 100% 클라이언트 측 처리 — 이미지는 서버에 업로드되지 않습니다.', ogTitle: '개인정보 처리방침 — 4x6photosize', ogDescription: '개인정보 처리방침. 100% 클라이언트 측 처리, 서버 전송 없음.', twitterTitle: '개인정보 처리방침 — 4x6photosize', twitterDescription: '개인정보 처리방침. 100% 클라이언트 측 처리.' }, eyebrow: '개인정보', heading: '개인정보 처리방침' },
  it: { meta: { title: 'Privacy Policy — 4x6photosize', description: 'Privacy Policy di 4x6photosize. Elaborazione 100% lato client — nessuna immagine viene caricata su alcun server.', ogTitle: 'Privacy Policy — 4x6photosize', ogDescription: 'Privacy Policy. Elaborazione 100% lato client, nessun caricamento su server.', twitterTitle: 'Privacy Policy — 4x6photosize', twitterDescription: 'Privacy Policy. Elaborazione 100% lato client.' }, eyebrow: 'PRIVACY', heading: 'PRIVACY POLICY' },
};
