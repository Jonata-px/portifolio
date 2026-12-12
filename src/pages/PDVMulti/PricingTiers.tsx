import { motion } from "framer-motion";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import styles from "./PricingTiers.module.css";
import {
  SUBSCRIBE_URL,
  breakEven,
  money,
  type FreeLimits,
  type PlanKey,
  type Prices,
} from "./pdvPlans";

// Os mesmos cinco planos e benefícios da tela de planos do app e da página de
// assinaturas (menupdvmulti.web.app/assinaturas). Os preços vêm do Stripe.
// "Assinar" leva para aquela página, que faz o login e o pagamento.

type Lang = "pt" | "en";
type Feature = { label: string; included?: boolean };
type Card = {
  key: PlanKey | "free";
  name: string;
  forWhom: string;
  emphasize?: boolean;
  price: string | null;
  suffix: string;
  note?: string;
  badge?: string;
  features: Feature[];
};

const EXAMPLE_INVOICES = 300;

const text = {
  pt: {
    month: "/ mês",
    year: "/ ano",
    free: "Grátis",
    freeForWhom: "Só no celular Android, depois dos 14 dias de teste.",
    basic: "Básico",
    basicForWhom: "Só vendas, sem nota fiscal.",
    usage: "Por uso",
    usageForWhom: "Para quem emite poucas notas.",
    monthly: "Premium mensal",
    annual: "Premium anual",
    manyInvoices: "Para quem emite muitas notas.",
    worthFrom: (n: number) => `Compensa se você emitir ${n} notas ou mais por mês.`,
    perInvoice: (price: string) => `+ ${price} por nota emitida`,
    example: (n: number, total: string) => `Ex.: ${n} notas = ${total} no mês`,
    annualNote: (perMonth: string, savings: string) => `Sai por ${perMonth} / mês: economia de ${savings} por ano`,
    bestValue: "Melhor custo-benefício",
    sales: "Vendas, estoque e clientes",
    windows: "Use também no Windows",
    noAds: "Sem anúncios",
    support: "Acesso ao suporte",
    unlimitedProducts: "Produtos ilimitados",
    unlimitedSales: "Vendas ilimitadas",
    unlimitedTeam: "Equipe ilimitada",
    invoices: "Nota fiscal (NFC-e/NF-e)",
    unlimitedInvoices: "Nota fiscal ilimitada",
    freeProducts: (n: number) => `Até ${n} produtos`,
    freeSales: (n: number) => `Até ${n} vendas por mês`,
    freeUsers: (n: number) => (n === 1 ? "Só o dono" : `Até ${n} pessoas, contando o dono`),
    freeInvoices: "5 notas fiscais grátis para testar",
    freeAdBonus: "Anúncio libera vendas e produtos extras",
    freeSupport: "Suporte liberado assistindo anúncio",
    windowsUse: "Uso no Windows",
    download: "Baixar grátis",
    subscribe: "Assinar",
    guide: (n: number) =>
      `Emite até ${n} notas por mês? O Por uso sai mais barato. Mais que isso, o Premium.`,
    trial:
      "Todo plano começa com 14 dias grátis, com tudo liberado e sem cartão. Para assinar, entre com o mesmo e-mail e senha do app.",
    failed: "Não foi possível carregar os preços agora. Eles aparecem na página de assinatura e na tela de planos do app.",
  },
  en: {
    month: "/ month",
    year: "/ year",
    free: "Free",
    freeForWhom: "Android phones only, after the 14-day trial.",
    basic: "Basic",
    basicForWhom: "Sales only, no fiscal invoices.",
    usage: "Pay per use",
    usageForWhom: "For businesses that issue few invoices.",
    monthly: "Premium monthly",
    annual: "Premium yearly",
    manyInvoices: "For businesses that issue many invoices.",
    worthFrom: (n: number) => `Worth it if you issue ${n} or more invoices a month.`,
    perInvoice: (price: string) => `+ ${price} per invoice issued`,
    example: (n: number, total: string) => `E.g.: ${n} invoices = ${total} a month`,
    annualNote: (perMonth: string, savings: string) => `Works out to ${perMonth} / month: save ${savings} a year`,
    bestValue: "Best value",
    sales: "Sales, inventory and customers",
    windows: "Also on Windows",
    noAds: "No ads",
    support: "Support access",
    unlimitedProducts: "Unlimited products",
    unlimitedSales: "Unlimited sales",
    unlimitedTeam: "Unlimited team",
    invoices: "Fiscal invoices (NFC-e/NF-e)",
    unlimitedInvoices: "Unlimited fiscal invoices",
    freeProducts: (n: number) => `Up to ${n} products`,
    freeSales: (n: number) => `Up to ${n} sales a month`,
    freeUsers: (n: number) => (n === 1 ? "Owner only" : `Up to ${n} people, owner included`),
    freeInvoices: "5 free fiscal invoices to try it out",
    freeAdBonus: "Watching an ad unlocks extra sales and products",
    freeSupport: "Support unlocked by watching an ad",
    windowsUse: "Windows use",
    download: "Download free",
    subscribe: "Subscribe",
    guide: (n: number) =>
      `Issue up to ${n} invoices a month? Pay per use is cheaper. Above that, Premium.`,
    trial:
      "Every plan starts with a free 14-day trial, everything unlocked, no card required. To subscribe, sign in with the same email and password as the app.",
    failed: "Prices couldn't be loaded right now. They're shown on the subscription page and in the app's plans screen.",
  },
};

