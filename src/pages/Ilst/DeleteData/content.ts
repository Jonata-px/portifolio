// Exclusão de dados do Ilst. Os usuários são anônimos: não dá para saber de
// quem são os dados, então a página só promete o que a própria pessoa consegue
// apagar no app. Se o app ganhar um botão de exclusão total, atualizar aqui.
import type { Policy } from "../../Rodou/Privacity/content";

const PRIVACY = "https://jfcoder.com/ilst/privacity";
const MAIL = "**contato@jfcoder.com**";

export const policies: Record<string, Policy> = {
  en: {
    title: "Data deletion — Ilst",
    updatedLabel: "Last updated",
    updated: "December 30, 2026",
    intro: "This page explains how to delete your data in Ilst, an app developed by JF Coder. Ilst has no sign-up: it does not ask for an email, phone number or password, and each person is only an anonymous ID with the name they typed. That is why you delete the data yourself, in the app.",
    sections: [
      { title: "How to delete your data", body: [
        "Do this **before uninstalling** the app:",
        [
          "Open each list you created, tap **Settings** and then **Delete List**. The list, its items and their history are deleted for all members.",
          "In other people's lists, delete the items you no longer want there.",
          "Then tap **Settings** and **Leave List** to stop taking part.",
          "Uninstall the app to delete what is stored on the device.",
        ],
        "Deletion on the server happens right away and cannot be undone.",
      ] },
      { title: "Why we cannot delete it for you", body: [
        "Because users are anonymous, we have no way to know which data belongs to whom, or to confirm that a request comes from its owner. Deleting on request could erase another person's data.",
        "Uninstalling the app **does not** delete the data on the server, and afterwards neither you nor we can locate it.",
      ] },
      { title: "What is kept", body: [
        [
          "The anonymous ID, the name you typed, the language and the notification code. The app has no option to delete them yet. If you prefer, use a nickname instead of your real name;",
          "Items you leave in other people's lists, and your name in their history;",
          "Lists you leave without deleting;",
          "Backup copies, automatically removed within 8 weeks;",
          "Usage statistics and crash reports without your name, for the period defined by Google's services;",
          "Purchase records, which are held by Google Play.",
        ],
        "If you have a Premium subscription, cancel it on Google Play: deleting lists or the app does not cancel billing.",
      ] },
      { title: "More information", body: [`See the [Ilst Privacy Policy](${PRIVACY}). Questions: ${MAIL}.`] },
    ],
  },
  pt: {
    title: "Exclusão de dados — Ilst",
    updatedLabel: "Última atualização",
    updated: "30 de dezembro de 2026",
    intro: "Esta página explica como excluir seus dados no Ilst, aplicativo desenvolvido pela JF Coder. O Ilst não tem cadastro: não pede e-mail, telefone nem senha, e cada pessoa é só um identificador anônimo com o nome que digitou. Por isso, quem exclui os dados é você mesmo, no app.",
    sections: [
      { title: "Como excluir seus dados", body: [
        "Faça isto **antes de desinstalar** o app:",
        [
          "Abra cada lista que você criou, toque em **Configurações** e depois em **Excluir Lista**. A lista, os itens e o histórico deles são apagados para todos os membros.",
          "Nas listas de outras pessoas, exclua os itens que não quer mais deixar lá.",
          "Depois toque em **Configurações** e em **Sair da Lista** para deixar de participar.",
          "Desinstale o app para apagar o que está guardado no aparelho.",
        ],
        "A exclusão no servidor é imediata e não pode ser desfeita.",
      ] },
      { title: "Por que não podemos excluir por você", body: [
        "Como os usuários são anônimos, não temos como saber de quem é cada dado nem confirmar que um pedido vem do dono. Excluir a pedido poderia apagar os dados de outra pessoa.",
        "Desinstalar o app **não apaga** os dados do servidor e, depois disso, nem você nem nós conseguimos localizá-los.",
      ] },
      { title: "O que é mantido", body: [
        [
          "O identificador anônimo, o nome que você digitou, o idioma e o código de notificação. O app ainda não tem opção para apagá-los. Se preferir, use um apelido em vez do seu nome real;",
          "Os itens que você deixar em listas de outras pessoas e o seu nome no histórico delas;",
          "As listas de que você sair sem excluir;",
          "Cópias de segurança, eliminadas automaticamente em até 8 semanas;",
          "Estatísticas de uso e relatórios de falhas sem o seu nome, pelo prazo definido pelos serviços do Google;",
          "Registros de compra, que ficam com o Google Play.",
        ],
        "Se você tem uma assinatura Premium, cancele-a na Google Play: excluir as listas ou o app não cancela a cobrança.",
      ] },
      { title: "Mais informações", body: [`Veja a [Política de Privacidade do Ilst](${PRIVACY}). Dúvidas: ${MAIL}.`] },
    ],
  },
  es: {
    title: "Eliminación de datos — Ilst",
    updatedLabel: "Última actualización",
    updated: "30 de diciembre de 2026",
    intro: "Esta página explica cómo eliminar tus datos en Ilst, aplicación desarrollada por JF Coder. Ilst no tiene registro: no pide correo, teléfono ni contraseña, y cada persona es solo un identificador anónimo con el nombre que escribió. Por eso, quien elimina los datos eres tú, en la app.",
    sections: [
      { title: "Cómo eliminar tus datos", body: [
        "Haz esto **antes de desinstalar** la app:",
        [
          "Abre cada lista que creaste, toca **Configuración** y luego **Eliminar lista**. La lista, sus elementos y su historial se borran para todos los miembros.",
          "En las listas de otras personas, elimina los elementos que ya no quieras dejar allí.",
          "Después toca **Configuración** y **Dejar la lista** para dejar de participar.",
          "Desinstala la app para borrar lo que está guardado en el dispositivo.",
        ],
        "La eliminación en el servidor es inmediata y no se puede deshacer.",
      ] },
      { title: "Por qué no podemos eliminarlos por ti", body: [
        "Como los usuarios son anónimos, no podemos saber de quién es cada dato ni confirmar que una solicitud viene de su dueño. Eliminar a petición podría borrar los datos de otra persona.",
        "Desinstalar la app **no borra** los datos del servidor y, después, ni tú ni nosotros podemos localizarlos.",
      ] },
      { title: "Qué se conserva", body: [
        [
          "El identificador anónimo, el nombre que escribiste, el idioma y el código de notificación. La app todavía no tiene una opción para borrarlos. Si lo prefieres, usa un apodo en lugar de tu nombre real;",
          "Los elementos que dejes en listas de otras personas y tu nombre en su historial;",
          "Las listas que dejes sin eliminarlas;",
          "Copias de seguridad, eliminadas automáticamente en un máximo de 8 semanas;",
          "Estadísticas de uso e informes de fallos sin tu nombre, durante el plazo que definan los servicios de Google;",
          "Registros de compra, que conserva Google Play.",
        ],
        "Si tienes una suscripción Premium, cancélala en Google Play: eliminar las listas o la app no cancela el cobro.",
      ] },
      { title: "Más información", body: [`Consulta la [Política de Privacidad de Ilst](${PRIVACY}). Dudas: ${MAIL}.`] },
    ],
  },
};
