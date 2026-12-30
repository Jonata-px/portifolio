import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";


import Home from "./pages/Home";
import Privacity from "./pages/Privacity";
import Terms from "./pages/Terms";
import PrivacityGoalBuilder from "./pages/GoalBuilder/Privacity";
import TermsGoalBuilder from "./pages/GoalBuilder/Terms";
import PrivacityW2estacionamento from "./pages/w2estacionamento/Privacity";
import TermsW2estacionamento from "./pages/w2estacionamento/Terms";
import GamePromoAlert from "./pages/GamePromoAlert";
import GoalBuilder from "./pages/GoalBuilder";
import Solar from "./pages/AD/Solar";
import KlokeVideoSincronizacao from "./pages/klokeVideo/Sincronizacao";
import KlokeVideoAcessibilidade from "./pages/klokeVideo/Acessibilidade";
import KlokeVideoUsoEspecial from "./pages/klokeVideo/UsoEspecial";
import PDVPrivacity from "./pages/PDV/Privacity";
import PDVOffline from "./pages/PDV";
import PDVMultiPage from "./pages/PDVMulti";
import PDVMultiPrivacity from "./pages/PDVMulti/Privacity";
import PDVMultiDeleteAccount from "./pages/PDVMulti/DeleteAccount";
import PDVMultiVideos from "./pages/PDVMulti/Videos";
import IlstPrivacity from "./pages/Ilst/Privacity";
import IlstDeleteData from "./pages/Ilst/DeleteData";
import IlstApp from "./pages/Ilst";
import RodouPrivacity from "./pages/Rodou/Privacity";
import RodouPage from "./pages/Rodou";
import DiarioCaminhoneiroPage from "./pages/DiarioCaminhoneiro";
import DiarioCaminhoneiroPrivacity from "./pages/DiarioCaminhoneiro/Privacity";
import ProfessorParticularPrivacity from "./pages/ProfessorParticular/Privacity";
import MestreDoArPrivacity from "./pages/MestreDoAr/Privacity";
import MestreDaPiscinaPrivacity from "./pages/MestreDaPiscina/Privacity";
import MestreDaHigienizacaoPrivacity from "./pages/MestreDaHigienizacao/Privacity";
import MestreDaDedetizacaoPrivacity from "./pages/MestreDaDedetizacao/Privacity";
import AppUpdatePage from "./pages/AppUpdate";
import AppPublishPage from "./pages/AppPublish";
import Seo from "./components/Seo";
import SolvyPrivacidade from "./pages/Solvy/Privacidade";
import Feedback from "./pages/Feedback";

function App() {

  return (
    <div className="App">
      <BrowserRouter>
        <Seo />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/promotion_game_alert/terms" element={<Terms />} />
          <Route path="/promotion_game_alert/privacity" element={<Privacity lang="pt" />} />
          <Route path="/promotion_game_alert/privacity/en" element={<Privacity lang="en" />} />
          <Route path="/goalbuilder" element={<GoalBuilder />} />
          <Route path="/targets" element={<GoalBuilder />} />
          <Route path="/goalbuilder/terms" element={<TermsGoalBuilder />} />
          <Route path="/goalbuilder/privacity" element={<PrivacityGoalBuilder />} />
          <Route path="/w2estacionamento/terms" element={<TermsW2estacionamento />} />
          <Route path="/w2estacionamento/privacity" element={<PrivacityW2estacionamento />} />
          <Route path="/game_promo_alert/" element={<GamePromoAlert />} />
          <Route path="/ad" element={<Solar />} />
          <Route path="/kloke-video" element={<KlokeVideoAcessibilidade />} />
          <Route path="/kloke-video-acessibilidade" element={<KlokeVideoAcessibilidade />} />
          <Route path="/kloke-video-sincronizacao" element={<KlokeVideoSincronizacao />} />
          <Route path="/kloke-video-uso-especial" element={<KlokeVideoUsoEspecial />} />
          <Route path="/pdv" element={<PDVOffline />} />
          <Route path="/pdv/privacity" element={<PDVPrivacity />} />
          <Route path="/pdv-multi" element={<PDVMultiPage />} />
          <Route path="/pdv-multi/videos" element={<PDVMultiVideos />} />
          <Route path="/pdv-multi/privacity" element={<PDVMultiPrivacity />} />
          <Route path="/pdv-multi/excluir-conta" element={<PDVMultiDeleteAccount />} />
          <Route path="/ilst" element={<IlstApp />} />
          <Route path="/ilst/privacity" element={<IlstPrivacity />} />
          <Route path="/ilst/excluir-dados" element={<IlstDeleteData />} />
          <Route path="/rodou" element={<RodouPage />} />
          <Route path="/rodou/privacity" element={<RodouPrivacity />} />
          <Route path="/rodou/privacity/:lang" element={<RodouPrivacity />} />
          <Route path="/rodou/:lang" element={<RodouPage />} />
          <Route path="/diario-caminhoneiro" element={<DiarioCaminhoneiroPage />} />
          <Route path="/diario-caminhoneiro/privacity" element={<DiarioCaminhoneiroPrivacity />} />
          <Route path="/professor-particular/privacity" element={<ProfessorParticularPrivacity lang="pt" />} />
          <Route path="/professor-particular/privacity/en" element={<ProfessorParticularPrivacity lang="en" />} />
          <Route path="/mestre-do-ar/privacity" element={<MestreDoArPrivacity lang="pt" />} />
          <Route path="/mestre-do-ar/privacity/en" element={<MestreDoArPrivacity lang="en" />} />
          <Route path="/mestre-da-piscina/privacity" element={<MestreDaPiscinaPrivacity lang="pt" />} />
          <Route path="/mestre-da-piscina/privacity/en" element={<MestreDaPiscinaPrivacity lang="en" />} />
          <Route path="/mestre-da-higienizacao/privacity" element={<MestreDaHigienizacaoPrivacity lang="pt" />} />
          <Route path="/mestre-da-higienizacao/privacity/en" element={<MestreDaHigienizacaoPrivacity lang="en" />} />
          <Route path="/mestre-da-dedetizacao/privacity" element={<MestreDaDedetizacaoPrivacity lang="pt" />} />
          <Route path="/mestre-da-dedetizacao/privacity/en" element={<MestreDaDedetizacaoPrivacity lang="en" />} />
          <Route path="/mestre-da-dedetizacao/privacity/:lang" element={<MestreDaDedetizacaoPrivacity />} />
          <Route path="/atualizar-app-android" element={<AppUpdatePage />} />
          <Route path="/publicar-app-android-ios" element={<AppPublishPage />} />
          <Route path="/solvy/privacidade" element={<SolvyPrivacidade />} />
          <Route path="/feedback" element={<Feedback />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App

