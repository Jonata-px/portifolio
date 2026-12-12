import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  FaUsersCog,
  FaFileSignature,
  FaBoxes,
  FaPercentage,
  FaBarcode,
  FaWeightHanging,
  FaHeadset,
  FaKeyboard,
  FaCloudDownloadAlt,
  FaCalculator,
  FaPlayCircle,
  FaSearch,
  FaUndoAlt,
  FaWhatsapp,
  FaBalanceScale,
} from "react-icons/fa";
import styles from "./FeatureGrid.module.css";

type Feature = {
  icon: ReactNode;
  title: string;
  desc: string;
};

const content: Record<"pt" | "en", Feature[]> = {
  pt: [
    {
      icon: <FaUsersCog />,
      title: "Equipe com permissões por vendedor",
      desc: "Crie contas para cada operador, defina o que cada um pode ver ou alterar e acompanhe quem fez cada venda.",
    },
    {
      icon: <FaFileSignature />,
      title: "Orçamentos que viram venda em 1 toque",
      desc: "Monte um orçamento pro cliente, envie e converta em venda depois sem redigitar nada.",
    },
    {
      icon: <FaBoxes />,
      title: "Compras e movimentação de estoque",
      desc: "Registre entradas de fornecedores e acompanhe todo o histórico de movimentação do seu estoque.",
    },
    {
      icon: <FaPercentage />,
      title: "Relatório de comissão por vendedor",
      desc: "Saiba exatamente quanto cada vendedor vendeu e quanto tem a receber de comissão, sem planilha.",
    },
    {
      icon: <FaBarcode />,
      title: "Consulta rápida de preço",
      desc: "Cliente perguntou o preço de um produto? Escaneia o código e mostra na hora, sem abrir uma venda.",
    },
    {
      icon: <FaWeightHanging />,
      title: "Integração com balança",
      desc: "Venda produtos por peso direto da balança conectada, sem digitar valor manualmente.",
    },
    {
      icon: <FaHeadset />,
      title: "Suporte dentro do próprio app",
      desc: "Abra um chamado, converse com o suporte e acompanhe a resposta sem sair do sistema.",
    },
    {
      icon: <FaKeyboard />,
      title: "Atalhos de teclado no balcão",
      desc: "Feito para quem vende o dia inteiro: navegue e finalize vendas rápido, sem depender do mouse.",
    },
    {
      icon: <FaCloudDownloadAlt />,
      title: "Atualizações automáticas",
      desc: "O sistema se atualiza sozinho com as novidades mais recentes, sem complicação nenhuma pra sua equipe.",
    },
    {
      icon: <FaCalculator />,
      title: "Acesso para o contador",
      desc: "Tela de Contabilidade com notas, formas de pagamento, itens com NCM/CFOP, compras e estoque, com exportação em CSV. Se o dono permitir, o contador também ajusta os dados fiscais dos produtos e da empresa.",
    },
    {
      icon: <FaSearch />,
      title: "Cadastro rápido de produto e empresa",
      desc: "Busca o produto pelo código de barras (GTIN) e a empresa pelo CNPJ — inclusive o novo CNPJ alfanumérico — e já preenche os dados por você.",
    },
    {
      icon: <FaPlayCircle />,
      title: "Vídeos de ajuda dentro do app",
      desc: "Tutoriais curtos em vídeo, com busca e categorias, na própria tela de Ajuda e Suporte: do primeiro caixa à nota fiscal.",
    },
    {
      icon: <FaUndoAlt />,
      title: "NF-e de devolução",
      desc: "Cliente devolveu a mercadoria? Emita a NF-e de devolução referenciando a NFC-e da venda, direto pelo app.",
    },
    {
      icon: <FaWhatsapp />,
      title: "Cobrança do fiado pelo WhatsApp",
      desc: "Mande ao cliente o saldo do fiado com o código Pix para pagar, em um toque, sem digitar nada.",
    },
    {
      icon: <FaBalanceScale />,
      title: "Pronto para a reforma tributária",
      desc: "Os novos campos de IBS e CBS já estão no sistema, com avisos para quem é do Simples Nacional.",
    },
  ],
  en: [
    {
      icon: <FaUsersCog />,
      title: "Team with per-operator permissions",
      desc: "Create an account for each cashier, control what they can see or change, and track who made every sale.",
    },
    {
      icon: <FaFileSignature />,
      title: "Quotes that turn into sales in one tap",
      desc: "Build a quote for a customer, send it, and convert it into a sale later without retyping anything.",
    },
    {
      icon: <FaBoxes />,
      title: "Purchases and stock movement",
      desc: "Log supplier deliveries and keep a full history of every stock movement in your business.",
    },
    {
      icon: <FaPercentage />,
      title: "Per-salesperson commission report",
      desc: "Know exactly how much each salesperson sold and how much commission they're owed, no spreadsheets.",
    },
    {
      icon: <FaBarcode />,
      title: "Instant price check",
      desc: "A customer asks for a price? Scan the barcode and show it instantly, without opening a full sale.",
    },
    {
      icon: <FaWeightHanging />,
      title: "Scale integration",
      desc: "Sell items by weight straight from a connected scale, no manual value entry required.",
    },
    {
      icon: <FaHeadset />,
      title: "In-app support",
      desc: "Open a ticket, chat with support, and follow the reply without ever leaving the system.",
    },
    {
      icon: <FaKeyboard />,
      title: "Keyboard shortcuts at the counter",
      desc: "Built for people who sell all day long: navigate and close sales fast, without touching the mouse.",
    },
    {
      icon: <FaCloudDownloadAlt />,
      title: "Automatic updates",
      desc: "The system updates itself with the latest improvements — zero hassle for your team.",
    },
    {
      icon: <FaCalculator />,
      title: "Accountant access",
      desc: "An Accounting screen with invoices, payment methods, items with NCM/CFOP, purchases and stock, with CSV export. If the owner allows it, the accountant can also fix the fiscal data of products and the company.",
    },
    {
      icon: <FaSearch />,
      title: "Fast product and company setup",
      desc: "Look up a product by barcode (GTIN) and a company by CNPJ — including the new alphanumeric CNPJ — with the data filled in for you.",
    },
    {
      icon: <FaPlayCircle />,
      title: "Help videos inside the app",
      desc: "Short tutorial videos with search and categories right in the Help & Support screen: from your first register to the invoice.",
    },
    {
      icon: <FaUndoAlt />,
      title: "Return invoices (NF-e)",
      desc: "A customer returned an item? Issue the return NF-e referencing the sale's NFC-e, straight from the app.",
    },
    {
      icon: <FaWhatsapp />,
      title: "Collect credit tabs on WhatsApp",
      desc: "Send the customer their tab balance with a Pix code to pay, in one tap, without typing anything.",
    },
    {
      icon: <FaBalanceScale />,
      title: "Ready for Brazil's tax reform",
      desc: "The new IBS and CBS fields are already in the system, with guidance for Simples Nacional businesses.",
    },
  ],
};

export default function FeatureGrid({ lang }: { lang: "pt" | "en" }) {
  const features = content[lang];

  return (
    <div className={styles.grid}>
      {features.map((f, i) => (
        <motion.div
          key={f.title}
          className={styles.card}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
          whileHover={{ y: -4 }}
        >
          <span className={styles.icon}>{f.icon}</span>
          <h3 className={styles.title}>{f.title}</h3>
          <p className={styles.desc}>{f.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
