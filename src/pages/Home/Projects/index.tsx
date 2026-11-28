import { useEffect, useState } from 'react';
import logoEmpel from "../../../assets/images/logoEmpel.png";
import logoDoctorFriendApp from "../../../assets/images/doctorFriendApp.png";
import logoPdv from "../../../assets/images/pdv.png";
import logoPdvMulti from "../../../assets/images/pdvMulti.png";
import logoIlst from "../../../assets/images/ilst.png";
import logoRodou from "../../../assets/images/rodou.png";
import reflexoterapia from "../../../assets/images/reflexoterapia.png";
import promotionGameAlert from "../../../assets/images/game_promo_alert.png";
import goalBuilder from "../../../assets/images/goalbuilder.png";
import vendas from "../../../assets/images/vendas.png";
import w2 from "../../../assets/images/w2-estacionamento-removebg.png";
import logoEstacaoGinastica from "../../../assets/images/eg.png";
import styles from "./styles.module.css";
// import SolPlace from '../../../assets/images/solplace';
import { GiCoffeeCup } from "react-icons/gi";
// import Swiper core and required modules
import SwiperCore, {
    Pagination,
    Navigation,
    Autoplay
} from 'swiper';

SwiperCore.use([Autoplay, Pagination, Navigation]);

const playStore = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

export default function Projects() {
    const [projects, setProjects]: any = useState([]);
    const [selectedSlide, setSelectedSlide] = useState<JSX.Element>();
    useEffect(() => {
        setProjects([
            {
                logo: logoEmpel,
                name: "EMPEL Engenharia",
                url: "https://jonata-px.github.io/empel_site/"
            },
            // {
            //     logoSvg:SolPlace,
            //     name:"Sol Place Monitore",
            //     url:"https://play.google.com/store/apps/details?id=com.solplace.solplace_monitoramento&hl=pt_BR&gl=US",
            // },
            {
                logo: "https://search.doctorfriend.com.br/assets/logo-79s5aKcj.png",
                name: "Doctor Friend Site",
                url: "https://search.doctorfriend.com.br",
            },
            {
                logo: reflexoterapia,
                name: "Reflexoterapeuta",
                url: "https://luciene.pages.dev/"
            },
            {
                logo: promotionGameAlert,
                name: "Game Promo Alert",
                url: "https://play.google.com/store/apps/details?id=br.com.jfcoder.promotion_game_alert&hl=pt_BR&gl=US",
            },
            {
                logo: w2,
                name: "W2 Estacionamentos",
                url: "https://play.google.com/store/apps/details?id=br.com.jfcoder.w2estacionamento",
            },
            {
                logo: goalBuilder,
                name: "GoalFlow - Metas e Hábitos",
                url: "https://play.google.com/store/apps/details?id=br.com.jfcoder.goalbuilder&hl=pt_BR&gl=US",
            },
            {
                logo: logoDoctorFriendApp,
                name: "Doctor Friend App",
                url: "https://play.google.com/store/apps/details?id=br.com.doctorfriend.profissional",
            },
            {
                logo: logoPdvMulti,
                name: "PDV Multi",
                url: "/pdv-multi",
            },
            {
                logo: logoRodou,
                name: "Rodou - Consumo e Gastos",
                url: "/rodou/pt",
            },
            {
                logo: logoPdv,
                name: "PDV Offline",
                url: "https://play.google.com/store/apps/details?id=com.jfcoder.pdv",
            },
            {
                logo: logoIlst,
                name: "Ilst - Listas Compartilhadas",
                url: "https://play.google.com/store/apps/details?id=com.jfcoder.ilst",
            },
            {
                logo: "/feedback-icons/diario-caminhoneiro.webp",
                name: "Diário do Caminhoneiro",
                url: "/diario-caminhoneiro",
                appIcon: true,
            },
            {
                logo: "/feedback-icons/mestre-do-ar.webp",
                name: "Mestre do Ar",
                url: playStore("com.jfcoder.mestredoar"),
                appIcon: true,
            },
            {
                logo: "/feedback-icons/mestre-da-piscina.webp",
                name: "Mestre da Piscina",
                url: playStore("com.jfcoder.mestredapiscina"),
                appIcon: true,
            },
            {
                logo: "/feedback-icons/mestre-da-higienizacao.webp",
                name: "Mestre da Higienização",
                url: playStore("com.jfcoder.mestredahigienizacao"),
                appIcon: true,
            },
            {
                logo: "/feedback-icons/solvy.webp",
                name: "Solvy - Limpeza de Placa Solar",
                url: playStore("com.jfcoder.solvy"),
                appIcon: true,
            },
            {
                logo: "/feedback-icons/professor-particular.webp",
                name: "Professor Particular",
                url: playStore("com.jfcoder.professor"),
                appIcon: true,
            },
            {
                logo: logoEstacaoGinastica,
                name: "Estação Ginástica",
                url: "https://play.google.com/store/apps/details?id=br.com.ba.sudesb.estacaoginastica",
            },
            {
                logoSvg: GiCoffeeCup,
                name: "Soom, more",
            },
        ]);
    }, []);

    const close = () => {
        setSelectedSlide(undefined);
    }

    const ViewSlider: (props: any) => JSX.Element = () => {
        if (selectedSlide == undefined) return <></>;


        return selectedSlide;
    }

    return (
        <section className={styles.projects}>
            <ViewSlider close={close} />
            <div className={"circle_top"} />
            <div className="container">
                <h2>Alguns Projetos Finalizados</h2>

                <div className="paralax">
                    <div className={styles.projects_wrap}>
                        {
                            projects.map((Val: any, key: number) => {

                                if (!Val.url && !Val.Slider) {
                                    return (
                                        <div key={key} className={styles.soom}>
                                            <div>
                                                <Val.logoSvg />
                                                <p>Em breve, mais</p>
                                            </div>
                                        </div>
                                    )
                                }

                                const handleClick = () => {
                                    if (Val.Slider) {
                                        setSelectedSlide(Val.Slider({ close: close }));
                                        return false;
                                    }
                                }

                                return (
                                    <a target='__blanck' href={Val.url} key={key} onClick={handleClick} >
                                        {Val.logo ?
                                            <img src={Val.logo} alt={Val.name} title={Val.name} className={Val.appIcon ? styles.appIcon : undefined} />
                                            : <div title={Val.name}><Val.logoSvg className={styles[Val.name.replace(/ /g, "")]} /></div>
                                        }

                                    </a>
                                )
                            })
                        }
                    </div>
                    <div className={styles.link_wrap}>
                        <a href='https://play.google.com/store/apps/dev?id=4780312375531103822' className={styles.link}>Página do desenvolvedor Google Play</a>
                    </div>
                </div>

            </div>

        </section>
    );
}