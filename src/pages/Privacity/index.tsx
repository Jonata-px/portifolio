import { Link } from "react-router-dom";
import "./privacity.css";

// Política de privacidade do Game Promo Alert (app 1.7.0+).
// Ao mudar o que o app coleta, atualizar aqui e a "Segurança dos dados" no
// Play Console.

type Lang = "pt" | "en";

const LINK_ADS = "https://policies.google.com/technologies/ads";
const LINK_GOOGLE = "https://policies.google.com/privacy";
const LINK_FIREBASE = "https://firebase.google.com/support/privacy";
const LINK_CHEAPSHARK = "https://www.cheapshark.com";
const LINK_STEAM = "https://store.steampowered.com/privacy_agreement/";
const EMAIL = "contato@jfcoder.com";

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Pt() {
  return (
    <>
      <h1>POLÍTICA DE PRIVACIDADE — Game Promo Alert</h1>

      <p>
        <strong>Última atualização:</strong> 1 de dezembro de 2026
      </p>

      <p>
        O Game Promo Alert ("app") é desenvolvido pela JF Coder e mostra jogos
        grátis e promoções de jogos, além de avisar quando um jogo que você
        segue fica mais barato. O app não pede cadastro, nome, e-mail, telefone
        ou senha. Esta política explica quais dados o app usa e como.
      </p>

      <p>Ao usar o aplicativo, você concorda com esta política.</p>

      <h2>1. Dados guardados no seu aparelho</h2>
      <p>
        Suas preferências, jogos favoritos, preços-alvo, buscas recentes, jogos
        grátis marcados como resgatados e o histórico de avisos ficam guardados
        no aparelho. Você pode apagá-los no próprio app, limpando os dados do app
        nas configurações do Android ou desinstalando-o.
      </p>

      <h2>2. Dados enviados ao nosso servidor</h2>
      <p>
        Para enviar os alertas de preço, o app cria automaticamente um{" "}
        <strong>identificador anônimo</strong> (login anônimo do Google
        Firebase, sem nenhum dado pessoal) e grava nos servidores do Firebase:
      </p>
      <ul>
        <li>os jogos favoritos (código e nome do jogo) e os preços-alvo;</li>
        <li>suas escolhas de notificação e o desconto mínimo;</li>
        <li>o token de notificações do aparelho;</li>
        <li>o idioma, o sistema (Android ou iOS) e a versão do app;</li>
        <li>
          o histórico dos alertas enviados (preço e data), para não repetir
          avisos.
        </li>
      </ul>
      <p>
        Esses dados são usados somente para enviar os alertas que você pediu.
        Não são vendidos nem usados para identificar você.
      </p>

      <h2>3. Notificações</h2>
      <p>
        O app usa o Firebase Cloud Messaging para entregar avisos de jogos
        grátis, demos novas, preços de favoritos e comunicados do app. Você pode
        desligar os avisos de ofertas, jogos grátis, demos e favoritos em{" "}
        <strong>Ajustes</strong>, ou bloquear todas as notificações nas
        configurações do Android ou do iOS.
      </p>

      <h2>4. Estatísticas de uso (Firebase Analytics)</h2>
      <p>
        Para entender o que é útil e melhorar o app, usamos o Google Analytics
        for Firebase, que registra telas visitadas e ações como concluir a
        apresentação inicial, seguir um jogo, definir um preço-alvo, importar a
        lista de desejos, marcar um jogo como resgatado, abrir uma loja ou abrir
        uma notificação. O Google também coleta informações do aparelho (modelo,
        sistema, idioma, localização aproximada) e identificadores da instalação.
        Saiba mais em{" "}
        <Ext href={LINK_FIREBASE}>privacidade no Firebase</Ext>.
      </p>

      <h2>5. Anúncios (Google AdMob)</h2>
      <p>
        O app exibe anúncios do Google AdMob. Para isso, o Google pode coletar e
        usar:
      </p>
      <ul>
        <li>identificador de publicidade e outros identificadores;</li>
        <li>endereço IP, que indica a localização aproximada;</li>
        <li>modelo do aparelho e dados técnicos e de diagnóstico;</li>
        <li>interações com os anúncios e com o app.</li>
      </ul>
      <p>
        Essas informações servem para exibir, personalizar e medir anúncios e
        para prevenir fraudes. Você pode redefinir ou excluir o identificador de
        publicidade nas configurações do Android. Saiba mais em{" "}
        <Ext href={LINK_ADS}>como o Google usa dados em anúncios</Ext>.
      </p>

      <h2>6. Serviços de terceiros consultados pelo app</h2>
      <p>
        Preços, imagens e informações dos jogos vêm de serviços externos, como a{" "}
        <Ext href={LINK_CHEAPSHARK}>CheapShark</Ext>, a Steam e os servidores de
        imagens das lojas. Ao consultá-los, o app envia o que é necessário para a
        resposta (por exemplo, o texto da busca ou o código do jogo), e esses
        serviços recebem seu endereço IP, como em qualquer acesso à internet. Ao
        abrir uma loja, passam a valer as políticas dela.
      </p>
      <p>
        <strong>Importar lista de desejos da Steam (opcional):</strong> quando
        você informa o link ou o nome do seu perfil, o app consulta a{" "}
        <Ext href={LINK_STEAM}>Steam</Ext> para ler a lista de desejos pública. O
        perfil informado não é salvo por nós; apenas os jogos importados entram
        nos seus favoritos.
      </p>

      <h2>7. Sugestões e problemas</h2>
      <p>
        O botão de feedback abre uma página no navegador. Recebemos a mensagem
        que você escrever, o e-mail (somente se você informar, para
        respondermos), o idioma, o sistema e a versão do app.
      </p>

      <h2>8. Compartilhamento, armazenamento e segurança</h2>
      <p>
        Não vendemos seus dados. O compartilhamento ocorre apenas com os
        provedores citados nesta política, para o funcionamento, as estatísticas
        e os anúncios do app, ou quando a lei exigir. Os dados são transmitidos
        por conexão criptografada e os servidores do Google podem estar fora do
        Brasil. Cada instalação só consegue ler e alterar o próprio registro.
      </p>

      <h2>9. Por quanto tempo guardamos e como excluir</h2>
      <p>
        Os dados do item 2 ficam guardados enquanto o app é usado. Ao deixar de
        seguir um jogo, ele sai da lista no servidor. Quando o Google informa que
        o aparelho não recebe mais notificações (por exemplo, após desinstalar o
        app), o token é apagado; o restante do registro anônimo pode permanecer
        até ser excluído.
      </p>
      <p>
        Para pedir a exclusão, escreva para <strong>{EMAIL}</strong>. Como o
        registro é anônimo, podemos pedir informações para localizá-lo, como a
        lista de jogos que você segue. Para apagar a lista antes de desinstalar,
        remova os favoritos no app com o aparelho conectado à internet.
      </p>

      <h2>10. Crianças</h2>
      <p>O app não é direcionado a menores de 13 anos.</p>

      <h2>11. Seus direitos (LGPD e GDPR)</h2>
      <p>
        Você pode pedir acesso, correção ou exclusão dos seus dados e se opor ao
        tratamento, pelo e-mail abaixo. Para os dados tratados pelo Google, veja
        também a{" "}
        <Ext href={LINK_GOOGLE}>Política de Privacidade do Google</Ext>.
      </p>

      <h2>12. Alterações nesta política</h2>
      <p>
        Esta política pode ser atualizada. A data no topo indica a versão mais
        recente.
      </p>

      <h2>13. Contato</h2>
      <p>
        Para dúvidas sobre privacidade, envie um e-mail para
        <strong> {EMAIL}</strong>.
      </p>
    </>
  );
}

