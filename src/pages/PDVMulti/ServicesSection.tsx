import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaFileInvoiceDollar,
  FaCalendarCheck,
  FaClipboardCheck,
  FaWhatsapp,
  FaReceipt,
  FaCheck,
  FaCamera,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaUserShield,
  FaSignature as FaProof,
  FaRulerCombined,
  FaRedoAlt,
  FaBuilding,
  FaBoxOpen,
  FaTools,
  FaAndroid,
} from "react-icons/fa";
import styles from "./ServicesSection.module.css";

type Lang = "pt" | "en";

type Step = { icon: ReactNode; title: string; desc: string };
type Benefit = { icon: ReactNode; title: string; desc: string };

type Copy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  jobs: string;
  stepsTitle: string;
  steps: Step[];
  benefitsTitle: string;
  benefits: Benefit[];
  mock: {
    header: string;
    status: string;
    job: string;
    address: string;
    checklist: string[];
    photos: string;
    signature: string;
    finish: string;
    chipDeposit: string;
    chipPdf: string;
  };
  ctaTitle: string;
  ctaDesc: string;
  ctaAndroid: string;
  ctaWhatsapp: string;
  note: string;
};

const content: Record<Lang, Copy> = {
  pt: {
    eyebrow: "Novo · Prestador de serviços",
    title: "Do orçamento à nota fiscal, sem caderno e sem planilha",
    subtitle:
      "Você orça, agenda, executa e cobra. O PDV Multi acompanha cada etapa pelo celular, e a sua equipe só vê o que precisa ver.",
    jobs: "Feito para eletricistas, técnicos de ar-condicionado, instaladores, dedetizadores, equipes de manutenção, limpeza e outros prestadores.",
    stepsTitle: "Um caminho só, do primeiro contato ao dinheiro na conta",
    steps: [
      {
        icon: <FaFileInvoiceDollar />,
        title: "Orçamento",
        desc: "Monte em minutos, mande em PDF e receba o sinal na hora. Aprovou? Vira venda em 1 toque.",
      },
      {
        icon: <FaCalendarCheck />,
        title: "Agenda",
        desc: "Todos os serviços da equipe num lugar só: dia, hora, endereço e quem vai atender.",
      },
      {
        icon: <FaClipboardCheck />,
        title: "Ordem de serviço",
        desc: "O técnico abre no celular, vai pelo mapa, liga pro cliente, marca o checklist, fotografa e colhe a assinatura.",
      },
      {
        icon: <FaWhatsapp />,
        title: "Cobrança",
        desc: "O sinal entra no caixa e o restante vai por WhatsApp, com Pix, num toque.",
      },
      {
        icon: <FaReceipt />,
        title: "Nota fiscal",
        desc: "Produto com NFC-e ou NF-e e serviço com NFS-e, na mesma venda.",
      },
    ],
    benefitsTitle: "Pensado para quem trabalha na rua",
    benefits: [
      {
        icon: <FaUserShield />,
        title: "Cada um vê só o que precisa",
        desc: "O papel Técnico abre direto na agenda dele, sem valores, vendas ou clientes. Você continua vendo tudo.",
      },
      {
        icon: <FaProof />,
        title: "Prova do serviço feito",
        desc: "Fotos, relato e assinatura do cliente ficam guardados na ordem de serviço. O PDF vai para o cliente sem mostrar valores.",
      },
      {
        icon: <FaRulerCombined />,
        title: "Metro, m², litro ou quilo",
        desc: "Cabo, tinta, piso, material a granel: venda e estoque com quantidade quebrada, do orçamento à nota.",
      },
      {
        icon: <FaRedoAlt />,
        title: "Serviço que se repete",
        desc: "Manutenção semanal ou mensal? Ao concluir um atendimento, o próximo já entra na agenda.",
      },
      {
        icon: <FaBuilding />,
        title: "Cliente empresa em um toque",
        desc: "Digite o CNPJ e os dados da empresa são preenchidos sozinhos.",
      },
      {
        icon: <FaBoxOpen />,
        title: "Produto e serviço na mesma venda",
        desc: "Vendeu a peça e a mão de obra juntas? O app separa e emite cada nota do jeito certo.",
      },
    ],
    mock: {
      header: "Ordem de serviço",
      status: "Em andamento",
      job: "Troca de quadro de distribuição",
      address: "Av. Paulista, 1000 · São Paulo",
      checklist: ["Desligar a energia e conferir o quadro", "Instalar os disjuntores novos", "Testar e identificar os circuitos"],
      photos: "3 fotos",
      signature: "Assinatura do cliente",
      finish: "Concluir serviço",
      chipDeposit: "Sinal recebido",
      chipPdf: "PDF enviado ao cliente",
    },
    ctaTitle: "Ative o modo prestador em 1 minuto",
    ctaDesc:
      "Em Configurações > Meu negócio > Tipo de negócio, escolha Prestador de serviços. É opcional: quem vende no balcão continua com a tela de sempre. Teste grátis por 14 dias, sem cartão.",
    ctaAndroid: "Instalar no celular",
    ctaWhatsapp: "Falar sobre o meu serviço",
    note: "A NFS-e está em fase de testes (beta); veja os detalhes mais abaixo.",
  },
  en: {
    eyebrow: "New · Service providers",
    title: "From quote to invoice, no notebook and no spreadsheet",
    subtitle:
      "You quote, schedule, do the job and get paid. PDV Multi follows every step from your phone, and your team only sees what they need.",
    jobs: "Built for electricians, HVAC technicians, installers, pest control, maintenance and cleaning crews and other service providers.",
    stepsTitle: "One path, from the first contact to money in your account",
    steps: [
      {
        icon: <FaFileInvoiceDollar />,
        title: "Quote",
        desc: "Build it in minutes, send a PDF and collect the deposit right away. Approved? One tap turns it into a sale.",
      },
      {
        icon: <FaCalendarCheck />,
        title: "Schedule",
        desc: "Every job of the team in one place: day, time, address and who will go.",
      },
      {
        icon: <FaClipboardCheck />,
        title: "Work order",
        desc: "The technician opens it on the phone, follows the map, calls the customer, ticks the checklist, takes photos and gets the signature.",
      },
      {
        icon: <FaWhatsapp />,
        title: "Payment",
        desc: "The deposit goes to the register and the rest is charged on WhatsApp, with Pix, in one tap.",
      },
      {
        icon: <FaReceipt />,
        title: "Invoice",
        desc: "Goods with NFC-e or NF-e and services with NFS-e, in the same sale.",
      },
    ],
    benefitsTitle: "Designed for people who work in the field",
    benefits: [
      {
        icon: <FaUserShield />,
        title: "Everyone sees only what they need",
        desc: "The Technician role opens straight on their own schedule, with no prices, sales or customers. You still see everything.",
      },
      {
        icon: <FaProof />,
        title: "Proof the job was done",
        desc: "Photos, notes and the customer's signature stay on the work order. The PDF goes to the customer without showing prices.",
      },
      {
        icon: <FaRulerCombined />,
        title: "Meter, m², liter or kilo",
        desc: "Cable, paint, flooring, bulk material: sales and stock with fractional quantities, from quote to invoice.",
      },
      {
        icon: <FaRedoAlt />,
        title: "Recurring jobs",
        desc: "Weekly or monthly maintenance? When you finish a visit, the next one is already on the schedule.",
      },
      {
        icon: <FaBuilding />,
        title: "Company customers in one tap",
        desc: "Type the CNPJ and the company data fills in by itself.",
      },
      {
        icon: <FaBoxOpen />,
        title: "Goods and services in one sale",
        desc: "Sold the part and the labor together? The app splits them and issues each invoice the right way.",
      },
    ],
    mock: {
      header: "Work order",
      status: "In progress",
      job: "Distribution board replacement",
      address: "Av. Paulista, 1000 · São Paulo",
      checklist: ["Switch off power and inspect the board", "Install the new breakers", "Test and label the circuits"],
      photos: "3 photos",
      signature: "Customer signature",
      finish: "Finish job",
      chipDeposit: "Deposit received",
      chipPdf: "PDF sent to the customer",
    },
    ctaTitle: "Turn on provider mode in 1 minute",
    ctaDesc:
      "Go to Settings > My business > Business type and choose Service provider. It's optional: stores selling at the counter keep the same screen as always. 14-day free trial, no card.",
    ctaAndroid: "Install on your phone",
    ctaWhatsapp: "Talk about my business",
    note: "NFS-e is in testing (beta); see the details further below.",
  },
};