function buildCards(lang: Lang, prices: Prices | null, limits: FreeLimits): Card[] {
  const t = text[lang];
  const { basic_monthly: basic, usage_monthly: usage, monthly, annual } = prices ?? {};
  const fmt = (amount: number, currency: string) => money(amount, currency, lang);
  const paid = (invoices: string, included = true): Feature[] =>
    [t.sales, t.windows, t.noAds, t.support, t.unlimitedProducts, t.unlimitedSales, t.unlimitedTeam]
      .map((label): Feature => ({ label }))
      .concat({ label: invoices, included });
  const premiumForWhom = (upTo: number | null) =>
    upTo === null ? { forWhom: t.manyInvoices } : { forWhom: t.worthFrom(upTo + 1), emphasize: true };
  const annualPerMonth = annual ? Math.round(annual.fixed.amount / 12) : undefined;
  const savings = monthly && annual ? monthly.fixed.amount * 12 - annual.fixed.amount : 0;
  const currency = basic?.fixed.currency ?? "BRL";

  const cards: (Card | false)[] = [
    {
      key: "free",
      name: t.free,
      forWhom: t.freeForWhom,
      price: fmt(0, currency),
      suffix: t.month,
      features: [
        { label: t.sales },
        { label: t.freeProducts(limits.maxProducts) },
        { label: t.freeSales(limits.maxSalesPerMonth) },
        { label: t.freeUsers(limits.maxUsers) },
        { label: t.freeInvoices },
        { label: t.freeAdBonus },
        { label: t.freeSupport },
        { label: t.windowsUse, included: false },
        { label: t.noAds, included: false },
      ],
    },
    {
      key: "basic_monthly",
      name: t.basic,
      forWhom: t.basicForWhom,
      price: basic ? fmt(basic.fixed.amount, basic.fixed.currency) : null,
      suffix: t.month,
      features: paid(t.invoices, false),
    },
    // Sem o preço por nota (Stripe sem o preço medido), o card some: o
    // plano não teria como ser explicado.
    (!prices || Boolean(usage?.perInvoice)) && {
      key: "usage_monthly",
      name: t.usage,
      forWhom: t.usageForWhom,
      price: usage ? fmt(usage.fixed.amount, usage.fixed.currency) : null,
      suffix: t.month,
      note: usage?.perInvoice ? t.perInvoice(fmt(usage.perInvoice.amount, usage.perInvoice.currency)) : undefined,
      features: [
        ...paid(t.invoices),
        ...(usage?.perInvoice
          ? [
              {
                label: t.example(
                  EXAMPLE_INVOICES,
                  fmt(usage.fixed.amount + usage.perInvoice.amount * EXAMPLE_INVOICES, usage.fixed.currency)
                ),
              },
            ]
          : []),
      ],
    },
    {
      key: "monthly",
      name: t.monthly,
      ...premiumForWhom(breakEven(usage, monthly?.fixed.amount)),
      price: monthly ? fmt(monthly.fixed.amount, monthly.fixed.currency) : null,
      suffix: t.month,
      features: paid(t.unlimitedInvoices),
    },
    {
      key: "annual",
      name: t.annual,
      ...premiumForWhom(breakEven(usage, annualPerMonth)),
      price: annual ? fmt(annual.fixed.amount, annual.fixed.currency) : null,
      suffix: t.year,
      note:
        annual && savings > 0
          ? t.annualNote(fmt(annualPerMonth!, annual.fixed.currency), fmt(savings, annual.fixed.currency))
          : undefined,
      badge: t.bestValue,
      features: paid(t.unlimitedInvoices),
    },
  ];
  return cards.filter((card): card is Card => Boolean(card));
}

export default function PricingTiers({
  lang,
  prices,
  limits,
  failed,
}: {
  lang: Lang;
  prices: Prices | null;
  limits: FreeLimits;
  failed: boolean;
}) {
  const t = text[lang];
  const cards = buildCards(lang, prices, limits);
  const guide = breakEven(prices?.usage_monthly, prices?.monthly?.fixed.amount);

  return (
    <div>
      {guide !== null && <p className={styles.guide}>{t.guide(guide)}</p>}
      <div className={styles.grid}>
        {cards.map((card, i) => {
          const featured = card.key === "annual";
          return (
            <motion.div
              key={card.key}
              className={`${styles.card} ${featured ? styles.featured : ""}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              {card.badge && <span className={styles.badge}>{card.badge}</span>}
              <div>
                <div className={styles.tierName}>{card.name}</div>
                <p className={`${styles.tierTagline} ${card.emphasize ? styles.emphasize : ""}`}>{card.forWhom}</p>
              </div>
              <div>
                <div className={styles.price}>
                  {card.price ?? <span className={styles.pricePending}>—</span>}
                  <span className={styles.suffix}>{card.suffix}</span>
                </div>
                {card.note && <div className={styles.priceNote}>{card.note}</div>}
              </div>
              <ul className={styles.list}>
                {card.features.map((feature) => (
                  <li key={feature.label} className={`${styles.item} ${feature.included === false ? styles.excluded : ""}`}>
                    {feature.included === false ? (
                      <FaTimesCircle className={styles.itemIconOff} />
                    ) : (
                      <FaCheckCircle className={styles.itemIcon} />
                    )}
                    <span>{feature.label}</span>
                  </li>
                ))}
              </ul>
              <a
                href={card.key === "free" ? "#download" : SUBSCRIBE_URL}
                className={`${styles.cta} ${featured ? styles.ctaFeatured : ""}`}
              >
                {card.key === "free" ? t.download : t.subscribe}
              </a>
            </motion.div>
          );
        })}
      </div>
      <p className={styles.note}>{failed ? t.failed : t.trial}</p>
    </div>
  );
}
