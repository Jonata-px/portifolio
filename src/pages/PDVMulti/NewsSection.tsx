import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  FaBarcode,
  FaChartLine,
  FaCheck,
  FaGoogle,
  FaHandHoldingUsd,
  FaImages,
  FaQrcode,
  FaStar,
  FaTags,
  FaTshirt,
  FaExchangeAlt,
} from "react-icons/fa";
import clothesPage from "../../assets/images/pdv-news/roupa.webp";
import foodPage from "../../assets/images/pdv-news/lanche.webp";
import servicePage from "../../assets/images/pdv-news/servico.webp";
import styles from "./NewsSection.module.css";

type Lang = "pt" | "en";

type Copy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  points: string[];
  path: string;
  pages: { image: string; label: string; alt: string }[];
  moreTitle: string;
  more: { icon: ReactNode; title: string; desc: string }[];
  note: string;
};

const content: Record<Lang, Copy> = {
  pt: {
    eyebrow: "Novidades da versão 1.3.5",
    title: "Sua loja agora tem página na internet",
    subtitle:
      "Os itens que você já cadastrou no PDV Multi viram uma página com fotos, preços e WhatsApp, com o jeito do seu negócio.",
    points: [
      "Escolha a capa, a cor, as fotos e o texto sobre a loja",
      "Receba pedidos pela página, só pelo WhatsApp ou use como vitrine",
      "Imprima o cartaz com QR Code e divulgue o link",
      "Se quiser, libere a página para aparecer nas pesquisas do Google",
    ],
    path: "No app: Configurações > Meu negócio > Minha página",
    pages: [
      { image: clothesPage, label: "Loja de roupa", alt: "Página de uma loja de roupa, com filtro de tamanho e cor" },
      { image: foodPage, label: "Lanchonete", alt: "Página de uma lanchonete, com cardápio e botão de adicionar" },
      { image: servicePage, label: "Prestador de serviços", alt: "Página de um eletricista, com serviços e preços" },
    ],
    moreTitle: "E tem mais nesta versão",
    more: [
      {
        icon: <FaTshirt />,
        title: "Loja de roupa e calçado",
        desc: "Cadastre o modelo uma vez e controle o estoque de cada tamanho e cor.",
      },
      {
        icon: <FaExchangeAlt />,
        title: "Troca de peça e vale-troca",
        desc: "A peça volta ao estoque e o cliente leva outra ou fica com um vale com código.",
      },
      {
        icon: <FaImages />,
        title: "Venda em botões com foto",
        desc: "Toque na foto do item para colocar na venda. Ótimo para o que não tem código de barras.",
      },
      {
        icon: <FaQrcode />,
        title: "Pix com confirmação automática",
        desc: "Conecte sua conta do Mercado Pago e veja o pagamento confirmado na venda, sem maquininha.",
      },
      {
        icon: <FaHandHoldingUsd />,
        title: "Prazo do fiado e quem me deve",
        desc: "Defina o dia de pagamento do cliente, veja quem está atrasado e cobre pelo WhatsApp.",
      },
      {
        icon: <FaChartLine />,
        title: "Despesas e resumo do período",
        desc: "Lance as contas da loja e veja vendas, lucro, despesas e quanto sobrou.",
      },
      {
        icon: <FaBarcode />,
        title: "Contagem de estoque e etiquetas",
        desc: "Confira o estoque bipando os itens, imprima etiquetas de preço e monte a lista de compras.",
      },
      {
        icon: <FaTags />,
        title: "Ofertas e reajuste de preços",
        desc: "Crie ofertas com prazo para acabar e reajuste vários preços de uma vez.",
      },
      {
        icon: <FaGoogle />,
        title: "Entrar com o Google",
        desc: "No Android, crie a conta e entre no app sem decorar mais uma senha.",
      },
    ],
    note: "Já usa o PDV Multi? Atualize o app para a versão 1.3.5. Imagens com lojas de exemplo.",
  },
  en: {
    eyebrow: "What's new in version 1.3.5",
    title: "Your store now has its own web page",
    subtitle:
      "The items you already have in PDV Multi become a page with photos, prices and WhatsApp, styled for your type of business.",
    points: [
      "Choose the cover, color, photos and the text about your store",
      "Take orders on the page, only on WhatsApp, or use it as a showcase",
      "Print the QR Code poster and share the link",
      "If you want, let the page show up in Google searches",
    ],
    path: "In the app: Settings > My business > My page",
    pages: [
      { image: clothesPage, label: "Clothing store", alt: "Clothing store page with size and color filters" },
      { image: foodPage, label: "Snack bar", alt: "Snack bar page with a menu and an add button" },
      { image: servicePage, label: "Service provider", alt: "Electrician page with services and prices" },
    ],
    moreTitle: "And there's more in this version",
    more: [
      {
        icon: <FaTshirt />,
        title: "Clothing and shoe stores",
        desc: "Add the model once and track stock for each size and color.",
      },
      {
        icon: <FaExchangeAlt />,
        title: "Exchanges and store credit",
        desc: "The item goes back to stock and the customer takes another one or keeps a credit code.",
      },
      {
        icon: <FaImages />,
        title: "Sell with photo buttons",
        desc: "Tap an item's photo to add it to the sale. Great for items without a barcode.",
      },
      {
        icon: <FaQrcode />,
        title: "Automatic Pix confirmation",
        desc: "Connect your Mercado Pago account and see the payment confirmed in the sale, no card machine needed.",
      },
      {
        icon: <FaHandHoldingUsd />,
        title: "Credit due dates and who owes you",
        desc: "Set each customer's payment day, see who is late and send a reminder on WhatsApp.",
      },
      {
        icon: <FaChartLine />,
        title: "Expenses and period summary",
        desc: "Log the store's bills and see sales, profit, expenses and what was left.",
      },
      {
        icon: <FaBarcode />,
        title: "Stock count and labels",
        desc: "Check stock by scanning items, print price labels and build your shopping list.",
      },
      {
        icon: <FaTags />,
        title: "Deals and price updates",
        desc: "Create deals with an end date and update many prices at once.",
      },
      {
        icon: <FaGoogle />,
        title: "Sign in with Google",
        desc: "On Android, create your account and sign in without another password to remember.",
      },
    ],
    note: "Already use PDV Multi? Update the app to version 1.3.5. Images show sample stores.",
  },
};

