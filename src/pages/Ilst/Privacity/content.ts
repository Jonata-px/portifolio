// Política de privacidade do Ilst. Texto com **negrito** e
// [rótulo](endereço). Mantenha as seções iguais em todos os idiomas e de
// acordo com a Segurança dos dados do Play Console.
import type { Policy } from "../../Rodou/Privacity/content";

const ADS = "https://policies.google.com/technologies/ads";
const GOOGLE = "https://policies.google.com/privacy";
const FIREBASE = "https://firebase.google.com/support/privacy";
const DELETE = "https://jfcoder.com/ilst/excluir-dados";
const MAIL = "**contato@jfcoder.com**";

export const policies: Record<string, Policy> = {
  en: {
    title: "Privacy Policy — Ilst",
    updatedLabel: "Last updated",
    updated: "December 30, 2026",
    intro: "Ilst (the \"app\") is a shared list app developed by JF Coder. This policy explains which data the app uses, who receives it and how to delete it.",
    sections: [
      { title: "1. Data stored to make your lists work", body: [
        "Lists are synced between people, so this data is sent to our database on Google's **Firebase** service:",
        [
          "**The name you enter** in the app. It can be a nickname;",
          "**An anonymous user ID**, created automatically. The app does not ask for an email, phone number or password;",
          "**Your lists**: names, icons, items, descriptions, quantities, who takes part and the history of changes, with the name of who made each one;",
          "**The app language** and the date your access was created;",
          "**A notification code** for your device, used to tell you about changes in your lists.",
        ],
        "Do not write passwords, card numbers or other sensitive information in your lists.",
      ] },
      { title: "2. Who sees your lists", body: [
        "Members of a list see its content, the history and the names of the other members. **Anyone who has the list's link, code or QR code can join it**, so share it only with people you trust.",
        "Members can add, edit and remove items. Administrators can remove members.",
      ] },
      { title: "3. Ads (Google AdMob)", body: [
        "The free version shows Google AdMob ads. For advertising, analytics and fraud prevention, Google automatically **collects and shares**:",
        [
          "IP address, which can be used to estimate your approximate location;",
          "Interactions with the app and the ads, such as app launches, taps and video views;",
          "Diagnostic information, such as crash logs, launch time and energy usage;",
          "Device and account identifiers, such as the advertising ID.",
        ],
        `Learn more at [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Usage statistics and crashes (Firebase)", body: [
        "The app uses Google's **Firebase Analytics** and **Firebase Crashlytics** to understand which features are used and to fix errors. We do not send them your name or the content of your lists. The data is:",
        [
          "Usage events, such as opening the app, creating a list, completing an item or inviting someone;",
          "How you arrived at the app on Google Play, such as through an invitation;",
          "Premium purchases, with product and price, without payment data;",
          "Device model, system version, language and app version;",
          "Approximate country or region, from the IP address;",
          "An installation ID and, when available, the advertising ID;",
          "When something fails, the technical record of the error.",
        ],
        `Processing follows the [Firebase terms](${FIREBASE}).`,
      ] },
      { title: "5. Your choices", body: [
        "Where the law requires it, as in Europe, the app asks for your consent before loading ads. Ads, usage statistics and crash reports are only turned on when the answer allows it. You can change your mind in the app menu, under **Ad privacy settings** (shown where it applies).",
        "On any device, you can reset or delete the advertising ID and turn off notifications in Android settings.",
      ] },
      { title: "6. Premium (Google Play)", body: [
        `Premium is optional and removes the ads. Purchase, billing and cancellation are handled by **Google Play**. The app does not receive your card data and stores the purchase record on the device. See the [Google Privacy Policy](${GOOGLE}).`,
      ] },
      { title: "7. Permissions", body: [
        [
          "Camera: only to read a list's QR code. The app does not save the images or send them to our servers;",
          "Notifications: to tell you about changes in your lists. Optional;",
          "Internet: to sync lists, show ads and send the statistics above;",
          "Advertising ID: used by the ads and statistics.",
        ],
      ] },
      { title: "8. Sharing", body: [
        "**We do not sell your data.** It is shared with the members of your lists and with Google, which provides the database, notifications, ads, statistics and purchases described here. We may also hand over data when the law requires it.",
        "Google may process data in other countries, including the United States.",
      ] },
      { title: "9. Security, retention and deletion", body: [
        "Data is encrypted in transit and only members can open a list.",
        "Lists are kept until they are deleted in the app. The anonymous ID and the name you typed stay on the server: as users are anonymous, we cannot tell whose data it is or delete it on request. Uninstalling the app **does not** delete what is on the server. Data in Google's services is kept for as long as those services define.",
        "If Android backup is turned on, Google may keep a copy of the app's data in your Google Account.",
        `To see what you can delete and how, follow the steps at [jfcoder.com/ilst/excluir-dados](${DELETE}).`,
      ] },
      { title: "10. Children", body: ["The app is not directed at children under 13."] },
      { title: "11. Your rights and changes", body: ["Laws such as the GDPR and Brazil's LGPD give you the right to access, correct and erase personal data, to withdraw consent and to complain to a data protection authority. This policy may be updated; the date at the top shows the latest version."] },
      { title: "12. Contact", body: [`JF Coder — privacy questions: ${MAIL}.`] },
    ],
  },
  pt: {
    title: "Política de Privacidade — Ilst",
    updatedLabel: "Última atualização",
    updated: "30 de dezembro de 2026",
    intro: "O Ilst (\"app\") é um aplicativo de listas compartilhadas desenvolvido pela JF Coder. Esta política explica quais dados o app usa, quem os recebe e como excluí-los.",
    sections: [
      { title: "1. Dados guardados para as listas funcionarem", body: [
        "As listas são sincronizadas entre as pessoas. Por isso, estes dados são enviados ao nosso banco de dados no serviço **Firebase**, do Google:",
        [
          "**O nome que você informa** no app. Pode ser um apelido;",
          "**Um identificador de usuário anônimo**, criado automaticamente. O app não pede e-mail, telefone nem senha;",
          "**Suas listas**: nomes, ícones, itens, descrições, quantidades, quem participa e o histórico de mudanças, com o nome de quem fez cada uma;",
          "**O idioma do app** e a data em que seu acesso foi criado;",
          "**Um código de notificação** do seu aparelho, usado para avisar sobre mudanças nas suas listas.",
        ],
        "Não escreva senhas, números de cartão ou outras informações sensíveis nas listas.",
      ] },
      { title: "2. Quem vê suas listas", body: [
        "Os membros de uma lista veem o conteúdo, o histórico e o nome dos outros membros. **Quem tiver o link, o código ou o QR code da lista pode entrar nela**, então compartilhe só com pessoas de confiança.",
        "Os membros podem adicionar, editar e remover itens. Os administradores podem remover membros.",
      ] },
      { title: "3. Anúncios (Google AdMob)", body: [
        "A versão gratuita exibe anúncios do Google AdMob. Para publicidade, análise e prevenção de fraudes, o Google **coleta e compartilha** automaticamente:",
        [
          "Endereço IP, que pode ser usado para estimar sua localização aproximada;",
          "Interações com o app e com os anúncios, como aberturas, toques e visualizações de vídeo;",
          "Informações de diagnóstico, como registros de falhas, tempo de abertura e uso de energia;",
          "Identificadores do aparelho e da conta, como o identificador de publicidade.",
        ],
        `Saiba mais em [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Estatísticas de uso e falhas (Firebase)", body: [
        "O app usa o **Firebase Analytics** e o **Firebase Crashlytics**, do Google, para entender quais recursos são usados e corrigir erros. Não enviamos a eles seu nome nem o conteúdo das suas listas. Os dados são:",
        [
          "Eventos de uso, como abrir o app, criar uma lista, concluir um item ou convidar alguém;",
          "Como você chegou ao app na Google Play, por exemplo por um convite;",
          "Compras do Premium, com produto e preço, sem dados de pagamento;",
          "Modelo do aparelho, versão do sistema, idioma e versão do app;",
          "País ou região aproximada, pelo endereço IP;",
          "Identificador de instalação e, quando disponível, o de publicidade;",
          "Em caso de falha, o registro técnico do erro.",
        ],
        `O processamento segue os [termos do Firebase](${FIREBASE}).`,
      ] },
      { title: "5. Suas escolhas", body: [
        "Onde a lei exige, como na Europa, o app pede seu consentimento antes de carregar anúncios. Anúncios, estatísticas de uso e relatórios de falhas só são ligados quando a resposta permite. Você pode mudar de ideia no menu do app, em **Privacidade de anúncios** (opção exibida onde se aplica).",
        "Em qualquer aparelho, você pode redefinir ou excluir o identificador de publicidade e desativar as notificações nas configurações do Android.",
      ] },
      { title: "6. Premium (Google Play)", body: [
        `O Premium é opcional e remove os anúncios. Compra, cobrança e cancelamento são feitos pelo **Google Play**. O app não recebe os dados do seu cartão e guarda o registro da compra no aparelho. Veja a [Política de Privacidade do Google](${GOOGLE}).`,
      ] },
      { title: "7. Permissões", body: [
        [
          "Câmera: só para ler o QR code de uma lista. O app não salva as imagens nem as envia aos nossos servidores;",
          "Notificações: para avisar sobre mudanças nas suas listas. É opcional;",
          "Internet: para sincronizar as listas, exibir anúncios e enviar as estatísticas acima;",
          "Identificador de publicidade: usado pelos anúncios e pelas estatísticas.",
        ],
      ] },
      { title: "8. Compartilhamento", body: [
        "**Não vendemos seus dados.** Eles são compartilhados com os membros das suas listas e com o Google, que fornece o banco de dados, as notificações, os anúncios, as estatísticas e as compras descritos aqui. Também podemos entregar dados quando a lei obrigar.",
        "O Google pode processar dados em outros países, incluindo os Estados Unidos.",
      ] },
      { title: "9. Segurança, retenção e exclusão", body: [
        "Os dados são criptografados em trânsito, e só os membros conseguem abrir uma lista.",
        "As listas ficam guardadas até serem excluídas no app. O identificador anônimo e o nome que você digitou continuam no servidor: como os usuários são anônimos, não temos como saber de quem são os dados nem excluí-los a pedido. Desinstalar o app **não apaga** o que está no servidor. Os dados nos serviços do Google são mantidos pelo prazo definido por esses serviços.",
        "Se o backup do Android estiver ligado, o Google pode guardar uma cópia dos dados do app na sua Conta do Google.",
        `Para ver o que você pode excluir e como, siga os passos em [jfcoder.com/ilst/excluir-dados](${DELETE}).`,
      ] },
      { title: "10. Crianças", body: ["O app não é direcionado a menores de 13 anos."] },
      { title: "11. Seus direitos e alterações", body: ["Leis como a LGPD e o GDPR dão direito de acesso, correção e exclusão de dados pessoais, de retirar o consentimento e de reclamar à autoridade de proteção de dados. Esta política pode ser atualizada; a data no topo indica a versão mais recente."] },
      { title: "12. Contato", body: [`JF Coder — dúvidas sobre privacidade: ${MAIL}.`] },
    ],
  },
  es: {
    title: "Política de Privacidad — Ilst",
    updatedLabel: "Última actualización",
    updated: "30 de diciembre de 2026",
    intro: "Ilst (la \"app\") es una aplicación de listas compartidas desarrollada por JF Coder. Esta política explica qué datos usa la app, quién los recibe y cómo eliminarlos.",
    sections: [
      { title: "1. Datos guardados para que las listas funcionen", body: [
        "Las listas se sincronizan entre las personas. Por eso, estos datos se envían a nuestra base de datos en el servicio **Firebase**, de Google:",
        [
          "**El nombre que indicas** en la app. Puede ser un apodo;",
          "**Un identificador de usuario anónimo**, creado automáticamente. La app no pide correo, teléfono ni contraseña;",
          "**Tus listas**: nombres, iconos, elementos, descripciones, cantidades, quién participa y el historial de cambios, con el nombre de quien hizo cada uno;",
          "**El idioma de la app** y la fecha en que se creó tu acceso;",
          "**Un código de notificación** de tu dispositivo, usado para avisarte de los cambios en tus listas.",
        ],
        "No escribas contraseñas, números de tarjeta ni otra información sensible en las listas.",
      ] },
      { title: "2. Quién ve tus listas", body: [
        "Los miembros de una lista ven su contenido, el historial y el nombre de los demás miembros. **Quien tenga el enlace, el código o el código QR de la lista puede unirse a ella**, así que compártelo solo con personas de confianza.",
        "Los miembros pueden añadir, editar y eliminar elementos. Los administradores pueden eliminar miembros.",
      ] },
      { title: "3. Anuncios (Google AdMob)", body: [
        "La versión gratuita muestra anuncios de Google AdMob. Para publicidad, análisis y prevención de fraudes, Google **recopila y comparte** automáticamente:",
        [
          "Dirección IP, que puede usarse para estimar tu ubicación aproximada;",
          "Interacciones con la app y los anuncios, como aperturas, toques y visualizaciones de vídeo;",
          "Información de diagnóstico, como registros de fallos, tiempo de apertura y uso de energía;",
          "Identificadores del dispositivo y de la cuenta, como el identificador de publicidad.",
        ],
        `Más información en [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Estadísticas de uso y fallos (Firebase)", body: [
        "La app usa **Firebase Analytics** y **Firebase Crashlytics**, de Google, para entender qué funciones se usan y corregir errores. No les enviamos tu nombre ni el contenido de tus listas. Los datos son:",
        [
          "Eventos de uso, como abrir la app, crear una lista, completar un elemento o invitar a alguien;",
          "Cómo llegaste a la app en Google Play, por ejemplo por una invitación;",
          "Compras de Premium, con producto y precio, sin datos de pago;",
          "Modelo del dispositivo, versión del sistema, idioma y versión de la app;",
          "País o región aproximada, por la dirección IP;",
          "Identificador de instalación y, cuando está disponible, el de publicidad;",
          "En caso de fallo, el registro técnico del error.",
        ],
        `El tratamiento sigue los [términos de Firebase](${FIREBASE}).`,
      ] },
      { title: "5. Tus opciones", body: [
        "Donde la ley lo exige, como en Europa, la app pide tu consentimiento antes de cargar anuncios. Los anuncios, las estadísticas de uso y los informes de fallos solo se activan cuando la respuesta lo permite. Puedes cambiar de opinión en el menú de la app, en **Privacidad de anuncios** (opción visible donde corresponde).",
        "En cualquier dispositivo, puedes restablecer o eliminar el identificador de publicidad y desactivar las notificaciones en los ajustes de Android.",
      ] },
      { title: "6. Premium (Google Play)", body: [
        `Premium es opcional y elimina los anuncios. La compra, el cobro y la cancelación los gestiona **Google Play**. La app no recibe los datos de tu tarjeta y guarda el registro de la compra en el dispositivo. Consulta la [Política de Privacidad de Google](${GOOGLE}).`,
      ] },
      { title: "7. Permisos", body: [
        [
          "Cámara: solo para leer el código QR de una lista. La app no guarda las imágenes ni las envía a nuestros servidores;",
          "Notificaciones: para avisarte de los cambios en tus listas. Es opcional;",
          "Internet: para sincronizar las listas, mostrar anuncios y enviar las estadísticas anteriores;",
          "Identificador de publicidad: usado por los anuncios y las estadísticas.",
        ],
      ] },
      { title: "8. Con quién se comparten", body: [
        "**No vendemos tus datos.** Se comparten con los miembros de tus listas y con Google, que proporciona la base de datos, las notificaciones, los anuncios, las estadísticas y las compras descritos aquí. También podemos entregar datos cuando la ley lo exija.",
        "Google puede tratar datos en otros países, incluidos los Estados Unidos.",
      ] },
      { title: "9. Seguridad, conservación y eliminación", body: [
        "Los datos se cifran en tránsito y solo los miembros pueden abrir una lista.",
        "Las listas se conservan hasta que se eliminen en la app. El identificador anónimo y el nombre que escribiste permanecen en el servidor: como los usuarios son anónimos, no podemos saber de quién son los datos ni eliminarlos a petición. Desinstalar la app **no borra** lo que está en el servidor. Los datos en los servicios de Google se conservan durante el plazo que definan esos servicios.",
        "Si la copia de seguridad de Android está activada, Google puede guardar una copia de los datos de la app en tu Cuenta de Google.",
        `Para ver qué puedes eliminar y cómo, sigue los pasos en [jfcoder.com/ilst/excluir-dados](${DELETE}).`,
      ] },
      { title: "10. Menores", body: ["La app no está dirigida a menores de 13 años."] },
      { title: "11. Tus derechos y cambios", body: ["Leyes como el RGPD y la LGPD de Brasil te dan derecho a acceder, corregir y eliminar tus datos personales, a retirar el consentimiento y a reclamar ante la autoridad de protección de datos. Esta política puede actualizarse; la fecha de arriba indica la versión más reciente."] },
      { title: "12. Contacto", body: [`JF Coder — dudas sobre privacidad: ${MAIL}.`] },
    ],
  },
};
