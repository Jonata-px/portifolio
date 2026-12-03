// App novo: acrescentar aqui (com o ícone em public/feedback-icons/{slug}.webp)
// e em pdv-windows/functions/src/feedback/consts.ts.
export interface FeedbackApp {
  slug: string;
  name: string;
  packageName: string;
}

export const FEEDBACK_APPS: FeedbackApp[] = [
  { slug: "pdv-multi", name: "PDV Multi", packageName: "com.jfcoder.pdvmulti" },
  { slug: "pdv-offline", name: "PDV Offline", packageName: "com.jfcoder.pdv" },
  { slug: "rodou", name: "Rodou", packageName: "com.jfcoder.rodou" },
  { slug: "diario-caminhoneiro", name: "Diário do Caminhoneiro", packageName: "com.jfcoder.diariocaminhoneiro" },
  { slug: "mestre-do-ar", name: "Mestre do Ar", packageName: "com.jfcoder.mestredoar" },
  { slug: "mestre-da-piscina", name: "Mestre da Piscina", packageName: "com.jfcoder.mestredapiscina" },
  { slug: "mestre-da-dedetizacao", name: "Mestre da Dedetização", packageName: "com.jfcoder.mestredadedetizacao" },
  { slug: "mestre-da-higienizacao", name: "Mestre da Higienização", packageName: "com.jfcoder.mestredahigienizacao" },
  { slug: "solvy", name: "Solvy", packageName: "com.jfcoder.solvy" },
  { slug: "professor-particular", name: "Professor Particular", packageName: "com.jfcoder.professor" },
  { slug: "ilst", name: "Ilst", packageName: "com.jfcoder.ilst" },
  { slug: "game-promo-alert", name: "Game Promo Alert", packageName: "br.com.jfcoder.promotion_game_alert" },
  { slug: "goalflow", name: "GoalFlow", packageName: "br.com.jfcoder.goalbuilder" },
  { slug: "w2-estacionamentos", name: "W2 Estacionamentos", packageName: "br.com.jfcoder.w2estacionamento" },
];

// Aceita o apelido ou o nome do pacote.
export function findApp(value: string | null): FeedbackApp | undefined {
  const key = value?.trim().toLowerCase();
  return FEEDBACK_APPS.find((a) => a.slug === key || a.packageName === key);
}

export const appIcon = (app: FeedbackApp) => `/feedback-icons/${app.slug}.webp`;
