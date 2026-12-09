import React from "react";
import { Helmet } from "react-helmet-async";
import video from "../../assets/videos/kpify-oauth-demo.mp4";

const KpifyVideo: React.FC = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "1rem" }}>
      <Helmet>
        <title>Kpify – Demonstração do acesso aos dados do Google</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <h1>Kpify – Demonstração do acesso aos dados do Google</h1>
      <p>Vídeo de demonstração do fluxo de autorização OAuth e do uso dos dados no app.</p>
      <br />
      <video
        controls
        preload="metadata"
        style={{
          maxWidth: "420px",
          width: "100%",
          borderRadius: "12px",
          maxHeight: "85vh",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        }}
      >
        <source src={video} type="video/mp4" />
        Seu navegador não suporta vídeo HTML5.
      </video>
      <br />
      <div style={{ maxWidth: "720px" }}>
        <p>O vídeo mostra, no app Kpify para Android:</p>
        <ul>
          <li>O login com a Conta do Google e a tela de consentimento OAuth, com o nome do app.</li>
          <li>A autorização de cada fonte, uma por vez: AdMob (admob.readonly) e Google Analytics (analytics.readonly).</li>
          <li>Os dados retornados pelas APIs exibidos no painel do app (receita, impressões, eCPM, preenchimento).</li>
          <li>A Política de Privacidade e os Termos de Uso, acessíveis em Configurações.</li>
        </ul>
        <p>Os dados são lidos somente com a autorização do usuário, apenas para leitura, e ficam armazenados somente no aparelho.</p>
      </div>
    </div>
  );
};

export default KpifyVideo;
