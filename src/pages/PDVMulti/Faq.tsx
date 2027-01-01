import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";
import styles from "./Faq.module.css";

export const faqContent: Record<"pt" | "en", { q: string; a: string }[]> = {
  pt: [
    {
      q: "Preciso de internet o tempo todo pra usar o PDV Multi?",
      a: "Não. O sistema grava tudo localmente primeiro, então mesmo com a internet caindo você continua vendendo e imprimindo comprovantes normalmente. Assim que a conexão volta, tudo sincroniza sozinho com o restante da equipe.",
    },
    {
      q: "Dá pra usar em mais de um computador/caixa ao mesmo tempo? E no celular junto com o Windows?",
      a: "Sim, esse é o ponto forte do PDV Multi (e de onde vem o nome): você pode ter o caixa fixo rodando no Windows do balcão e um vendedor com o app no Android da rua, tudo na mesma empresa. Vendas, aberturas de caixa e cadastros feitos em um aparecem em tempo real no outro.",
    },
    {
      q: "Preciso de certificado digital pra emitir NFC-e/NF-e?",
      a: "Sim, é exigência da Receita/Sefaz, não do sistema. O PDV Multi só facilita: a configuração do seu certificado A1 é feita direto na tela de ajustes fiscais, sem precisar de suporte técnico externo. O mesmo certificado serve para a NFS-e; e o MEI sem certificado pode emitir a NFS-e pelo Emissor Nacional com o login gov.br, com os dados já organizados pelo PDV.",
    },
    {
      q: "Presto serviço. O PDV Multi emite NFS-e (nota fiscal de serviço)?",
      a: "Sim, em fase de testes (beta). A NFS-e é emitida pelo Sistema Nacional NFS-e, o padrão nacional das prefeituras, direto da venda — com PDF oficial, XML e cancelamento pelo app. Funciona para MEI, Simples Nacional e demais regimes, inclusive serviços prestados em outra cidade, obras e eventos. Se a emissão falhar, o app mostra o motivo e você pode emitir pelo Emissor Nacional (gov.br/nfse).",
    },
    {
      q: "O PDV Multi serve para prestador de serviços, com orçamento e ordem de serviço?",
      a: "Sim. No modo Prestador de serviços você monta o orçamento em PDF (com sinal que entra no caixa), agenda o atendimento da equipe e acompanha a ordem de serviço com checklist, fotos, relato e assinatura do cliente. Depois cobra o restante pelo WhatsApp e emite a nota. Ative em Configurações > Meu negócio > Tipo de negócio.",
    },
    {
      q: "Meu técnico consegue ver os valores e os clientes?",
      a: "Não. O papel Técnico é para quem só executa o serviço: ele abre direto na agenda dele e vê apenas as ordens de serviço em que está escalado, sem valores, orçamentos, vendas, clientes ou itens. Quem atende no balcão ou faz orçamentos entra como Vendedor.",
    },
    {
      q: "O PDV Multi serve para restaurante, pizzaria e delivery?",
      a: "Sim. Ao ligar o modo restaurante, o app ganha mapa de mesas e comandas, perfis de garçom e cozinha, tela de cozinha com cronômetro, cardápio com complementos e pizza meio a meio, painel de delivery, app do entregador e cardápio online para o cliente pedir direto. É opcional: quem usa só como caixa de loja não vê nada disso.",
    },
    {
      q: "O PDV Multi cria um site para a minha loja?",
      a: "Ele cria uma página da loja com os itens que você já cadastrou, fotos, preços, horário e WhatsApp. Você escolhe o que aparece e se o cliente pede pela página, pelo WhatsApp ou só olha a vitrine. Se ligar a opção Aparecer no Google, a página pode entrar nas pesquisas; isso leva dias ou semanas e quem decide é o Google. Fica em Configurações > Meu negócio > Minha página.",
    },
    {
      q: "Serve para loja de roupa e calçado?",
      a: "Sim. Você cadastra o modelo uma vez, com os tamanhos e as cores, e o estoque de cada um é controlado separado. Na troca, a peça volta ao estoque e o valor vira um vale-troca para o cliente usar na hora ou depois.",
    },
    {
      q: "Meu contador consegue acessar o sistema?",
      a: "Sim. O dono convida o contador pela tela de Equipe. Ele vê a tela de Contabilidade com notas, formas de pagamento, itens com NCM/CFOP, compras e estoque, e exporta tudo em CSV. Se o dono deixar ligado, ele também ajusta os dados fiscais dos produtos e da empresa; vendas, caixa e preços ele não altera.",
    },
    {
      q: "Quanto custa o PDV Multi?",
      a: "São 14 dias grátis com tudo liberado. Depois, há o Básico (vendas sem nota fiscal), o Por uso (mensalidade menor e um valor por nota emitida) e o Premium (notas ilimitadas, mensal ou anual). Os preços atualizados estão na seção Planos desta página.",
    },
    {
      q: "Qual plano compensa para mim: Por uso ou Premium?",
      a: "Depende de quantas notas você emite por mês. Quem emite poucas notas paga menos no Por uso; a partir de certo volume, o Premium sai mais barato. A seção Planos mostra até quantas notas o Por uso compensa, com os preços de hoje.",
    },
    {
      q: "E se eu não assinar depois dos 14 dias?",
      a: "No celular Android, o PDV Multi continua grátis, com anúncios e limites de produtos, vendas por mês e pessoas na equipe; assistir a um anúncio libera vendas e produtos extras. No Windows, é preciso uma assinatura para continuar usando. Nada é apagado.",
    },
    {
      q: "Assinei pelo site. Funciona no celular e no computador?",
      a: "Sim. A assinatura é da empresa, então vale no Windows e no Android, para toda a equipe. Basta entrar no app com o mesmo e-mail. Para trocar de cartão ou cancelar, use a opção Gerenciar assinatura na tela de planos do app.",
    },
    {
      q: "Posso cancelar quando quiser?",
      a: "Sim, sem multa. A assinatura continua valendo até o fim do período já pago. Quem assinou pelo Google Play cancela pela Play Store.",
    },
    {
      q: "O teste grátis pede cartão de crédito?",
      a: "Não. Você instala e usa o PDV Multi por 14 dias com tudo liberado antes de decidir por um plano pago.",
    },
    {
      q: "Funciona em qualquer computador Windows?",
      a: "Funciona em Windows 10 ou 11 (64 bits), com um processador Intel Core i3 / AMD Ryzen 3 ou superior e 4 GB de RAM (recomendado 8 GB) — configuração comum na maioria dos PCs de balcão.",
    },
    {
      q: "Meus dados de vendas e clientes ficam seguros?",
      a: "Sim. As informações da sua empresa são criptografadas em trânsito e em repouso na infraestrutura do Google Cloud, e só ficam visíveis para os membros autorizados da sua própria equipe.",
    },
  ],
  en: [
    {
      q: "Do I need internet all the time to use PDV Multi?",
      a: "No. The system writes everything locally first, so even if the internet drops you keep selling and printing receipts normally. Once the connection is back, everything syncs automatically with the rest of the team.",
    },
    {
      q: "Can I use it on more than one computer/register at the same time? What about a phone alongside Windows?",
      a: "Yes — that's the core strength of PDV Multi (and where the name comes from): a fixed register can run on the counter's Windows PC while a salesperson uses the Android app out on the street, both on the same company account. Sales, register openings, and product changes made on one show up in real time on the other.",
    },
    {
      q: "Do I need a digital certificate to issue NFC-e/NF-e?",
      a: "Yes, that's a tax authority requirement, not a system one. PDV Multi just makes it easy: configuring your A1 certificate is done right in the fiscal settings screen, no external technical support needed.",
    },
    {
      q: "I provide services. Does PDV Multi issue NFS-e (service invoices)?",
      a: "Yes, in testing (beta). The NFS-e is issued through the National NFS-e System, the nationwide standard used by municipalities, straight from the sale — with the official PDF, XML and cancellation in the app. It works for MEI, Simples Nacional and other tax regimes, including services performed in another city, construction work and events. If issuing fails, the app shows the reason and you can issue it on the National Issuer (gov.br/nfse).",
    },
    {
      q: "Is PDV Multi suitable for service providers, with quotes and work orders?",
      a: "Yes. In Service provider mode you build the quote as a PDF (with a deposit that goes to the register), schedule the team's jobs and follow the work order with checklist, photos, notes and the customer's signature. Then you charge the rest on WhatsApp and issue the invoice. Turn it on in Settings > My business > Business type.",
    },
    {
      q: "Can my technician see prices and customers?",
      a: "No. The Technician role is for people who only do the job: it opens straight on their own schedule and shows only the work orders they are assigned to, with no prices, quotes, sales, customers or items. Whoever works the counter or makes quotes joins as Salesperson.",
    },
    {
      q: "Is PDV Multi suitable for restaurants, pizzerias and delivery?",
      a: "Yes. With restaurant mode on, the app adds a table map and tabs, waiter and kitchen profiles, a kitchen screen with timers, a menu with modifiers and half-and-half pizza, a delivery board, a courier app and an online menu so customers can order directly. It's optional: stores that only use it as a register don't see any of it.",
    },
    {
      q: "Does PDV Multi create a website for my store?",
      a: "It creates a page for your store with the items you already have, photos, prices, opening hours and WhatsApp. You choose what shows up and whether customers order on the page, on WhatsApp or just browse. If you turn on the option to appear on Google, the page may show up in searches; it takes days or weeks and Google decides. Find it in Settings > My business > My page.",
    },
    {
      q: "Does it work for clothing and shoe stores?",
      a: "Yes. You add the model once, with its sizes and colors, and stock is tracked for each one. On an exchange, the item goes back to stock and its value becomes store credit the customer can use right away or later.",
    },
    {
      q: "Can my accountant access the system?",
      a: "Yes. The owner invites the accountant from the Team screen. They see the Accounting screen with invoices, payment methods, items with NCM/CFOP, purchases and stock, and can export everything to CSV. If the owner leaves it on, they can also fix the fiscal data of products and the company; they can't change sales, the register or prices.",
    },
    {
      q: "How much does PDV Multi cost?",
      a: "You get 14 free days with everything unlocked. After that there's Basic (sales without fiscal invoices), Pay per use (a lower monthly fee plus a small amount per invoice) and Premium (unlimited invoices, monthly or yearly). Current prices are in the Plans section of this page.",
    },
    {
      q: "Which plan is right for me: Pay per use or Premium?",
      a: "It depends on how many invoices you issue a month. If you issue few, Pay per use costs less; above a certain volume, Premium is cheaper. The Plans section shows up to how many invoices Pay per use is worth it, at today's prices.",
    },
    {
      q: "What if I don't subscribe after the 14 days?",
      a: "On Android phones PDV Multi stays free, with ads and limits on products, monthly sales and team members; watching an ad unlocks extra sales and products. On Windows a subscription is needed to keep using it. Nothing is deleted.",
    },
    {
      q: "I subscribed on the website. Does it work on my phone and computer?",
      a: "Yes. The subscription belongs to the company, so it works on Windows and Android for the whole team. Just sign in to the app with the same email. To change your card or cancel, use Manage subscription on the app's plans screen.",
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes, with no penalty. The subscription stays active until the end of the period you already paid for. If you subscribed through Google Play, cancel in the Play Store.",
    },
    {
      q: "Does the free trial require a credit card?",
      a: "No. You install and use PDV Multi for 14 days with everything unlocked before deciding on a paid plan.",
    },
    {
      q: "Does it run on any Windows computer?",
      a: "It runs on Windows 10 or 11 (64-bit), with an Intel Core i3 / AMD Ryzen 3 processor or better and 4 GB of RAM (8 GB recommended) — a common setup for most counter PCs.",
    },
    {
      q: "Is my sales and customer data safe?",
      a: "Yes. Your business data is encrypted in transit and at rest on Google Cloud infrastructure, and is only visible to authorized members of your own team.",
    },
  ],
};

export default function Faq({ lang }: { lang: "pt" | "en" }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = faqContent[lang];

  return (
    <div className={styles.list}>
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={item.q} className={styles.item}>
            <button
              type="button"
              className={styles.question}
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span>{item.q}</span>
              <motion.span
                className={styles.chevron}
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25 }}
              >
                <FaChevronDown />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  className={styles.answerWrap}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className={styles.answer}>{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
