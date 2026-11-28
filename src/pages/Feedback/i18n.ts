export type Lang = "pt" | "en" | "es";

const pt = {
  htmlLang: "pt-BR",
  pageTitle: (app: string) => `Feedback · ${app}`,
  pickerTitle: "Sobre qual app você quer falar?",
  pickerSubtitle: "Sua mensagem vai direto para o desenvolvedor.",
  changeApp: "Trocar de app",
  title: (app: string) => `Ajude a melhorar o ${app}`,
  subtitle: "Sua mensagem vai direto para quem desenvolve o app. Leva menos de um minuto.",
  typeLegend: "O que você quer enviar?",
  types: {
    suggestion: { title: "Sugerir melhoria", text: "Uma ideia para o app ficar melhor para o seu uso" },
    bug: { title: "Relatar problema", text: "Algo falhou, travou ou não funciona como deveria" },
  },
  messageLabel: { suggestion: "Sua sugestão", bug: "O que aconteceu?" },
  placeholder: {
    suggestion: "Conte o que você gostaria que o app fizesse e em que isso ajudaria no seu dia a dia.",
    bug: "O que você estava fazendo? O que aconteceu? O que você esperava que acontecesse?",
  },
  tooShort: (n: number) => `Escreva pelo menos ${n} caracteres.`,
  emailLabel: "Seu e-mail",
  optional: "opcional",
  emailPlaceholder: "voce@exemplo.com",
  emailHelp: "Preencha se quiser receber um retorno. Usado somente para responder você.",
  invalidEmail: "Confira o e-mail ou deixe o campo vazio.",
  send: { suggestion: "Enviar sugestão", bug: "Enviar relato" },
  sending: "Enviando...",
  errorRate: "Você enviou várias mensagens em pouco tempo. Tente novamente mais tarde.",
  errorGeneric: "Não foi possível enviar. Verifique sua conexão e tente de novo. Seu texto foi mantido.",
  thanksTitle: "Obrigado pelo seu feedback!",
  thanks: {
    suggestion: (app: string) => `Sua ideia foi recebida. É com sugestões como a sua que o ${app} fica melhor.`,
    bug: (app: string) => `Seu relato foi recebido e vai ajudar a corrigir o ${app}. Desculpe pelo transtorno.`,
  },
  thanksReply: (email: string) => `Se for preciso, o retorno será enviado para ${email}.`,
  sendAnother: "Enviar outra mensagem",
  store: "Ver o app na Play Store",
};

type Dictionary = typeof pt;

const en: Dictionary = {
  htmlLang: "en",
  pageTitle: (app) => `Feedback · ${app}`,
  pickerTitle: "Which app is this about?",
  pickerSubtitle: "Your message goes straight to the developer.",
  changeApp: "Change app",
  title: (app) => `Help improve ${app}`,
  subtitle: "Your message goes straight to the app developer. It takes less than a minute.",
  typeLegend: "What would you like to send?",
  types: {
    suggestion: { title: "Suggest an improvement", text: "An idea to make the app work better for you" },
    bug: { title: "Report a problem", text: "Something failed, froze or doesn't work as expected" },
  },
  messageLabel: { suggestion: "Your suggestion", bug: "What happened?" },
  placeholder: {
    suggestion: "Tell us what you would like the app to do and how it would help you.",
    bug: "What were you doing? What happened? What did you expect to happen?",
  },
  tooShort: (n) => `Please write at least ${n} characters.`,
  emailLabel: "Your email",
  optional: "optional",
  emailPlaceholder: "you@example.com",
  emailHelp: "Fill it in if you would like a reply. Used only to answer you.",
  invalidEmail: "Check the email or leave the field empty.",
  send: { suggestion: "Send suggestion", bug: "Send report" },
  sending: "Sending...",
  errorRate: "You sent several messages in a short time. Please try again later.",
  errorGeneric: "We couldn't send it. Check your connection and try again. Your text was kept.",
  thanksTitle: "Thank you for your feedback!",
  thanks: {
    suggestion: (app) => `Your idea was received. Suggestions like yours make ${app} better.`,
    bug: (app) => `Your report was received and will help fix ${app}. Sorry for the trouble.`,
  },
  thanksReply: (email) => `If needed, the reply will be sent to ${email}.`,
  sendAnother: "Send another message",
  store: "View the app on Google Play",
};

const es: Dictionary = {
  htmlLang: "es",
  pageTitle: (app) => `Opinión · ${app}`,
  pickerTitle: "¿Sobre qué app quieres escribir?",
  pickerSubtitle: "Tu mensaje llega directamente al desarrollador.",
  changeApp: "Cambiar de app",
  title: (app) => `Ayuda a mejorar ${app}`,
  subtitle: "Tu mensaje llega directamente a quien desarrolla la app. Toma menos de un minuto.",
  typeLegend: "¿Qué quieres enviar?",
  types: {
    suggestion: { title: "Sugerir una mejora", text: "Una idea para que la app te sirva mejor" },
    bug: { title: "Informar un problema", text: "Algo falló, se trabó o no funciona como debería" },
  },
  messageLabel: { suggestion: "Tu sugerencia", bug: "¿Qué pasó?" },
  placeholder: {
    suggestion: "Cuenta qué te gustaría que hiciera la app y en qué te ayudaría.",
    bug: "¿Qué estabas haciendo? ¿Qué pasó? ¿Qué esperabas que pasara?",
  },
  tooShort: (n) => `Escribe al menos ${n} caracteres.`,
  emailLabel: "Tu correo",
  optional: "opcional",
  emailPlaceholder: "tu@ejemplo.com",
  emailHelp: "Complétalo si quieres recibir respuesta. Se usa solo para responderte.",
  invalidEmail: "Revisa el correo o deja el campo vacío.",
  send: { suggestion: "Enviar sugerencia", bug: "Enviar informe" },
  sending: "Enviando...",
  errorRate: "Enviaste varios mensajes en poco tiempo. Inténtalo de nuevo más tarde.",
  errorGeneric: "No se pudo enviar. Revisa tu conexión e inténtalo de nuevo. Tu texto se conservó.",
  thanksTitle: "¡Gracias por tu opinión!",
  thanks: {
    suggestion: (app) => `Recibimos tu idea. Con sugerencias como la tuya, ${app} mejora.`,
    bug: (app) => `Recibimos tu informe y ayudará a corregir ${app}. Disculpa las molestias.`,
  },
  thanksReply: (email) => `Si hace falta, la respuesta se enviará a ${email}.`,
  sendAnother: "Enviar otro mensaje",
  store: "Ver la app en Google Play",
};

export const dictionaries: Record<Lang, Dictionary> = { pt, en, es };

// Parâmetro ?lang= tem prioridade; senão o idioma do navegador (padrão: inglês).
export function detectLang(param: string | null): Lang {
  const code = (param || navigator.language || "").slice(0, 2).toLowerCase();
  return code === "pt" || code === "es" ? code : "en";
}
