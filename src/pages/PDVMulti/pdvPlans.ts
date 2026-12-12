// Planos do PDV Multi com os preços reais do Stripe, lidos pela API REST do
// Firestore (leitura pública: products/{id}/prices e pdv/app/settings/freePlan),
// sem precisar do SDK do Firebase no site.
//
// Mesmas regras da página de assinaturas (pdv-menu/src/pages/Plans/plans.ts) e
// da tela de planos do app (premium_screen.dart). Quem assina vai para aquela
// página, que faz o login e o pagamento.
import { useEffect, useState } from "react";

export const SUBSCRIBE_URL = "https://menupdvmulti.web.app/assinaturas";

const FIRESTORE =
  "https://firestore.googleapis.com/v1/projects/giftify-36871/databases/(default)/documents";

export type PlanKey = "basic_monthly" | "usage_monthly" | "monthly" | "annual";

const PRODUCT_IDS: Record<PlanKey, string> = {
  basic_monthly: "prod_VBE93B0JMVpPV1",
  usage_monthly: "prod_VnBEIKy5jKEzAz",
  monthly: "prod_V3jAJ2ZFeRssWi",
  annual: "prod_V3jDZsIiqAHoTM",
};

type Price = { amount: number; currency: string; metered: boolean };
export type PlanPrices = { fixed: Price; perInvoice?: Price };
export type Prices = Partial<Record<PlanKey, PlanPrices>>;

export type FreeLimits = { maxProducts: number; maxSalesPerMonth: number; maxUsers: number };
export const FREE_LIMITS: FreeLimits = { maxProducts: 50, maxSalesPerMonth: 1000, maxUsers: 2 };

// Valores do formato REST do Firestore ({ integerValue: "5" }, { mapValue: ... }).
type RestValue = Record<string, unknown>;
const plain = (value: RestValue | undefined): unknown => {
  if (!value) return undefined;
  if ("mapValue" in value) {
    const fields = ((value.mapValue as { fields?: Record<string, RestValue> }).fields ?? {});
    return Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, plain(v)]));
  }
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return Number(value.doubleValue);
  return Object.values(value)[0];
};

async function readPrices(productId: string): Promise<Price[]> {
  const response = await fetch(`${FIRESTORE}/products/${productId}/prices?pageSize=50`);
  if (!response.ok) throw new Error(`prices ${response.status}`);
  const body = (await response.json()) as { documents?: { fields: Record<string, RestValue> }[] };
  return (body.documents ?? [])
    .map(({ fields }) => {
      const data = Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, plain(v)]));
      const amount = Number(data.unit_amount_decimal ?? data.unit_amount);
      const recurring = (data.recurring ?? {}) as Record<string, unknown>;
      if (data.active !== true || !Number.isFinite(amount)) return null;
      return {
        amount,
        currency: String(data.currency ?? "brl").toUpperCase(),
        metered: recurring.usage_type === "metered",
      };
    })
    .filter((price): price is Price => price !== null);
}

export async function loadPrices(): Promise<Prices> {
  const entries = await Promise.all(
    (Object.keys(PRODUCT_IDS) as PlanKey[]).map(async (plan) => {
      const prices = await readPrices(PRODUCT_IDS[plan]).catch(() => []);
      const fixed = prices.find((price) => !price.metered);
      const perInvoice = prices.find((price) => price.metered);
      if (!fixed || (plan === "usage_monthly" && !perInvoice)) return [plan, null] as const;
      return [plan, plan === "usage_monthly" ? { fixed, perInvoice } : { fixed }] as const;
    })
  );
  return Object.fromEntries(entries.filter(([, prices]) => prices !== null));
}

export async function loadFreeLimits(): Promise<FreeLimits> {
  try {
    const response = await fetch(`${FIRESTORE}/pdv/app/settings/freePlan`);
    if (!response.ok) return FREE_LIMITS;
    const { fields = {} } = (await response.json()) as { fields?: Record<string, RestValue> };
    const value = (key: keyof FreeLimits) => {
      const n = plain(fields[key]);
      return typeof n === "number" && Number.isInteger(n) && n > 0 ? n : FREE_LIMITS[key];
    };
    return { maxProducts: value("maxProducts"), maxSalesPerMonth: value("maxSalesPerMonth"), maxUsers: value("maxUsers") };
  } catch {
    return FREE_LIMITS;
  }
}

export function money(amount: number, currency: string, lang: "pt" | "en" = "pt"): string {
  return new Intl.NumberFormat(lang === "pt" ? "pt-BR" : "en-US", { style: "currency", currency }).format(
    amount / 100
  );
}

/** Até quantas notas por mês o Por uso não sai mais caro que o Premium. */
export function breakEven(usage: PlanPrices | undefined, premium: number | undefined): number | null {
  if (!usage?.perInvoice || premium === undefined) return null;
  const { fixed, perInvoice } = usage;
  if (perInvoice.amount <= 0 || premium <= fixed.amount) return null;
  return Math.floor((premium - fixed.amount) / perInvoice.amount);
}

/** Preços e limites, carregados uma vez por página. `prices` é null enquanto carrega. */
export function usePdvPlans() {
  const [prices, setPrices] = useState<Prices | null>(null);
  const [limits, setLimits] = useState<FreeLimits>(FREE_LIMITS);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    loadPrices()
      .then((loaded) => {
        if (!alive) return;
        setPrices(loaded);
        setFailed(Object.keys(loaded).length === 0);
      })
      .catch(() => alive && setFailed(true));
    loadFreeLimits().then((loaded) => alive && setLimits(loaded));
    return () => {
      alive = false;
    };
  }, []);
  return { prices, limits, failed };
}