/** Recursos do modo prestador, para os dados estruturados (SEO). */
export const servicesFeatureList = (lang: Lang): string[] =>
  content[lang].steps.concat(content[lang].benefits).map((f) => `${f.title}: ${f.desc}`);

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

function PhoneMock({ copy }: { copy: Copy["mock"] }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className={styles.mockWrap} aria-hidden="true">
      <div className={styles.phone}>
        <div className={styles.phoneNotch} />
        <div className={styles.phoneScreen}>
          <div className={styles.appBar}>
            <span>{copy.header}</span>
            <span className={styles.status}>{copy.status}</span>
          </div>
          <div className={styles.jobCard}>
            <span className={styles.jobIcon}>
              <FaTools />
            </span>
            <div>
              <strong>{copy.job}</strong>
              <span className={styles.jobMeta}>
                <FaMapMarkerAlt /> {copy.address}
              </span>
            </div>
          </div>
          <div className={styles.quickRow}>
            <span className={styles.quickBtn}>
              <FaMapMarkerAlt />
            </span>
            <span className={styles.quickBtn}>
              <FaPhoneAlt />
            </span>
          </div>
          <ul className={styles.checklist}>
            {copy.checklist.map((item, i) => (
              <motion.li
                key={item}
                initial={reduceMotion ? false : { opacity: 0.35 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: reduceMotion ? 0 : 0.5 + i * 0.45 }}
              >
                <motion.span
                  className={styles.check}
                  initial={reduceMotion ? false : { scale: 0.4, background: "rgba(148,163,184,0.15)" }}
                  whileInView={{ scale: 1, background: "#34d399" }}
                  viewport={{ once: true }}
                  transition={{ delay: reduceMotion ? 0 : 0.5 + i * 0.45, type: "spring", stiffness: 380, damping: 18 }}
                >
                  <FaCheck />
                </motion.span>
                {item}
              </motion.li>
            ))}
          </ul>
          <div className={styles.proofRow}>
            <span className={styles.proofTile}>
              <FaCamera /> {copy.photos}
            </span>
            <span className={styles.signTile}>
              <span className={styles.signLine} />
              {copy.signature}
            </span>
          </div>
          <span className={styles.finishBtn}>
            <FaCheck /> {copy.finish}
          </span>
        </div>
      </div>
      <motion.span
        className={`${styles.chip} ${styles.chipTop}`}
        initial={reduceMotion ? false : { opacity: 0, x: -14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: reduceMotion ? 0 : 0.9, duration: 0.45 }}
      >
        <FaCheck /> {copy.chipDeposit}
      </motion.span>
      <motion.span
        className={`${styles.chip} ${styles.chipBottom}`}
        initial={reduceMotion ? false : { opacity: 0, x: 14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: reduceMotion ? 0 : 1.6, duration: 0.45 }}
      >
        <FaFileInvoiceDollar /> {copy.chipPdf}
      </motion.span>
    </div>
  );
}