function En() {
  return (
    <>
      <h1>PRIVACY POLICY — Game Promo Alert</h1>

      <p>
        <strong>Last updated:</strong> December 1, 2026
      </p>

      <p>
        Game Promo Alert (the "app") is developed by JF Coder. It shows free
        games and game deals and notifies you when a game you follow gets
        cheaper. The app does not ask you to sign up and does not ask for your
        name, email, phone number or password. This policy explains what data the
        app uses and how.
      </p>

      <p>By using the app, you agree to this policy.</p>

      <h2>1. Data stored on your device</h2>
      <p>
        Your preferences, favorite games, target prices, recent searches, free
        games marked as claimed and notification history are stored on your
        device. You can delete them in the app, by clearing the app data in your
        device settings or by uninstalling the app.
      </p>

      <h2>2. Data sent to our server</h2>
      <p>
        To send price alerts, the app automatically creates an{" "}
        <strong>anonymous identifier</strong> (Google Firebase anonymous sign-in,
        with no personal data) and stores on Firebase servers:
      </p>
      <ul>
        <li>your favorite games (game ID and title) and target prices;</li>
        <li>your notification choices and minimum discount;</li>
        <li>the device notification token;</li>
        <li>language, operating system (Android or iOS) and app version;</li>
        <li>
          a history of the alerts sent (price and date), to avoid repeating them.
        </li>
      </ul>
      <p>
        This data is used only to send the alerts you asked for. It is not sold
        or used to identify you.
      </p>

      <h2>3. Notifications</h2>
      <p>
        The app uses Firebase Cloud Messaging to deliver alerts about free games,
        new demos, favorite prices and app announcements. You can turn off deal,
        free game, demo and favorite alerts in <strong>Settings</strong>, or
        block all notifications in your Android or iOS settings.
      </p>

      <h2>4. Usage statistics (Firebase Analytics)</h2>
      <p>
        To understand what is useful and improve the app, we use Google Analytics
        for Firebase, which records screens visited and actions such as finishing
        the introduction, following a game, setting a target price, importing a
        wishlist, marking a game as claimed, opening a store or opening a
        notification. Google also collects device information (model, system,
        language, approximate location) and installation identifiers. Learn more
        about <Ext href={LINK_FIREBASE}>privacy in Firebase</Ext>.
      </p>

      <h2>5. Ads (Google AdMob)</h2>
      <p>
        The app shows ads from Google AdMob. For this purpose, Google may collect
        and use:
      </p>
      <ul>
        <li>advertising ID and other identifiers;</li>
        <li>IP address, which indicates approximate location;</li>
        <li>device model, technical and diagnostic data;</li>
        <li>interactions with ads and with the app.</li>
      </ul>
      <p>
        This information is used to show, personalize and measure ads and to
        prevent fraud. You can reset or delete your advertising ID in your device
        settings. Learn{" "}
        <Ext href={LINK_ADS}>how Google uses data in advertising</Ext>.
      </p>

      <h2>6. Third-party services the app contacts</h2>
      <p>
        Prices, images and game information come from external services such as{" "}
        <Ext href={LINK_CHEAPSHARK}>CheapShark</Ext>, Steam and the stores' image
        servers. When contacting them, the app sends what is needed to answer
        (for example, your search text or a game ID), and those services receive
        your IP address, as with any internet access. When you open a store, its
        own policies apply.
      </p>
      <p>
        <strong>Import Steam wishlist (optional):</strong> when you enter your
        profile link or name, the app contacts{" "}
        <Ext href={LINK_STEAM}>Steam</Ext> to read your public wishlist. We do
        not save the profile you entered; only the imported games are added to
        your favorites.
      </p>

      <h2>7. Feedback and bug reports</h2>
      <p>
        The feedback button opens a web page in your browser. We receive the
        message you write, your email (only if you provide it, so we can reply),
        language, operating system and app version.
      </p>

      <h2>8. Sharing, storage and security</h2>
      <p>
        We do not sell your data. It is shared only with the providers mentioned
        in this policy, to run the app, measure usage and show ads, or when
        required by law. Data is sent over encrypted connections and Google
        servers may be located outside your country. Each installation can only
        read and change its own record.
      </p>

      <h2>9. Retention and deletion</h2>
      <p>
        The data in section 2 is kept while the app is used. When you stop
        following a game, it is removed from the list on the server. When Google
        reports that a device no longer receives notifications (for example,
        after the app is uninstalled), the token is deleted; the rest of the
        anonymous record may remain until it is deleted.
      </p>
      <p>
        To request deletion, write to <strong>{EMAIL}</strong>. Because the
        record is anonymous, we may ask for information to find it, such as the
        list of games you follow. To clear the list before uninstalling, remove
        your favorites in the app while connected to the internet.
      </p>

      <h2>10. Children</h2>
      <p>The app is not directed to children under 13.</p>

      <h2>11. Your rights (LGPD and GDPR)</h2>
      <p>
        You may request access, correction or deletion of your data, or object to
        its processing, at the email below. For data processed by Google, see
        also the <Ext href={LINK_GOOGLE}>Google Privacy Policy</Ext>.
      </p>

      <h2>12. Changes to this policy</h2>
      <p>
        This policy may be updated. The date at the top shows the latest version.
      </p>

      <h2>13. Contact</h2>
      <p>
        For privacy questions, send an email to<strong> {EMAIL}</strong>.
      </p>
    </>
  );
}

export default function GamePromoAlertPrivacity({ lang }: { lang: Lang }) {
  return (
    <section className="privacity" lang={lang === "pt" ? "pt-BR" : "en"}>
      <div className="container">
        <p>
          {lang === "pt" ? (
            <Link to="/promotion_game_alert/privacity/en">
              <strong>Read in English</strong>
            </Link>
          ) : (
            <Link to="/promotion_game_alert/privacity">
              <strong>Ler em português</strong>
            </Link>
          )}
        </p>
        {lang === "pt" ? <Pt /> : <En />}
      </div>
    </section>
  );
}