/** Textos da seção para os dados estruturados (featureList). */
export const newsFeatureList = (lang: Lang): string[] => [
  `${content[lang].title}: ${content[lang].subtitle}`,
  ...content[lang].more.map((f) => `${f.title}: ${f.desc}`),
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

export default function NewsSection({ lang }: { lang: Lang }) {
  const t = content[lang];

  return (
    <section id="news" className={styles.wrap}>
      <div className={styles.showcase}>
        <motion.div className={styles.copy} {...fadeUp}>
          <span className={styles.eyebrow}>
            <FaStar /> {t.eyebrow}
          </span>
          <h2 className={styles.title}>{t.title}</h2>
          <p className={styles.subtitle}>{t.subtitle}</p>
          <ul className={styles.points}>
            {t.points.map((p) => (
              <li key={p}>
                <FaCheck /> {p}
              </li>
            ))}
          </ul>
          <p className={styles.path}>{t.path}</p>
        </motion.div>

        <motion.div className={styles.phones} {...fadeUp}>
          {t.pages.map((p) => (
            <figure key={p.label} className={styles.phone}>
              <img src={p.image} alt={p.alt} width={540} height={950} loading="lazy" />
              <figcaption>{p.label}</figcaption>
            </figure>
          ))}
        </motion.div>
      </div>

      <h3 className={styles.moreTitle}>{t.moreTitle}</h3>
      <div className={styles.grid}>
        {t.more.map((f) => (
          <motion.div key={f.title} className={styles.item} {...fadeUp}>
            <span className={styles.icon}>{f.icon}</span>
            <div>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <p className={styles.note}>{t.note}</p>
    </section>
  );
}
