import "./privacity.css";

export default function RodouPrivacity() {
  return (
    <section className="privacity">
      <div className="container">
        <h1>POLÍTICA DE PRIVACIDADE — Rodou</h1>

        <p>
          <strong>Última atualização:</strong> 10 de dezembro de 2026
        </p>

        <p>
          O Rodou ("app") é desenvolvido pela JF Coder. Esta política explica
          quais dados o app usa e como.
        </p>

        <p>Ao usar o aplicativo, você concorda com esta política.</p>

        <h2>1. Dados que você registra</h2>
        <p>
          Veículos, abastecimentos, lembretes, ganhos e preferências que você
          informa no app ficam <strong>armazenados apenas no seu aparelho</strong>.
          O app não tem cadastro nem login e não envia esses dados para
          servidores do desenvolvedor. Os únicos dados que saem do aparelho
          para análise de uso e de falhas estão descritos na seção 5.
        </p>
        <p>
          Você pode apagar esses dados a qualquer momento excluindo os registros
          no app ou desinstalando-o.
        </p>

        <h2>2. Backup e exportação</h2>
        <p>
          Quando você escolhe <strong>Exportar backup</strong> ou{" "}
          <strong>Exportar relatório (PDF/Excel)</strong>, o app gera um arquivo
          e abre a tela de compartilhamento do Android. O destino (Google Drive,
          WhatsApp, e-mail etc.) é escolhido por você e segue a política de
          privacidade desse serviço. O desenvolvedor não tem acesso ao conteúdo
          desses arquivos.
        </p>

        <h2>3. Anúncios (Google AdMob)</h2>
        <p>
          O app exibe anúncios do Google AdMob. Para isso, o Google pode coletar
          e usar informações do aparelho, como:
        </p>
        <ul>
          <li>Identificador de publicidade;</li>
          <li>Endereço IP aproximado;</li>
          <li>Modelo do aparelho e informações técnicas;</li>
          <li>Interações com os anúncios.</li>
        </ul>
        <p>
          Essas informações são usadas para exibir, medir e personalizar
          anúncios e para prevenir fraudes. Essa coleta é feita pelo Google, não
          pelo Rodou.
        </p>

        <h3>3.1 Consentimento</h3>
        <p>
          Quando exigido por lei (como a LGPD e o GDPR), o app pede seu
          consentimento antes de carregar anúncios. Você pode rever essa escolha
          em <strong>Ajustes → Privacidade dos anúncios</strong> (quando
          disponível) e redefinir ou desativar o identificador de publicidade
          nas configurações do Android.
        </p>
        <p>
          Saiba mais em:{" "}
          <a
            href="https://policies.google.com/technologies/ads"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://policies.google.com/technologies/ads
          </a>
        </p>

        <h2>4. Assinatura Premium (Google Play)</h2>
        <p>
          O app oferece uma assinatura opcional, o Rodou Premium, que remove
          todos os anúncios. A compra, a cobrança, a renovação e o
          cancelamento são feitos inteiramente pelo <strong>Google Play</strong>.
          O Rodou não recebe nem armazena seus dados de pagamento (como cartão
          ou boleto).
        </p>
        <p>
          Para saber se a assinatura está ativa, o app consulta o Google Play
          e guarda apenas essa informação (ativa ou não) no seu aparelho. Nada
          disso é enviado a servidores do desenvolvedor. Você pode cancelar a
          qualquer momento em Google Play › Pagamentos e assinaturas. Saiba
          mais na{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Política de Privacidade do Google
          </a>
          .
        </p>
        <p>
          Enquanto a assinatura estiver ativa, o SDK de anúncios não é
          iniciado e os dados descritos na seção 3 não são coletados para
          exibir anúncios.
        </p>

        <h2>5. Análise de uso e relatórios de falhas (Firebase)</h2>
        <p>
          Para entender como o app é usado e corrigir erros, o Rodou usa o{" "}
          <strong>Google Firebase Analytics</strong> e o{" "}
          <strong>Firebase Crashlytics</strong>, serviços do Google. Eles
          coletam dados técnicos e de uso, que <strong>não incluem</strong> os
          veículos, abastecimentos, valores, ganhos ou qualquer outro conteúdo
          que você registra no app:
        </p>
        <ul>
          <li>
            Eventos de uso, como abrir o app, telas acessadas e o uso de
            recursos (por exemplo, "Vale a pena essa corrida?", exportar
            relatório ou backup e ver o Premium);
          </li>
          <li>
            Informações do aparelho: modelo, versão do Android, idioma e
            versão do app;
          </li>
          <li>
            Localização aproximada (país ou região), obtida a partir do
            endereço IP;
          </li>
          <li>
            Identificadores: um identificador de instalação do app gerado pelo
            Firebase e, quando disponível, o identificador de publicidade;
          </li>
          <li>
            Em caso de falha do app: o registro técnico do erro (como o
            estado do app no momento da falha) e o identificador de instalação.
          </li>
        </ul>
        <p>
          Esses dados são usados apenas para medir o uso, melhorar o app e
          corrigir falhas. Eles não são vendidos nem usados para identificá-lo
          pessoalmente. O processamento é feito pelo Google, conforme os{" "}
          <a
            href="https://firebase.google.com/support/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            termos de privacidade e segurança do Firebase
          </a>
          .
        </p>
        <p>
          Se você usa o app com o identificador de publicidade desativado nas
          configurações do Android, ele não é coletado. Para pedir informações
          ou a exclusão dos dados associados à sua instalação, entre em contato
          pelo e-mail da seção 11.
        </p>

        <h2>6. Notificações</h2>
        <p>
          As notificações de lembretes são agendadas no próprio aparelho. Você
          pode desativá-las nas configurações do Android.
        </p>

        <h2>7. Sugestões e problemas</h2>
        <p>
          O botão <strong>Sugestões e problemas</strong>, em Ajustes, abre o
          site jfcoder.com/feedback no navegador do aparelho. O endereço leva
          o nome do app, o idioma, a versão do app e o sistema (Android), para
          que sua mensagem chegue ao app certo. A mensagem só é enviada se você
          preencher e enviar o formulário, e o conteúdo que você escrever é
          recebido pelo desenvolvedor.
        </p>

        <h2>8. Crianças</h2>
        <p>O app não é direcionado a menores de 13 anos.</p>

        <h2>9. Seus direitos (LGPD)</h2>
        <p>
          Como os dados do app ficam no seu aparelho, você tem controle total
          sobre eles: pode editar, excluir ou fazer backup a qualquer momento.
          Para dúvidas sobre esta política ou sobre os dados tratados pelo
          Google AdMob e pelo Firebase, entre em contato pelo e-mail abaixo.
        </p>

        <h2>10. Alterações nesta política</h2>
        <p>
          Esta política pode ser atualizada. A data no topo indica a versão mais
          recente.
        </p>

        <h2>11. Contato</h2>
        <p>
          Para dúvidas relacionadas à privacidade, envie um e-mail para
          <strong> contato@jfcoder.com</strong>.
        </p>
      </div>
    </section>
  );
}
