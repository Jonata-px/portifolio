// Política de privacidade do GoalFlow. Texto com **negrito** e
// [rótulo](endereço). Mantenha as seções iguais em todos os idiomas.
import type { Policy } from "../../Rodou/Privacity/content";

const ADS = "https://policies.google.com/technologies/ads";
const GOOGLE = "https://policies.google.com/privacy";
const FIREBASE = "https://firebase.google.com/support/privacy";
const MAIL = "**contato@jfcoder.com**";

export const languages: Record<string, { label: string; htmlLang: string }> = {
  en: { label: "English", htmlLang: "en" },
  pt: { label: "Português", htmlLang: "pt-BR" },
  es: { label: "Español", htmlLang: "es" },
};

export const policies: Record<string, Policy> = {
  en: {
    title: "Privacy Policy — GoalFlow",
    updatedLabel: "Last updated",
    updated: "December 30, 2026",
    intro: "GoalFlow (the \"app\", formerly called Goal Builder and Targets) is developed by JF Coder. This policy explains which data the app uses and how.",
    sections: [
      { title: "1. Data you enter", body: [
        "Goals, tasks, notes, signatures, progress and preferences are **stored on your device**. The app has no sign-up or login and does not send this content to the developer's servers.",
        "If Android backup is turned on, Google may keep a copy of the app's data in your Google Account. You control this in Android settings.",
      ] },
      { title: "2. Backup file", body: [
        "When you make a **backup**, the app creates a file with your goals and opens the share screen. You choose the destination, which follows that service's own privacy policy. The developer has no access to this file. When you restore a backup, the file is read on the device itself.",
      ] },
      { title: "3. Ads (Google AdMob)", body: [
        "The free version shows Google AdMob ads. For advertising, analytics and fraud prevention, Google automatically **collects and shares**:",
        ["IP address, which can be used to estimate your approximate location;", "Interactions with the app and the ads, such as app launches, taps and video views;", "Diagnostic information, such as crash logs, launch time and energy usage;", "Device and account identifiers, such as the advertising ID."],
        `Learn more at [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Your ad choices", body: [
        "Where the law requires it, as in Europe, the app asks for your consent before loading ads. You can change your choice in the app's **settings**, in the ad privacy option (shown where it applies).",
        "On any device, you can reset or delete the advertising ID in Android settings.",
      ] },
      { title: "5. Usage statistics (Firebase Analytics)", body: [
        "The app uses Google's **Firebase Analytics** to understand which features are used. It **does not receive** the text of your goals, tasks, notes or signatures. The data is:",
        ["Usage events, such as opening the app, creating a goal, checking off a task or completing a goal, and the number of days in your streak;", "Device model, operating system version, language and app version;", "Approximate country or region, from the IP address;", "An installation ID and, when available, the advertising ID."],
        `The data is not sold. Processing follows the [Firebase terms](${FIREBASE}).`,
      ] },
      { title: "6. Premium subscription (Google Play)", body: [
        `Premium is optional and removes the ads. Purchase, billing, renewal and cancellation are handled by **Google Play**. The app does not receive your payment data and only stores the subscription status on the device. See the [Google Privacy Policy](${GOOGLE}).`,
      ] },
      { title: "7. Permissions", body: [
        ["Notifications and alarms: to show task reminders at the time you choose. They are scheduled on the device itself and are optional;", "Start with the device: to schedule the reminders again after a restart;", "Internet: for ads, usage statistics and the subscription."],
      ] },
      { title: "8. Security, retention and deletion", body: [
        "Data sent to Google by the services above is encrypted in transit and kept for as long as those services define.",
        "To delete your goals, remove them in the app, clear the app's data or uninstall it. Remember to delete any backup file you saved elsewhere.",
        "Usage data is not linked to your name or email, so we cannot locate the data of a specific person. To stop collection, uninstall the app. You can also reset or delete the advertising ID in Android settings. If you have questions, write to the email in section 11.",
      ] },
      { title: "9. Children", body: ["The app is not directed at children under 13."] },
      { title: "10. Your rights and changes", body: ["Laws such as the GDPR and Brazil's LGPD give you the right to access, correct and erase personal data, and to complain to a data protection authority. This policy may be updated; the date at the top shows the latest version."] },
      { title: "11. Contact", body: [`Privacy questions: ${MAIL}.`] },
    ],
  },
  pt: {
    title: "Política de Privacidade — GoalFlow",
    updatedLabel: "Última atualização",
    updated: "30 de dezembro de 2026",
    intro: "O GoalFlow (\"app\", antes chamado Goal Builder e Targets) é desenvolvido pela JF Coder. Esta política explica quais dados o app usa e como.",
    sections: [
      { title: "1. Dados que você registra", body: [
        "Metas, tarefas, anotações, assinaturas, progresso e preferências ficam **armazenados no seu aparelho**. O app não tem cadastro nem login e não envia esse conteúdo para servidores do desenvolvedor.",
        "Se o backup do Android estiver ligado, o Google pode guardar uma cópia dos dados do app na sua Conta do Google. Você controla isso nas configurações do Android.",
      ] },
      { title: "2. Arquivo de backup", body: [
        "Quando você faz um **backup**, o app gera um arquivo com as suas metas e abre a tela de compartilhamento. Você escolhe o destino, que segue a política de privacidade daquele serviço. O desenvolvedor não tem acesso a esse arquivo. Ao restaurar um backup, o arquivo é lido no próprio aparelho.",
      ] },
      { title: "3. Anúncios (Google AdMob)", body: [
        "A versão gratuita exibe anúncios do Google AdMob. Para publicidade, análise e prevenção de fraudes, o Google **coleta e compartilha** automaticamente:",
        ["Endereço IP, que pode ser usado para estimar sua localização aproximada;", "Interações com o app e com os anúncios, como aberturas, toques e visualizações de vídeo;", "Informações de diagnóstico, como registros de falhas, tempo de abertura e uso de energia;", "Identificadores do aparelho e da conta, como o identificador de publicidade."],
        `Saiba mais em [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Suas escolhas sobre anúncios", body: [
        "Onde a lei exige, como na Europa, o app pede seu consentimento antes de carregar anúncios. Você pode mudar sua escolha nas **configurações** do app, na opção de privacidade de anúncios (exibida onde se aplica).",
        "Em qualquer aparelho, você pode redefinir ou excluir o identificador de publicidade nas configurações do Android.",
      ] },
      { title: "5. Estatísticas de uso (Firebase Analytics)", body: [
        "O app usa o **Firebase Analytics**, do Google, para entender quais recursos são usados. Ele **não recebe** o texto das suas metas, tarefas, anotações ou assinaturas. Os dados são:",
        ["Eventos de uso, como abrir o app, criar uma meta, marcar uma tarefa ou concluir uma meta, e a quantidade de dias da sua sequência;", "Modelo do aparelho, versão do sistema, idioma e versão do app;", "País ou região aproximada, pelo endereço IP;", "Identificador de instalação e, quando disponível, o de publicidade."],
        `Os dados não são vendidos. O processamento segue os [termos do Firebase](${FIREBASE}).`,
      ] },
      { title: "6. Assinatura Premium (Google Play)", body: [
        `O Premium é opcional e remove os anúncios. Compra, cobrança, renovação e cancelamento são feitos pelo **Google Play**. O app não recebe seus dados de pagamento e guarda no aparelho apenas a situação da assinatura. Veja a [Política de Privacidade do Google](${GOOGLE}).`,
      ] },
      { title: "7. Permissões", body: [
        ["Notificações e alarmes: para mostrar os lembretes das tarefas no horário que você escolher. São agendados no próprio aparelho e são opcionais;", "Iniciar com o aparelho: para reagendar os lembretes depois de reiniciar;", "Internet: para anúncios, estatísticas de uso e assinatura."],
      ] },
      { title: "8. Segurança, retenção e exclusão", body: [
        "Os dados enviados ao Google pelos serviços acima são criptografados em trânsito e mantidos pelo prazo definido por esses serviços.",
        "Para excluir suas metas, apague-as no app, limpe os dados do app ou desinstale-o. Lembre-se de apagar os arquivos de backup que você salvou em outros lugares.",
        "Os dados de uso não são ligados ao seu nome ou e-mail, por isso não conseguimos localizar os de uma pessoa específica. Para interromper a coleta, desinstale o app. Você também pode redefinir ou excluir o identificador de publicidade nas configurações do Android. Em caso de dúvida, escreva para o e-mail da seção 11.",
      ] },
      { title: "9. Crianças", body: ["O app não é direcionado a menores de 13 anos."] },
      { title: "10. Seus direitos e alterações", body: ["Leis como a LGPD e o GDPR dão direito de acesso, correção e exclusão de dados pessoais, e de reclamar à autoridade de proteção de dados. Esta política pode ser atualizada; a data no topo indica a versão mais recente."] },
      { title: "11. Contato", body: [`Dúvidas sobre privacidade: ${MAIL}.`] },
    ],
  },
  es: {
    title: "Política de Privacidad — GoalFlow",
    updatedLabel: "Última actualización",
    updated: "30 de diciembre de 2026",
    intro: "GoalFlow (la \"app\", antes llamada Goal Builder y Targets) es desarrollada por JF Coder. Esta política explica qué datos usa la app y cómo.",
    sections: [
      { title: "1. Datos que registras", body: [
        "Las metas, tareas, notas, firmas, el progreso y las preferencias se **guardan en tu dispositivo**. La app no tiene registro ni inicio de sesión y no envía este contenido a servidores del desarrollador.",
        "Si la copia de seguridad de Android está activada, Google puede guardar una copia de los datos de la app en tu Cuenta de Google. Lo controlas en los ajustes de Android.",
      ] },
      { title: "2. Archivo de copia de seguridad", body: [
        "Cuando haces una **copia de seguridad**, la app genera un archivo con tus metas y abre la pantalla para compartir. Tú eliges el destino, que sigue la política de privacidad de ese servicio. El desarrollador no tiene acceso a ese archivo. Al restaurar una copia, el archivo se lee en el propio dispositivo.",
      ] },
      { title: "3. Anuncios (Google AdMob)", body: [
        "La versión gratuita muestra anuncios de Google AdMob. Con fines de publicidad, análisis y prevención de fraudes, Google **recopila y comparte** automáticamente:",
        ["Dirección IP, que puede usarse para estimar tu ubicación aproximada;", "Interacciones con la app y los anuncios, como aperturas, toques y visualizaciones de video;", "Información de diagnóstico, como registros de fallos, tiempo de inicio y uso de energía;", "Identificadores del dispositivo y de la cuenta, como el identificador de publicidad."],
        `Más información en [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Tus opciones de anuncios", body: [
        "Donde la ley lo exige, como en Europa, la app pide tu consentimiento antes de cargar anuncios. Puedes cambiar tu elección en los **ajustes** de la app, en la opción de privacidad de anuncios (visible donde corresponda).",
        "En cualquier dispositivo, puedes restablecer o eliminar el identificador de publicidad en los ajustes de Android.",
      ] },
      { title: "5. Estadísticas de uso (Firebase Analytics)", body: [
        "La app usa **Firebase Analytics**, de Google, para entender qué funciones se usan. **No recibe** el texto de tus metas, tareas, notas o firmas. Los datos son:",
        ["Eventos de uso, como abrir la app, crear una meta, marcar una tarea o completar una meta, y la cantidad de días de tu racha;", "Modelo del dispositivo, versión del sistema, idioma y versión de la app;", "País o región aproximada, por la dirección IP;", "Identificador de instalación y, cuando esté disponible, el de publicidad."],
        `Los datos no se venden. El tratamiento sigue los [términos de Firebase](${FIREBASE}).`,
      ] },
      { title: "6. Suscripción Premium (Google Play)", body: [
        `Premium es opcional y elimina los anuncios. La compra, el cobro, la renovación y la cancelación los gestiona **Google Play**. La app no recibe tus datos de pago y solo guarda en el dispositivo el estado de la suscripción. Consulta la [Política de Privacidad de Google](${GOOGLE}).`,
      ] },
      { title: "7. Permisos", body: [
        ["Notificaciones y alarmas: para mostrar los recordatorios de tareas a la hora que elijas. Se programan en el propio dispositivo y son opcionales;", "Iniciar con el dispositivo: para volver a programar los recordatorios después de reiniciar;", "Internet: para anuncios, estadísticas de uso y la suscripción."],
      ] },
      { title: "8. Seguridad, conservación y eliminación", body: [
        "Los datos que los servicios anteriores envían a Google se cifran en tránsito y se conservan durante el plazo que definen esos servicios.",
        "Para eliminar tus metas, bórralas en la app, borra los datos de la app o desinstálala. Recuerda borrar las copias de seguridad que hayas guardado en otros lugares.",
        "Los datos de uso no están vinculados a tu nombre ni a tu correo, por lo que no podemos localizar los de una persona concreta. Para detener la recopilación, desinstala la app. También puedes restablecer o eliminar el identificador de publicidad en los ajustes de Android. Si tienes dudas, escribe al correo de la sección 11.",
      ] },
      { title: "9. Menores", body: ["La app no está dirigida a menores de 13 años."] },
      { title: "10. Tus derechos y cambios", body: ["Leyes como el RGPD y la LGPD de Brasil te dan derecho a acceder, corregir y eliminar tus datos personales, y a reclamar ante una autoridad de protección de datos. Esta política puede actualizarse; la fecha al inicio indica la versión más reciente."] },
      { title: "11. Contacto", body: [`Dudas sobre privacidad: ${MAIL}.`] },
    ],
  },
};
