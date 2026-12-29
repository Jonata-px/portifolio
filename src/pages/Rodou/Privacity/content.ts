// Política de privacidade do Rodou em cada idioma do app.
// Texto com **negrito** e [rótulo](endereço). Mantenha as seções iguais em todos.
export type Section = { title: string; body: (string | string[])[] };
export type Policy = { title: string; updatedLabel: string; updated: string; intro: string; sections: Section[] };

const ADS = "https://policies.google.com/technologies/ads";
const GOOGLE = "https://policies.google.com/privacy";
const FIREBASE = "https://firebase.google.com/support/privacy";
const MAIL = "**contato@jfcoder.com**";

export const policies: Record<string, Policy> = {
  pt: {
    title: "Política de Privacidade — Rodou",
    updatedLabel: "Última atualização",
    updated: "28 de dezembro de 2026",
    intro: "O Rodou (\"app\") é desenvolvido pela JF Coder. Esta política explica quais dados o app usa e como. Ao usar o aplicativo, você concorda com esta política.",
    sections: [
      { title: "1. Dados que você registra", body: [
        "Veículos, abastecimentos, recargas, gastos, lembretes, ganhos, fotos de recibos e preferências ficam **armazenados no seu aparelho**. O app não tem cadastro nem login e não envia esses dados para servidores do desenvolvedor.",
        "**Fotos de recibos:** o app só recebe a foto que você tira ou escolhe, e guarda uma cópia na pasta privada dele. Ela é apagada quando você a remove ou exclui o registro. Se você excluir o veículo inteiro, a limpeza acontece em uma próxima abertura do app.",
        "**Importação:** o arquivo CSV ou Excel que você escolhe é lido no próprio aparelho.",
        "Se o backup do Android estiver ligado no aparelho, o Google pode guardar uma cópia dos dados do app (sem as fotos) na sua Conta do Google. Você controla isso nas configurações do Android.",
        "Você pode apagar os dados a qualquer momento excluindo os registros ou desinstalando o app.",
      ] },
      { title: "2. Backup e exportação", body: [
        "Quando você exporta um **backup** (que inclui as fotos de recibos) ou um **relatório**, o app gera um arquivo e abre a tela de compartilhamento do Android. O destino é escolhido por você e segue a política de privacidade daquele serviço. O desenvolvedor não tem acesso a esses arquivos.",
      ] },
      { title: "3. Anúncios (Google AdMob)", body: [
        "O app exibe anúncios do Google AdMob. Para exibir, medir e personalizar anúncios e prevenir fraudes, o Google pode coletar:",
        ["Identificador de publicidade;", "Endereço IP aproximado;", "Modelo do aparelho e informações técnicas;", "Interações com os anúncios."],
        `Saiba mais em [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Consentimento", body: [
        "Onde a lei exige, como na Europa, o app pede seu consentimento antes de carregar anúncios. Nesses países, as **estatísticas de uso** (seção 6) só são ligadas se você aceitar.",
        "Você pode mudar de ideia em **Ajustes → Privacidade dos anúncios** (quando disponível) e redefinir ou desativar o identificador de publicidade nas configurações do Android.",
      ] },
      { title: "5. Assinatura Premium (Google Play)", body: [
        `O Rodou Premium é opcional e remove os anúncios. Compra, cobrança, renovação e cancelamento são feitos pelo **Google Play**; o Rodou não recebe seus dados de pagamento e guarda no aparelho apenas se a assinatura está ativa. Veja a [Política de Privacidade do Google](${GOOGLE}).`,
        "Com a assinatura ativa, o app não carrega anúncios. Ele só consulta o serviço de consentimento do Google para saber se pode ligar as estatísticas de uso.",
      ] },
      { title: "6. Estatísticas de uso e falhas (Firebase)", body: [
        "O app usa o **Firebase Analytics** e o **Firebase Crashlytics**, do Google. Eles **não recebem** os veículos, valores, ganhos, fotos ou qualquer outro conteúdo que você registra. Os dados são:",
        ["Eventos de uso, como abrir o app, telas acessadas e recursos usados;", "Modelo do aparelho, versão do Android, idioma e versão do app;", "País ou região aproximada, pelo endereço IP;", "Identificador de instalação e, quando disponível, o de publicidade;", "Em caso de falha, o registro técnico do erro."],
        `Os relatórios de falhas servem para corrigir erros e funcionam independentemente das estatísticas. Os dados não são vendidos nem usados para identificar você. O processamento segue os [termos do Firebase](${FIREBASE}). Para pedir informações ou a exclusão, escreva para o e-mail da seção 11.`,
      ] },
      { title: "7. Notificações", body: ["Os lembretes são agendados no próprio aparelho. Você pode desativá-los nas configurações do Android."] },
      { title: "8. Sugestões e problemas", body: ["O botão **Sugestões e problemas** abre jfcoder.com/feedback no navegador, com o nome do app, o idioma, a versão e o sistema no endereço. A mensagem só é enviada se você preencher e enviar o formulário."] },
      { title: "9. Crianças", body: ["O app não é direcionado a menores de 13 anos."] },
      { title: "10. Seus direitos e alterações", body: ["Você pode ver, editar, exportar e excluir seus dados no próprio app. Leis como a LGPD e o GDPR também dão direito de acesso, correção e exclusão dos dados tratados pelos serviços acima, e de reclamar à autoridade de proteção de dados. Esta política pode ser atualizada; a data no topo indica a versão mais recente."] },
      { title: "11. Contato", body: [`Dúvidas sobre privacidade: ${MAIL}.`] },
    ],
  },
  en: {
    title: "Privacy Policy — Rodou",
    updatedLabel: "Last updated",
    updated: "December 28, 2026",
    intro: "Rodou (the \"app\") is developed by JF Coder. This policy explains which data the app uses and how. By using the app, you agree to this policy.",
    sections: [
      { title: "1. Data you enter", body: [
        "Vehicles, fill-ups, charges, expenses, reminders, earnings, receipt photos and preferences are **stored on your device**. The app has no sign-up or login and does not send this data to the developer's servers.",
        "**Receipt photos:** the app only receives the photo you take or choose, and keeps a copy in its private folder. It is deleted when you remove it or delete the record. If you delete a whole vehicle, the cleanup happens the next times you open the app.",
        "**Import:** the CSV or Excel file you choose is read on the device itself.",
        "If Android backup is turned on, Google may keep a copy of the app's data (without the photos) in your Google Account. You control this in Android settings.",
        "You can erase the data at any time by deleting the records or uninstalling the app.",
      ] },
      { title: "2. Backup and export", body: [
        "When you export a **backup** (which includes receipt photos) or a **report**, the app creates a file and opens the Android share screen. You choose the destination, which follows that service's privacy policy. The developer has no access to these files.",
      ] },
      { title: "3. Ads (Google AdMob)", body: [
        "The app shows Google AdMob ads. To show, measure and personalize ads and prevent fraud, Google may collect:",
        ["Advertising ID;", "Approximate IP address;", "Device model and technical information;", "Interactions with ads."],
        `Learn more at [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Consent", body: [
        "Where the law requires it, as in Europe, the app asks for your consent before loading ads. In those countries, **usage statistics** (section 6) are only turned on if you accept.",
        "You can change your mind in **Settings → Ad privacy** (when available) and reset or turn off the advertising ID in Android settings.",
      ] },
      { title: "5. Premium subscription (Google Play)", body: [
        `Rodou Premium is optional and removes ads. Purchase, billing, renewal and cancellation are handled by **Google Play**; Rodou does not receive your payment data and only stores on the device whether the subscription is active. See the [Google Privacy Policy](${GOOGLE}).`,
        "While the subscription is active, the app does not load ads. It only checks Google's consent service to know whether usage statistics may be turned on.",
      ] },
      { title: "6. Usage statistics and crashes (Firebase)", body: [
        "The app uses Google's **Firebase Analytics** and **Firebase Crashlytics**. They **do not receive** the vehicles, amounts, earnings, photos or any other content you enter. The data is:",
        ["Usage events, such as opening the app, screens viewed and features used;", "Device model, Android version, language and app version;", "Approximate country or region, from the IP address;", "An installation ID and, when available, the advertising ID;", "If the app crashes, the technical error record."],
        `Crash reports are used to fix errors and work independently of the statistics. The data is not sold or used to identify you. Processing follows the [Firebase terms](${FIREBASE}). To request information or deletion, write to the email in section 11.`,
      ] },
      { title: "7. Notifications", body: ["Reminders are scheduled on the device itself. You can turn them off in Android settings."] },
      { title: "8. Feedback and bug reports", body: ["The **Feedback and bug reports** button opens jfcoder.com/feedback in the browser, with the app name, language, version and system in the address. The message is only sent if you fill in and submit the form."] },
      { title: "9. Children", body: ["The app is not directed at children under 13."] },
      { title: "10. Your rights and changes", body: ["You can view, edit, export and delete your data in the app itself. Laws such as the GDPR also give you the right to access, correct and erase data processed by the services above, and to complain to a data protection authority. This policy may be updated; the date at the top shows the latest version."] },
      { title: "11. Contact", body: [`Privacy questions: ${MAIL}.`] },
    ],
  },
  es: {
    title: "Política de Privacidad — Rodou",
    updatedLabel: "Última actualización",
    updated: "28 de diciembre de 2026",
    intro: "Rodou (la \"app\") es desarrollada por JF Coder. Esta política explica qué datos usa la app y cómo. Al usar la app, aceptas esta política.",
    sections: [
      { title: "1. Datos que registras", body: [
        "Los vehículos, cargas de combustible, recargas, gastos, recordatorios, ganancias, fotos de recibos y preferencias se **guardan en tu dispositivo**. La app no tiene registro ni inicio de sesión y no envía estos datos a servidores del desarrollador.",
        "**Fotos de recibos:** la app solo recibe la foto que tomas o eliges, y guarda una copia en su carpeta privada. Se borra cuando la quitas o eliminas el registro. Si eliminas un vehículo completo, la limpieza ocurre en una próxima apertura de la app.",
        "**Importación:** el archivo CSV o Excel que eliges se lee en el propio dispositivo.",
        "Si la copia de seguridad de Android está activada, Google puede guardar una copia de los datos de la app (sin las fotos) en tu Cuenta de Google. Lo controlas en los ajustes de Android.",
        "Puedes borrar los datos en cualquier momento eliminando los registros o desinstalando la app.",
      ] },
      { title: "2. Copia de seguridad y exportación", body: [
        "Cuando exportas una **copia de seguridad** (que incluye las fotos de recibos) o un **informe**, la app genera un archivo y abre la pantalla para compartir de Android. Tú eliges el destino, que sigue la política de privacidad de ese servicio. El desarrollador no tiene acceso a esos archivos.",
      ] },
      { title: "3. Anuncios (Google AdMob)", body: [
        "La app muestra anuncios de Google AdMob. Para mostrar, medir y personalizar anuncios y prevenir fraudes, Google puede recopilar:",
        ["Identificador de publicidad;", "Dirección IP aproximada;", "Modelo del dispositivo e información técnica;", "Interacciones con los anuncios."],
        `Más información en [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Consentimiento", body: [
        "Donde la ley lo exige, como en Europa, la app pide tu consentimiento antes de cargar anuncios. En esos países, las **estadísticas de uso** (sección 6) solo se activan si aceptas.",
        "Puedes cambiar de opinión en **Ajustes → Privacidad de los anuncios** (cuando esté disponible) y restablecer o desactivar el identificador de publicidad en los ajustes de Android.",
      ] },
      { title: "5. Suscripción Premium (Google Play)", body: [
        `Rodou Premium es opcional y quita los anuncios. La compra, el cobro, la renovación y la cancelación los gestiona **Google Play**; Rodou no recibe tus datos de pago y solo guarda en el dispositivo si la suscripción está activa. Consulta la [Política de Privacidad de Google](${GOOGLE}).`,
        "Con la suscripción activa, la app no carga anuncios. Solo consulta el servicio de consentimiento de Google para saber si puede activar las estadísticas de uso.",
      ] },
      { title: "6. Estadísticas de uso y fallos (Firebase)", body: [
        "La app usa **Firebase Analytics** y **Firebase Crashlytics**, de Google. **No reciben** los vehículos, importes, ganancias, fotos ni ningún otro contenido que registres. Los datos son:",
        ["Eventos de uso, como abrir la app, pantallas vistas y funciones usadas;", "Modelo del dispositivo, versión de Android, idioma y versión de la app;", "País o región aproximada, según la dirección IP;", "Identificador de instalación y, cuando esté disponible, el de publicidad;", "Si la app falla, el registro técnico del error."],
        `Los informes de fallos sirven para corregir errores y funcionan con independencia de las estadísticas. Los datos no se venden ni se usan para identificarte. El tratamiento sigue los [términos de Firebase](${FIREBASE}). Para pedir información o la eliminación, escribe al correo de la sección 11.`,
      ] },
      { title: "7. Notificaciones", body: ["Los recordatorios se programan en el propio dispositivo. Puedes desactivarlos en los ajustes de Android."] },
      { title: "8. Sugerencias y problemas", body: ["El botón **Sugerencias y problemas** abre jfcoder.com/feedback en el navegador, con el nombre de la app, el idioma, la versión y el sistema en la dirección. El mensaje solo se envía si rellenas y envías el formulario."] },
      { title: "9. Menores", body: ["La app no está dirigida a menores de 13 años."] },
      { title: "10. Tus derechos y cambios", body: ["Puedes ver, editar, exportar y eliminar tus datos en la propia app. Leyes como el RGPD también te dan derecho a acceder, corregir y eliminar los datos tratados por los servicios anteriores, y a reclamar ante la autoridad de protección de datos. Esta política puede actualizarse; la fecha de arriba indica la versión más reciente."] },
      { title: "11. Contacto", body: [`Dudas sobre privacidad: ${MAIL}.`] },
    ],
  },
  fr: {
    title: "Politique de confidentialité — Rodou",
    updatedLabel: "Dernière mise à jour",
    updated: "28 décembre 2026",
    intro: "Rodou (l'« appli ») est développée par JF Coder. Cette politique explique quelles données l'appli utilise et comment. En utilisant l'appli, vous acceptez cette politique.",
    sections: [
      { title: "1. Données que vous saisissez", body: [
        "Les véhicules, pleins, recharges, dépenses, rappels, gains, photos de reçus et préférences sont **enregistrés sur votre appareil**. L'appli n'a ni inscription ni connexion et n'envoie pas ces données aux serveurs du développeur.",
        "**Photos de reçus :** l'appli ne reçoit que la photo que vous prenez ou choisissez, et en garde une copie dans son dossier privé. Elle est effacée lorsque vous la retirez ou supprimez l'enregistrement. Si vous supprimez un véhicule entier, le nettoyage a lieu lors d'une ouverture suivante de l'appli.",
        "**Importation :** le fichier CSV ou Excel que vous choisissez est lu sur l'appareil lui-même.",
        "Si la sauvegarde Android est activée, Google peut conserver une copie des données de l'appli (sans les photos) dans votre compte Google. Vous contrôlez cela dans les paramètres Android.",
        "Vous pouvez effacer les données à tout moment en supprimant les enregistrements ou en désinstallant l'appli.",
      ] },
      { title: "2. Sauvegarde et exportation", body: [
        "Lorsque vous exportez une **sauvegarde** (qui inclut les photos de reçus) ou un **rapport**, l'appli crée un fichier et ouvre l'écran de partage d'Android. Vous choisissez la destination, soumise à la politique de confidentialité de ce service. Le développeur n'a pas accès à ces fichiers.",
      ] },
      { title: "3. Publicités (Google AdMob)", body: [
        "L'appli affiche des publicités Google AdMob. Pour afficher, mesurer et personnaliser les publicités et prévenir la fraude, Google peut collecter :",
        ["L'identifiant publicitaire ;", "L'adresse IP approximative ;", "Le modèle de l'appareil et des informations techniques ;", "Les interactions avec les publicités."],
        `En savoir plus : [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Consentement", body: [
        "Là où la loi l'exige, comme en Europe, l'appli demande votre consentement avant de charger des publicités. Dans ces pays, les **statistiques d'utilisation** (section 6) ne sont activées que si vous acceptez.",
        "Vous pouvez changer d'avis dans les **paramètres de l'appli**, rubrique sur la confidentialité des annonces (si disponible), et réinitialiser ou désactiver l'identifiant publicitaire dans les paramètres Android.",
      ] },
      { title: "5. Abonnement Premium (Google Play)", body: [
        `Rodou Premium est facultatif et supprime les publicités. L'achat, la facturation, le renouvellement et la résiliation sont gérés par **Google Play** ; Rodou ne reçoit pas vos données de paiement et enregistre seulement sur l'appareil si l'abonnement est actif. Voir les [Règles de confidentialité de Google](${GOOGLE}).`,
        "Lorsque l'abonnement est actif, l'appli ne charge pas de publicités. Elle consulte seulement le service de consentement de Google pour savoir si les statistiques d'utilisation peuvent être activées.",
      ] },
      { title: "6. Statistiques d'utilisation et plantages (Firebase)", body: [
        "L'appli utilise **Firebase Analytics** et **Firebase Crashlytics**, de Google. Ils **ne reçoivent pas** les véhicules, montants, gains, photos ni aucun autre contenu que vous saisissez. Les données sont :",
        ["Des événements d'utilisation, comme l'ouverture de l'appli, les écrans vus et les fonctions utilisées ;", "Le modèle de l'appareil, la version d'Android, la langue et la version de l'appli ;", "Le pays ou la région approximative, d'après l'adresse IP ;", "Un identifiant d'installation et, si disponible, l'identifiant publicitaire ;", "En cas de plantage, le rapport technique de l'erreur."],
        `Les rapports de plantage servent à corriger les erreurs et fonctionnent indépendamment des statistiques. Les données ne sont ni vendues ni utilisées pour vous identifier. Le traitement suit les [conditions de Firebase](${FIREBASE}). Pour demander des informations ou la suppression, écrivez à l'adresse de la section 11.`,
      ] },
      { title: "7. Notifications", body: ["Les rappels sont programmés sur l'appareil lui-même. Vous pouvez les désactiver dans les paramètres Android."] },
      { title: "8. Suggestions et problèmes", body: ["Le bouton **Suggestions et problèmes** ouvre jfcoder.com/feedback dans le navigateur, avec le nom de l'appli, la langue, la version et le système dans l'adresse. Le message n'est envoyé que si vous remplissez et envoyez le formulaire."] },
      { title: "9. Enfants", body: ["L'appli ne s'adresse pas aux enfants de moins de 13 ans."] },
      { title: "10. Vos droits et modifications", body: ["Vous pouvez consulter, modifier, exporter et supprimer vos données dans l'appli. Des lois comme le RGPD vous donnent aussi le droit d'accéder aux données traitées par les services ci-dessus, de les corriger et de les effacer, et de saisir une autorité de protection des données. Cette politique peut être mise à jour ; la date en haut indique la dernière version."] },
      { title: "11. Contact", body: [`Questions sur la confidentialité : ${MAIL}.`] },
    ],
  },
  de: {
    title: "Datenschutzerklärung — Rodou",
    updatedLabel: "Letzte Aktualisierung",
    updated: "28. Dezember 2026",
    intro: "Rodou (die „App“) wird von JF Coder entwickelt. Diese Erklärung beschreibt, welche Daten die App nutzt und wie. Mit der Nutzung der App stimmst du dieser Erklärung zu.",
    sections: [
      { title: "1. Daten, die du eingibst", body: [
        "Fahrzeuge, Tankvorgänge, Ladevorgänge, Ausgaben, Erinnerungen, Einnahmen, Belegfotos und Einstellungen werden **auf deinem Gerät gespeichert**. Die App hat keine Registrierung und keine Anmeldung und sendet diese Daten nicht an Server des Entwicklers.",
        "**Belegfotos:** Die App erhält nur das Foto, das du aufnimmst oder auswählst, und legt eine Kopie in ihrem privaten Ordner ab. Es wird gelöscht, wenn du es entfernst oder den Eintrag löschst. Löschst du ein ganzes Fahrzeug, erfolgt die Bereinigung bei einem der nächsten Starts der App.",
        "**Import:** Die ausgewählte CSV- oder Excel-Datei wird direkt auf dem Gerät gelesen.",
        "Ist die Android-Sicherung aktiviert, kann Google eine Kopie der App-Daten (ohne Fotos) in deinem Google-Konto speichern. Das steuerst du in den Android-Einstellungen.",
        "Du kannst die Daten jederzeit löschen, indem du die Einträge löschst oder die App deinstallierst.",
      ] },
      { title: "2. Sicherung und Export", body: [
        "Wenn du eine **Sicherung** (einschließlich Belegfotos) oder einen **Bericht** exportierst, erstellt die App eine Datei und öffnet das Teilen-Menü von Android. Du wählst das Ziel; dort gilt die Datenschutzerklärung des jeweiligen Dienstes. Der Entwickler hat keinen Zugriff auf diese Dateien.",
      ] },
      { title: "3. Werbung (Google AdMob)", body: [
        "Die App zeigt Werbung von Google AdMob. Um Werbung anzuzeigen, zu messen und zu personalisieren und Betrug zu verhindern, kann Google Folgendes erheben:",
        ["Werbe-ID;", "Ungefähre IP-Adresse;", "Gerätemodell und technische Informationen;", "Interaktionen mit Anzeigen."],
        `Mehr dazu: [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Einwilligung", body: [
        "Wo das Gesetz es verlangt, etwa in Europa, bittet die App um deine Einwilligung, bevor Werbung geladen wird. In diesen Ländern werden **Nutzungsstatistiken** (Abschnitt 6) nur eingeschaltet, wenn du zustimmst.",
        "Du kannst deine Entscheidung in den **Einstellungen der App** beim Punkt zum Datenschutz der Werbung ändern (falls verfügbar) und die Werbe-ID in den Android-Einstellungen zurücksetzen oder deaktivieren.",
      ] },
      { title: "5. Premium-Abo (Google Play)", body: [
        `Rodou Premium ist optional und entfernt die Werbung. Kauf, Abrechnung, Verlängerung und Kündigung laufen über **Google Play**; Rodou erhält keine Zahlungsdaten und speichert auf dem Gerät nur, ob das Abo aktiv ist. Siehe die [Datenschutzerklärung von Google](${GOOGLE}).`,
        "Bei aktivem Abo lädt die App keine Werbung. Sie fragt nur den Einwilligungsdienst von Google ab, um zu wissen, ob Nutzungsstatistiken eingeschaltet werden dürfen.",
      ] },
      { title: "6. Nutzungsstatistiken und Abstürze (Firebase)", body: [
        "Die App nutzt **Firebase Analytics** und **Firebase Crashlytics** von Google. Diese **erhalten keine** Fahrzeuge, Beträge, Einnahmen, Fotos oder andere von dir eingegebene Inhalte. Die Daten sind:",
        ["Nutzungsereignisse wie App-Start, aufgerufene Bildschirme und genutzte Funktionen;", "Gerätemodell, Android-Version, Sprache und App-Version;", "Ungefähres Land oder Region anhand der IP-Adresse;", "Eine Installations-ID und, falls verfügbar, die Werbe-ID;", "Bei einem Absturz der technische Fehlerbericht."],
        `Absturzberichte dienen der Fehlerbehebung und funktionieren unabhängig von den Statistiken. Die Daten werden nicht verkauft und nicht genutzt, um dich zu identifizieren. Für die Verarbeitung gelten die [Firebase-Bedingungen](${FIREBASE}). Für Auskunft oder Löschung schreibe an die E-Mail-Adresse in Abschnitt 11.`,
      ] },
      { title: "7. Benachrichtigungen", body: ["Erinnerungen werden direkt auf dem Gerät geplant. Du kannst sie in den Android-Einstellungen ausschalten."] },
      { title: "8. Feedback und Probleme", body: ["Die Schaltfläche **Feedback und Probleme** öffnet jfcoder.com/feedback im Browser; App-Name, Sprache, Version und System stehen in der Adresse. Die Nachricht wird nur gesendet, wenn du das Formular ausfüllst und abschickst."] },
      { title: "9. Kinder", body: ["Die App richtet sich nicht an Kinder unter 13 Jahren."] },
      { title: "10. Deine Rechte und Änderungen", body: ["Du kannst deine Daten in der App ansehen, bearbeiten, exportieren und löschen. Gesetze wie die DSGVO geben dir außerdem das Recht auf Auskunft, Berichtigung und Löschung der von den genannten Diensten verarbeiteten Daten und auf Beschwerde bei einer Datenschutzbehörde. Diese Erklärung kann aktualisiert werden; das Datum oben zeigt die neueste Fassung."] },
      { title: "11. Kontakt", body: [`Fragen zum Datenschutz: ${MAIL}.`] },
    ],
  },
  it: {
    title: "Informativa sulla privacy — Rodou",
    updatedLabel: "Ultimo aggiornamento",
    updated: "28 dicembre 2026",
    intro: "Rodou (l'\"app\") è sviluppata da JF Coder. Questa informativa spiega quali dati usa l'app e come. Usando l'app, accetti questa informativa.",
    sections: [
      { title: "1. Dati che inserisci", body: [
        "Veicoli, rifornimenti, ricariche, spese, promemoria, guadagni, foto delle ricevute e preferenze sono **salvati sul tuo dispositivo**. L'app non ha registrazione né accesso e non invia questi dati ai server dello sviluppatore.",
        "**Foto delle ricevute:** l'app riceve solo la foto che scatti o scegli e ne conserva una copia nella sua cartella privata. Viene cancellata quando la rimuovi o elimini la voce. Se elimini un intero veicolo, la pulizia avviene a una successiva apertura dell'app.",
        "**Importazione:** il file CSV o Excel che scegli viene letto sul dispositivo stesso.",
        "Se il backup di Android è attivo, Google può conservare una copia dei dati dell'app (senza le foto) nel tuo Account Google. Lo gestisci nelle impostazioni di Android.",
        "Puoi cancellare i dati in qualsiasi momento eliminando le voci o disinstallando l'app.",
      ] },
      { title: "2. Backup ed esportazione", body: [
        "Quando esporti un **backup** (che include le foto delle ricevute) o un **report**, l'app crea un file e apre la schermata di condivisione di Android. Scegli tu la destinazione, che segue l'informativa di quel servizio. Lo sviluppatore non ha accesso a questi file.",
      ] },
      { title: "3. Annunci (Google AdMob)", body: [
        "L'app mostra annunci di Google AdMob. Per mostrare, misurare e personalizzare gli annunci e prevenire le frodi, Google può raccogliere:",
        ["ID pubblicità;", "Indirizzo IP approssimativo;", "Modello del dispositivo e informazioni tecniche;", "Interazioni con gli annunci."],
        `Per saperne di più: [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Consenso", body: [
        "Dove la legge lo richiede, come in Europa, l'app chiede il tuo consenso prima di caricare gli annunci. In questi Paesi le **statistiche d'uso** (sezione 6) si attivano solo se accetti.",
        "Puoi cambiare idea nelle **impostazioni dell'app**, alla voce sulla privacy degli annunci (se disponibile), e reimpostare o disattivare l'ID pubblicità nelle impostazioni di Android.",
      ] },
      { title: "5. Abbonamento Premium (Google Play)", body: [
        `Rodou Premium è facoltativo e rimuove gli annunci. Acquisto, addebito, rinnovo e disdetta sono gestiti da **Google Play**; Rodou non riceve i tuoi dati di pagamento e salva sul dispositivo solo se l'abbonamento è attivo. Vedi le [Norme sulla privacy di Google](${GOOGLE}).`,
        "Con l'abbonamento attivo l'app non carica annunci. Consulta solo il servizio di consenso di Google per sapere se può attivare le statistiche d'uso.",
      ] },
      { title: "6. Statistiche d'uso e arresti anomali (Firebase)", body: [
        "L'app usa **Firebase Analytics** e **Firebase Crashlytics**, di Google. Questi servizi **non ricevono** veicoli, importi, guadagni, foto o altri contenuti che inserisci. I dati sono:",
        ["Eventi d'uso, come apertura dell'app, schermate viste e funzioni usate;", "Modello del dispositivo, versione di Android, lingua e versione dell'app;", "Paese o regione approssimativa, dall'indirizzo IP;", "Un ID di installazione e, se disponibile, l'ID pubblicità;", "In caso di arresto anomalo, il rapporto tecnico dell'errore."],
        `I rapporti sugli arresti servono a correggere gli errori e funzionano indipendentemente dalle statistiche. I dati non sono venduti né usati per identificarti. Il trattamento segue i [termini di Firebase](${FIREBASE}). Per chiedere informazioni o la cancellazione, scrivi all'e-mail della sezione 11.`,
      ] },
      { title: "7. Notifiche", body: ["I promemoria sono programmati sul dispositivo stesso. Puoi disattivarli nelle impostazioni di Android."] },
      { title: "8. Suggerimenti e problemi", body: ["Il pulsante **Suggerimenti e problemi** apre jfcoder.com/feedback nel browser, con nome dell'app, lingua, versione e sistema nell'indirizzo. Il messaggio viene inviato solo se compili e invii il modulo."] },
      { title: "9. Minori", body: ["L'app non è rivolta ai minori di 13 anni."] },
      { title: "10. I tuoi diritti e modifiche", body: ["Puoi vedere, modificare, esportare ed eliminare i tuoi dati nell'app. Leggi come il GDPR ti danno anche il diritto di accedere ai dati trattati dai servizi sopra indicati, correggerli e cancellarli, e di presentare reclamo a un'autorità per la protezione dei dati. Questa informativa può essere aggiornata; la data in alto indica la versione più recente."] },
      { title: "11. Contatto", body: [`Domande sulla privacy: ${MAIL}.`] },
    ],
  },
  tr: {
    title: "Gizlilik Politikası — Rodou",
    updatedLabel: "Son güncelleme",
    updated: "28 Aralık 2026",
    intro: "Rodou (\"uygulama\") JF Coder tarafından geliştirilmiştir. Bu politika, uygulamanın hangi verileri nasıl kullandığını açıklar. Uygulamayı kullanarak bu politikayı kabul edersin.",
    sections: [
      { title: "1. Girdiğin veriler", body: [
        "Araçlar, yakıt alımları, şarjlar, giderler, hatırlatıcılar, kazançlar, fiş fotoğrafları ve tercihler **cihazında saklanır**. Uygulamada kayıt veya giriş yoktur ve bu veriler geliştiricinin sunucularına gönderilmez.",
        "**Fiş fotoğrafları:** uygulama yalnızca çektiğin veya seçtiğin fotoğrafı alır ve bir kopyasını kendi özel klasöründe tutar. Fotoğrafı kaldırdığında veya kaydı sildiğinde silinir. Bir aracı tümüyle silersen temizlik, uygulamanın sonraki açılışlarından birinde yapılır.",
        "**İçe aktarma:** seçtiğin CSV veya Excel dosyası cihazın kendisinde okunur.",
        "Android yedeklemesi açıksa Google, uygulama verilerinin bir kopyasını (fotoğraflar hariç) Google Hesabında saklayabilir. Bunu Android ayarlarından yönetirsin.",
        "Kayıtları silerek veya uygulamayı kaldırarak verileri istediğin zaman silebilirsin.",
      ] },
      { title: "2. Yedekleme ve dışa aktarma", body: [
        "Bir **yedek** (fiş fotoğrafları dahil) veya **rapor** dışa aktardığında uygulama bir dosya oluşturur ve Android paylaşım ekranını açar. Hedefi sen seçersin; o hizmetin gizlilik politikası geçerlidir. Geliştiricinin bu dosyalara erişimi yoktur.",
      ] },
      { title: "3. Reklamlar (Google AdMob)", body: [
        "Uygulama Google AdMob reklamları gösterir. Google; reklamları göstermek, ölçmek, kişiselleştirmek ve dolandırıcılığı önlemek için şunları toplayabilir:",
        ["Reklam kimliği;", "Yaklaşık IP adresi;", "Cihaz modeli ve teknik bilgiler;", "Reklamlarla etkileşimler."],
        `Daha fazla bilgi: [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Onay", body: [
        "Avrupa gibi yasanın gerektirdiği yerlerde uygulama, reklam yüklemeden önce onayını ister. Bu ülkelerde **kullanım istatistikleri** (bölüm 6) yalnızca kabul edersen açılır.",
        "Kararını **uygulama ayarlarındaki** reklam gizliliği seçeneğinden (varsa) değiştirebilir, reklam kimliğini Android ayarlarından sıfırlayabilir veya kapatabilirsin.",
      ] },
      { title: "5. Premium abonelik (Google Play)", body: [
        `Rodou Premium isteğe bağlıdır ve reklamları kaldırır. Satın alma, ödeme, yenileme ve iptal **Google Play** tarafından yürütülür; Rodou ödeme bilgilerini almaz ve cihazda yalnızca aboneliğin etkin olup olmadığını saklar. Bkz. [Google Gizlilik Politikası](${GOOGLE}).`,
        "Abonelik etkinken uygulama reklam yüklemez. Yalnızca kullanım istatistiklerinin açılıp açılamayacağını öğrenmek için Google'ın onay hizmetine bakar.",
      ] },
      { title: "6. Kullanım istatistikleri ve çökmeler (Firebase)", body: [
        "Uygulama Google'ın **Firebase Analytics** ve **Firebase Crashlytics** hizmetlerini kullanır. Bu hizmetler araçları, tutarları, kazançları, fotoğrafları veya girdiğin diğer içerikleri **almaz**. Veriler şunlardır:",
        ["Uygulamanın açılması, görüntülenen ekranlar ve kullanılan özellikler gibi kullanım olayları;", "Cihaz modeli, Android sürümü, dil ve uygulama sürümü;", "IP adresinden yaklaşık ülke veya bölge;", "Kurulum kimliği ve varsa reklam kimliği;", "Çökme durumunda hatanın teknik kaydı."],
        `Çökme raporları hataları düzeltmek içindir ve istatistiklerden bağımsız çalışır. Veriler satılmaz ve kimliğini belirlemek için kullanılmaz. İşleme, [Firebase koşullarına](${FIREBASE}) tabidir. Bilgi veya silme talebi için bölüm 11'deki e-postaya yaz.`,
      ] },
      { title: "7. Bildirimler", body: ["Hatırlatıcılar cihazın kendisinde planlanır. Android ayarlarından kapatabilirsin."] },
      { title: "8. Öneriler ve sorunlar", body: ["**Öneriler ve sorunlar** düğmesi, adreste uygulama adı, dil, sürüm ve sistem bilgisiyle jfcoder.com/feedback sayfasını tarayıcıda açar. Mesaj yalnızca formu doldurup gönderirsen iletilir."] },
      { title: "9. Çocuklar", body: ["Uygulama 13 yaşından küçüklere yönelik değildir."] },
      { title: "10. Hakların ve değişiklikler", body: ["Verilerini uygulamada görebilir, düzenleyebilir, dışa aktarabilir ve silebilirsin. KVKK ve GDPR gibi yasalar, yukarıdaki hizmetlerin işlediği verilere erişme, düzeltme ve sildirme ile veri koruma kurumuna şikâyet hakkı da verir. Bu politika güncellenebilir; üstteki tarih en son sürümü gösterir."] },
      { title: "11. İletişim", body: [`Gizlilikle ilgili sorular: ${MAIL}.`] },
    ],
  },
  pl: {
    title: "Polityka prywatności — Rodou",
    updatedLabel: "Ostatnia aktualizacja",
    updated: "28 grudnia 2026",
    intro: "Rodou („aplikacja”) jest tworzona przez JF Coder. Ta polityka wyjaśnia, jakich danych używa aplikacja i w jaki sposób. Korzystając z aplikacji, akceptujesz tę politykę.",
    sections: [
      { title: "1. Dane, które wpisujesz", body: [
        "Pojazdy, tankowania, ładowania, wydatki, przypomnienia, zarobki, zdjęcia paragonów i preferencje są **zapisywane na Twoim urządzeniu**. Aplikacja nie wymaga rejestracji ani logowania i nie wysyła tych danych na serwery twórcy.",
        "**Zdjęcia paragonów:** aplikacja otrzymuje tylko zdjęcie, które zrobisz lub wybierzesz, i przechowuje kopię w swoim prywatnym folderze. Jest ono usuwane, gdy je odłączysz lub usuniesz wpis. Jeśli usuniesz cały pojazd, czyszczenie nastąpi przy jednym z kolejnych uruchomień aplikacji.",
        "**Import:** wybrany plik CSV lub Excel jest odczytywany na samym urządzeniu.",
        "Jeśli kopia zapasowa Androida jest włączona, Google może przechowywać kopię danych aplikacji (bez zdjęć) na Twoim koncie Google. Kontrolujesz to w ustawieniach Androida.",
        "Możesz usunąć dane w każdej chwili, kasując wpisy lub odinstalowując aplikację.",
      ] },
      { title: "2. Kopia zapasowa i eksport", body: [
        "Gdy eksportujesz **kopię zapasową** (ze zdjęciami paragonów) lub **raport**, aplikacja tworzy plik i otwiera ekran udostępniania Androida. Miejsce docelowe wybierasz samodzielnie i obowiązuje tam polityka prywatności danej usługi. Twórca nie ma dostępu do tych plików.",
      ] },
      { title: "3. Reklamy (Google AdMob)", body: [
        "Aplikacja wyświetla reklamy Google AdMob. Aby wyświetlać, mierzyć i personalizować reklamy oraz zapobiegać oszustwom, Google może zbierać:",
        ["Identyfikator reklamowy;", "Przybliżony adres IP;", "Model urządzenia i informacje techniczne;", "Interakcje z reklamami."],
        `Więcej informacji: [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Zgoda", body: [
        "Tam, gdzie wymaga tego prawo, jak w Europie, aplikacja prosi o zgodę przed załadowaniem reklam. W tych krajach **statystyki użycia** (punkt 6) są włączane tylko, jeśli się zgodzisz.",
        "Decyzję możesz zmienić w **ustawieniach aplikacji**, w pozycji dotyczącej prywatności reklam (jeśli jest dostępna), a identyfikator reklamowy zresetować lub wyłączyć w ustawieniach Androida.",
      ] },
      { title: "5. Subskrypcja Premium (Google Play)", body: [
        `Rodou Premium jest opcjonalne i usuwa reklamy. Zakup, płatności, odnowienie i anulowanie obsługuje **Google Play**; Rodou nie otrzymuje danych płatniczych i zapisuje na urządzeniu tylko to, czy subskrypcja jest aktywna. Zobacz [Politykę prywatności Google](${GOOGLE}).`,
        "Przy aktywnej subskrypcji aplikacja nie ładuje reklam. Sprawdza tylko usługę zgód Google, aby wiedzieć, czy może włączyć statystyki użycia.",
      ] },
      { title: "6. Statystyki użycia i awarie (Firebase)", body: [
        "Aplikacja korzysta z **Firebase Analytics** i **Firebase Crashlytics** firmy Google. Usługi te **nie otrzymują** pojazdów, kwot, zarobków, zdjęć ani innych wpisanych treści. Dane to:",
        ["Zdarzenia użycia, jak otwarcie aplikacji, wyświetlone ekrany i użyte funkcje;", "Model urządzenia, wersja Androida, język i wersja aplikacji;", "Przybliżony kraj lub region na podstawie adresu IP;", "Identyfikator instalacji i, jeśli jest dostępny, identyfikator reklamowy;", "W razie awarii techniczny zapis błędu."],
        `Raporty o awariach służą do naprawy błędów i działają niezależnie od statystyk. Dane nie są sprzedawane ani używane do ustalania Twojej tożsamości. Przetwarzanie odbywa się zgodnie z [warunkami Firebase](${FIREBASE}). Aby poprosić o informacje lub usunięcie danych, napisz na adres z punktu 11.`,
      ] },
      { title: "7. Powiadomienia", body: ["Przypomnienia są planowane na samym urządzeniu. Możesz je wyłączyć w ustawieniach Androida."] },
      { title: "8. Sugestie i problemy", body: ["Przycisk **Sugestie i problemy** otwiera w przeglądarce jfcoder.com/feedback z nazwą aplikacji, językiem, wersją i systemem w adresie. Wiadomość zostanie wysłana tylko, jeśli wypełnisz i wyślesz formularz."] },
      { title: "9. Dzieci", body: ["Aplikacja nie jest skierowana do dzieci poniżej 13 lat."] },
      { title: "10. Twoje prawa i zmiany", body: ["Możesz przeglądać, edytować, eksportować i usuwać swoje dane w aplikacji. Przepisy takie jak RODO dają też prawo dostępu do danych przetwarzanych przez powyższe usługi, ich poprawiania i usunięcia oraz skargi do organu ochrony danych. Ta polityka może być aktualizowana; data u góry wskazuje najnowszą wersję."] },
      { title: "11. Kontakt", body: [`Pytania o prywatność: ${MAIL}.`] },
    ],
  },
  id: {
    title: "Kebijakan Privasi — Rodou",
    updatedLabel: "Terakhir diperbarui",
    updated: "28 Desember 2026",
    intro: "Rodou (\"aplikasi\") dikembangkan oleh JF Coder. Kebijakan ini menjelaskan data apa yang digunakan aplikasi dan caranya. Dengan menggunakan aplikasi, kamu menyetujui kebijakan ini.",
    sections: [
      { title: "1. Data yang kamu masukkan", body: [
        "Kendaraan, pengisian BBM, pengisian daya, pengeluaran, pengingat, pendapatan, foto struk, dan preferensi **disimpan di perangkatmu**. Aplikasi tidak memiliki pendaftaran atau login dan tidak mengirim data ini ke server pengembang.",
        "**Foto struk:** aplikasi hanya menerima foto yang kamu ambil atau pilih, dan menyimpan salinannya di folder pribadi aplikasi. Foto dihapus saat kamu melepasnya atau menghapus catatannya. Jika kamu menghapus seluruh kendaraan, pembersihan dilakukan saat aplikasi dibuka berikutnya.",
        "**Impor:** file CSV atau Excel yang kamu pilih dibaca di perangkat itu sendiri.",
        "Jika pencadangan Android aktif, Google dapat menyimpan salinan data aplikasi (tanpa foto) di Akun Google-mu. Kamu mengaturnya di setelan Android.",
        "Kamu bisa menghapus data kapan saja dengan menghapus catatan atau mencopot aplikasi.",
      ] },
      { title: "2. Cadangan dan ekspor", body: [
        "Saat kamu mengekspor **cadangan** (termasuk foto struk) atau **laporan**, aplikasi membuat file dan membuka layar berbagi Android. Kamu memilih tujuannya, yang mengikuti kebijakan privasi layanan tersebut. Pengembang tidak memiliki akses ke file itu.",
      ] },
      { title: "3. Iklan (Google AdMob)", body: [
        "Aplikasi menampilkan iklan Google AdMob. Untuk menampilkan, mengukur, dan mempersonalisasi iklan serta mencegah penipuan, Google dapat mengumpulkan:",
        ["ID iklan;", "Perkiraan alamat IP;", "Model perangkat dan informasi teknis;", "Interaksi dengan iklan."],
        `Selengkapnya: [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Persetujuan", body: [
        "Di tempat yang diwajibkan hukum, seperti Eropa, aplikasi meminta persetujuanmu sebelum memuat iklan. Di negara tersebut, **statistik penggunaan** (bagian 6) hanya diaktifkan jika kamu menyetujuinya.",
        "Kamu bisa berubah pikiran di **setelan aplikasi**, pada pilihan privasi iklan (jika tersedia), dan menyetel ulang atau menonaktifkan ID iklan di setelan Android.",
      ] },
      { title: "5. Langganan Premium (Google Play)", body: [
        `Rodou Premium bersifat opsional dan menghapus iklan. Pembelian, penagihan, perpanjangan, dan pembatalan ditangani oleh **Google Play**; Rodou tidak menerima data pembayaranmu dan hanya menyimpan di perangkat apakah langganan aktif. Lihat [Kebijakan Privasi Google](${GOOGLE}).`,
        "Selama langganan aktif, aplikasi tidak memuat iklan. Aplikasi hanya memeriksa layanan persetujuan Google untuk mengetahui apakah statistik penggunaan boleh diaktifkan.",
      ] },
      { title: "6. Statistik penggunaan dan kerusakan (Firebase)", body: [
        "Aplikasi menggunakan **Firebase Analytics** dan **Firebase Crashlytics** dari Google. Keduanya **tidak menerima** kendaraan, nominal, pendapatan, foto, atau isi lain yang kamu masukkan. Datanya adalah:",
        ["Peristiwa penggunaan, seperti membuka aplikasi, layar yang dilihat, dan fitur yang dipakai;", "Model perangkat, versi Android, bahasa, dan versi aplikasi;", "Perkiraan negara atau wilayah dari alamat IP;", "ID instalasi dan, jika tersedia, ID iklan;", "Jika aplikasi rusak, catatan teknis kesalahannya."],
        `Laporan kerusakan dipakai untuk memperbaiki kesalahan dan bekerja terpisah dari statistik. Data tidak dijual atau dipakai untuk mengenalimu. Pemrosesan mengikuti [ketentuan Firebase](${FIREBASE}). Untuk meminta informasi atau penghapusan, tulis ke email di bagian 11.`,
      ] },
      { title: "7. Notifikasi", body: ["Pengingat dijadwalkan di perangkat itu sendiri. Kamu bisa mematikannya di setelan Android."] },
      { title: "8. Saran dan masalah", body: ["Tombol **Saran dan masalah** membuka jfcoder.com/feedback di browser, dengan nama aplikasi, bahasa, versi, dan sistem di alamatnya. Pesan hanya terkirim jika kamu mengisi dan mengirim formulirnya."] },
      { title: "9. Anak-anak", body: ["Aplikasi tidak ditujukan untuk anak di bawah 13 tahun."] },
      { title: "10. Hakmu dan perubahan", body: ["Kamu bisa melihat, mengubah, mengekspor, dan menghapus datamu di aplikasi. Hukum seperti UU PDP dan GDPR juga memberimu hak untuk mengakses, memperbaiki, dan menghapus data yang diproses layanan di atas, serta mengadu ke otoritas perlindungan data. Kebijakan ini dapat diperbarui; tanggal di atas menunjukkan versi terbaru."] },
      { title: "11. Kontak", body: [`Pertanyaan tentang privasi: ${MAIL}.`] },
    ],
  },
  vi: {
    title: "Chính sách quyền riêng tư — Rodou",
    updatedLabel: "Cập nhật lần cuối",
    updated: "28 tháng 12, 2026",
    intro: "Rodou (\"ứng dụng\") do JF Coder phát triển. Chính sách này giải thích ứng dụng dùng dữ liệu nào và dùng ra sao. Khi sử dụng ứng dụng, bạn đồng ý với chính sách này.",
    sections: [
      { title: "1. Dữ liệu bạn nhập", body: [
        "Xe, lần đổ nhiên liệu, lần sạc, chi phí, lời nhắc, thu nhập, ảnh hóa đơn và tùy chọn được **lưu trên thiết bị của bạn**. Ứng dụng không cần đăng ký hay đăng nhập và không gửi dữ liệu này đến máy chủ của nhà phát triển.",
        "**Ảnh hóa đơn:** ứng dụng chỉ nhận ảnh bạn chụp hoặc chọn, và giữ một bản sao trong thư mục riêng. Ảnh bị xóa khi bạn gỡ ảnh hoặc xóa bản ghi. Nếu bạn xóa cả một xe, việc dọn dẹp diễn ra ở một lần mở ứng dụng sau đó.",
        "**Nhập dữ liệu:** tệp CSV hoặc Excel bạn chọn được đọc ngay trên thiết bị.",
        "Nếu tính năng sao lưu của Android đang bật, Google có thể giữ một bản sao dữ liệu ứng dụng (không gồm ảnh) trong Tài khoản Google của bạn. Bạn kiểm soát điều này trong cài đặt Android.",
        "Bạn có thể xóa dữ liệu bất cứ lúc nào bằng cách xóa bản ghi hoặc gỡ ứng dụng.",
      ] },
      { title: "2. Sao lưu và xuất dữ liệu", body: [
        "Khi bạn xuất **bản sao lưu** (gồm cả ảnh hóa đơn) hoặc **báo cáo**, ứng dụng tạo một tệp và mở màn hình chia sẻ của Android. Bạn chọn nơi nhận, và nơi đó áp dụng chính sách quyền riêng tư của dịch vụ ấy. Nhà phát triển không truy cập được các tệp này.",
      ] },
      { title: "3. Quảng cáo (Google AdMob)", body: [
        "Ứng dụng hiển thị quảng cáo Google AdMob. Để hiển thị, đo lường, cá nhân hóa quảng cáo và ngăn gian lận, Google có thể thu thập:",
        ["ID quảng cáo;", "Địa chỉ IP gần đúng;", "Kiểu thiết bị và thông tin kỹ thuật;", "Tương tác với quảng cáo."],
        `Tìm hiểu thêm tại [policies.google.com/technologies/ads](${ADS}).`,
      ] },
      { title: "4. Sự đồng ý", body: [
        "Ở nơi luật yêu cầu, như châu Âu, ứng dụng xin bạn đồng ý trước khi tải quảng cáo. Tại các nước đó, **thống kê sử dụng** (mục 6) chỉ được bật nếu bạn chấp nhận.",
        "Bạn có thể đổi ý trong **cài đặt của ứng dụng**, ở mục quyền riêng tư quảng cáo (nếu có), và đặt lại hoặc tắt ID quảng cáo trong cài đặt Android.",
      ] },
      { title: "5. Gói Premium (Google Play)", body: [
        `Rodou Premium là tùy chọn và gỡ bỏ quảng cáo. Việc mua, thanh toán, gia hạn và hủy do **Google Play** xử lý; Rodou không nhận dữ liệu thanh toán và chỉ lưu trên thiết bị việc gói có đang hoạt động hay không. Xem [Chính sách quyền riêng tư của Google](${GOOGLE}).`,
        "Khi gói đang hoạt động, ứng dụng không tải quảng cáo. Ứng dụng chỉ kiểm tra dịch vụ xin đồng ý của Google để biết có được bật thống kê sử dụng hay không.",
      ] },
      { title: "6. Thống kê sử dụng và sự cố (Firebase)", body: [
        "Ứng dụng dùng **Firebase Analytics** và **Firebase Crashlytics** của Google. Các dịch vụ này **không nhận** xe, số tiền, thu nhập, ảnh hay nội dung nào khác bạn nhập. Dữ liệu gồm:",
        ["Sự kiện sử dụng, như mở ứng dụng, màn hình đã xem và tính năng đã dùng;", "Kiểu thiết bị, phiên bản Android, ngôn ngữ và phiên bản ứng dụng;", "Quốc gia hoặc khu vực gần đúng theo địa chỉ IP;", "ID cài đặt và, nếu có, ID quảng cáo;", "Khi ứng dụng gặp sự cố, bản ghi kỹ thuật của lỗi."],
        `Báo cáo sự cố dùng để sửa lỗi và hoạt động độc lập với thống kê. Dữ liệu không bị bán hay dùng để nhận dạng bạn. Việc xử lý tuân theo [điều khoản Firebase](${FIREBASE}). Để yêu cầu thông tin hoặc xóa dữ liệu, hãy viết đến email ở mục 11.`,
      ] },
      { title: "7. Thông báo", body: ["Lời nhắc được lên lịch ngay trên thiết bị. Bạn có thể tắt trong cài đặt Android."] },
      { title: "8. Góp ý và báo lỗi", body: ["Nút **Góp ý và báo lỗi** mở jfcoder.com/feedback trong trình duyệt, với tên ứng dụng, ngôn ngữ, phiên bản và hệ điều hành trong địa chỉ. Tin nhắn chỉ được gửi khi bạn điền và gửi biểu mẫu."] },
      { title: "9. Trẻ em", body: ["Ứng dụng không dành cho trẻ dưới 13 tuổi."] },
      { title: "10. Quyền của bạn và thay đổi", body: ["Bạn có thể xem, sửa, xuất và xóa dữ liệu ngay trong ứng dụng. Các luật như GDPR cũng cho bạn quyền truy cập, chỉnh sửa và xóa dữ liệu do các dịch vụ trên xử lý, và khiếu nại với cơ quan bảo vệ dữ liệu. Chính sách này có thể được cập nhật; ngày ở đầu trang cho biết phiên bản mới nhất."] },
      { title: "11. Liên hệ", body: [`Câu hỏi về quyền riêng tư: ${MAIL}.`] },
    ],
  },
};
