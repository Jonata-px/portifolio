import { useEffect, useRef, useState } from "react";
import { FaFileInvoiceDollar, FaShoppingCart } from "react-icons/fa";
import styles from "./LiveStats.module.css";

// Totais públicos do PDV Multi (vendas concluídas e notas emitidas), mantidos
// como contadores agregados no backend (pdvPublicStats). A resposta é cacheada
// por 60 s, então consultar a cada minuto custa uma leitura por região.
const STATS_URL = "https://us-central1-giftify-36871.cloudfunctions.net/pdvPublicStats";
const REFRESH_MS = 60_000;

type Stats = { salesCompleted: number; invoicesIssued: number };

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Número que "rola" até o valor novo. O primeiro valor sobe desde 0 (entrada
// na tela); as atualizações seguintes animam só a diferença.
function useCountUp(target: number, active: boolean, durationMs: number): number {
  const [value, setValue] = useState(0);
  const from = useRef(0);

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion()) {
      from.current = target;
      setValue(target);
      return;
    }
    const start = performance.now();
    const origin = from.current;
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(origin + (target - origin) * eased);
      from.current = current;
      setValue(current);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, active, durationMs]);

  return value;
}

function Counter({
  icon,
  value,
  label,
  active,
  pulse,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
  active: boolean;
  pulse: number;
}) {
  const shown = useCountUp(value, active, pulse === 0 ? 2200 : 1200);
  return (
    <div className={styles.item}>
      <span className={styles.icon}>{icon}</span>
      <span className={styles.value} key={pulse > 0 ? pulse : undefined} data-pulse={pulse > 0}>
        {shown.toLocaleString("pt-BR")}
      </span>
      <span className={styles.label}>{label}</span>
    </div>
  );
}

export default function LiveStats({ lang }: { lang: "pt" | "en" }) {
  const [stats, setStats] = useState<Stats | null>(null);
  const [visible, setVisible] = useState(false);
  const [pulse, setPulse] = useState(0);
  const box = useRef<HTMLElement | null>(null);

  // Só começa a animar quando a faixa entra na tela.
  useEffect(() => {
    const element = box.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [stats !== null]);

  // Busca agora e a cada minuto (pausa com a aba em segundo plano).
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      if (document.hidden) return;
      try {
        const response = await fetch(STATS_URL);
        if (!response.ok) return;
        const body = (await response.json()) as Partial<Stats>;
        const next = {
          salesCompleted: Number(body.salesCompleted) || 0,
          invoicesIssued: Number(body.invoicesIssued) || 0,
        };
        if (cancelled || (next.salesCompleted === 0 && next.invoicesIssued === 0)) return;
        setStats((previous) => {
          if (previous && (previous.salesCompleted !== next.salesCompleted || previous.invoicesIssued !== next.invoicesIssued)) {
            setPulse((n) => n + 1);
          }
          return next;
        });
      } catch {
        // Sem rede ou API fora: a faixa simplesmente não aparece / mantém o último valor.
      }
    };
    load();
    const timer = setInterval(load, REFRESH_MS);
    const onVisible = () => !document.hidden && load();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelled = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  // Sem dado (falha, ou nada ainda): não mostra número falso nem faixa vazia.
  if (!stats) return null;

  const pt = lang === "pt";
  return (
    <section className={styles.band} ref={box} aria-label={pt ? "Números do PDV Multi" : "PDV Multi numbers"}>
      <div className={styles.live}>
        <span className={styles.dot} aria-hidden="true" />
        {pt ? "Ao vivo, direto do sistema" : "Live, straight from the system"}
      </div>
      <div className={styles.row}>
        <Counter
          icon={<FaShoppingCart />}
          value={stats.salesCompleted}
          label={pt ? "vendas concluídas" : "completed sales"}
          active={visible}
          pulse={pulse}
        />
        <Counter
          icon={<FaFileInvoiceDollar />}
          value={stats.invoicesIssued}
          label={pt ? "notas fiscais emitidas" : "invoices issued"}
          active={visible}
          pulse={pulse}
        />
      </div>
    </section>
  );
}