export default function ServicesSection({
  lang,
  androidLink,
  whatsappHref,
}: {
  lang: Lang;
  androidLink: string;
  whatsappHref: string;
}) {
  const c = content[lang];
  return (
    <section id="services" className={styles.wrap} aria-labelledby="services-title">
      <motion.header className={styles.head} {...fadeUp}>
        <span className={styles.eyebrow}>
          <FaTools /> {c.eyebrow}
        </span>
        <h2 id="services-title" className={styles.title}>
          {c.title}
        </h2>
        <p className={styles.subtitle}>{c.subtitle}</p>
        <p className={styles.jobs}>{c.jobs}</p>
      </motion.header>

      <div className={styles.showcase}>
        <motion.div className={styles.journey} {...fadeUp}>
          <h3 className={styles.blockTitle}>{c.stepsTitle}</h3>
          <ol className={styles.steps}>
            {c.steps.map((s, i) => (
              <li key={s.title} className={styles.step}>
                <span className={styles.stepNum}>{i + 1}</span>
                <span className={styles.stepIcon}>{s.icon}</span>
                <div>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </motion.div>
        <PhoneMock copy={c.mock} />
      </div>

      <motion.div {...fadeUp}>
        <h3 className={`${styles.blockTitle} ${styles.center}`}>{c.benefitsTitle}</h3>
        <div className={styles.benefits}>
          {c.benefits.map((b) => (
            <article key={b.title} className={styles.benefit}>
              <span className={styles.benefitIcon}>{b.icon}</span>
              <h4>{b.title}</h4>
              <p>{b.desc}</p>
            </article>
          ))}
        </div>
      </motion.div>

      <motion.div className={styles.cta} {...fadeUp}>
        <div>
          <h3>{c.ctaTitle}</h3>
          <p>{c.ctaDesc}</p>
        </div>
        <div className={styles.ctaButtons}>
          <a href={androidLink} target="_blank" rel="noopener noreferrer" className={styles.ctaPrimary}>
            <FaAndroid /> {c.ctaAndroid}
          </a>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.ctaGhost}>
            <FaWhatsapp /> {c.ctaWhatsapp}
          </a>
        </div>
      </motion.div>
      <p className={styles.note}>{c.note}</p>
    </section>
  );
}
