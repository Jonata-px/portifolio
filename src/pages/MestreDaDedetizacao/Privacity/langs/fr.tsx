const LINK_ADS = "https://policies.google.com/technologies/ads";
const LINK_GOOGLE = "https://policies.google.com/privacy";
const LINK_FIREBASE = "https://firebase.google.com/support/privacy";

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function Policy() {
  return (
    <>
      <h1>POLITIQUE DE CONFIDENTIALITÉ — Mestre da Dedetização (Maître de la lutte antiparasitaire)</h1>

      <p>
        <strong>Dernière mise à jour :</strong> 2 décembre 2026
      </p>

      <p>
        Mestre da Dedetização (« l’application », paquet
        com.jfcoder.mestredadedetizacao) est développée par JF Coder et aide les
        personnes qui proposent des services de lutte contre les nuisibles et de
        nettoyage de citerne d’eau à planifier les interventions, à consigner ce
        qui a été fait et à émettre un justificatif numéroté, signé par le
        client à l’écran. L’application fonctionne sans compte, sans inscription
        et sans serveur propre. Cette politique explique quelles données
        l’application utilise et comment.
      </p>

      <p>En utilisant l’application, vous acceptez cette politique.</p>

      <h2>1. Données que vous saisissez</h2>
      <p>
        Les clients (nom, téléphone, adresse et notes), les sites et les citernes
        d’eau, les interventions planifiées et réalisées, les nuisibles, les
        produits appliqués (nom, matière active, homologation, antidote et
        quantité), les garanties, les justificatifs et certificats numérotés, les
        reçus, les paiements, les photos des interventions, les{" "}
        <strong>signatures</strong> du client et du technicien et les données
        professionnelles de votre entreprise (raison sociale, licences,
        enregistrement du technicien, téléphone du centre antipoison et clé de
        paiement) sont{" "}
        <strong>stockés uniquement sur votre appareil</strong>. Le développeur ne
        reçoit pas ces données, ne les envoie à aucun serveur et n’a aucun moyen
        d’y accéder.
      </p>
      <p>
        Les photos et les signatures peuvent montrer le site ou identifier le
        client. Vous décidez des données et des photos de clients à enregistrer
        et vous êtes responsable de leur traitement conformément à la loi (comme
        le RGPD ou la LGPD (Brésil)), par exemple en informant vos clients que
        vous conservez ces données. Les justificatifs émis ne peuvent pas être
        modifiés dans l’application (pour en corriger un, vous en émettez un
        nouveau) et, si votre activité impose de conserver les enregistrements
        pendant une durée donnée, la sauvegarde et la conservation vous
        incombent. Vous pouvez les effacer à tout moment en supprimant des
        enregistrements dans l’application, en effaçant les données de
        l’application dans les paramètres d’Android ou en la désinstallant.
      </p>

      <h2>2. PDF, sauvegarde, WhatsApp et cartes</h2>
      <p>
        Lorsque vous générez un justificatif, un certificat ou un reçu en{" "}
        <strong>PDF</strong> (qui peut contenir les photos et la signature),
        envoyez un avis de garantie ou exportez une <strong>sauvegarde</strong>,
        l’application crée le fichier ou le texte et ouvre la fenêtre de partage
        d’Android. La destination (WhatsApp, e-mail, Google Drive, etc.) est
        choisie par vous et relève de la politique de confidentialité de ce
        service. Le développeur n’a aucun accès au contenu.
      </p>
      <p>
        Le fichier de sauvegarde n’est <strong>pas chiffré</strong> et contient
        toutes vos données, y compris celles de vos clients. Conservez-le en
        lieu sûr et supprimez-le lorsque vous n’en avez plus besoin.
      </p>
      <p>
        Les boutons WhatsApp, appel et carte ouvrent seulement l’application de
        votre choix, avec le message ou l’adresse déjà renseignés. L’envoi est
        effectué par cette application ; Mestre da Dedetização n’envoie pas de
        messages de sa propre initiative. Le code Pix « copier-coller » (un
        moyen de paiement brésilien) est généré sur l’appareil à partir de la
        clé que vous avez saisie et n’est envoyé à personne par l’application.
      </p>

      <h2>3. Photos, fichiers et autorisations</h2>
      <p>
        Les photos des interventions sont choisies par vous depuis l’appareil
        photo ou la galerie, via le sélecteur du système, et copiées dans le
        dossier de l’application. L’application ne demande ni l’accès général à
        vos photos ni votre localisation. L’accès à Internet sert aux publicités,
        aux achats, à la vérification des mises à jour et à l’envoi des données
        d’utilisation et de plantage décrit à la section 5.
      </p>

      <h2>4. Publicités (Google AdMob)</h2>
      <p>
        Avec l’offre gratuite, l’application affiche des publicités Google
        AdMob. Pour cela, Google peut collecter et utiliser des informations sur
        l’appareil, comme :
      </p>
      <ul>
        <li>Identifiant publicitaire ;</li>
        <li>Adresse IP approximative ;</li>
        <li>Modèle de l’appareil et informations techniques ;</li>
        <li>Interactions avec les publicités.</li>
      </ul>
      <p>
        Ces informations servent à afficher et à mesurer les publicités et à
        prévenir la fraude. Cette collecte est effectuée par Google, pas par
        Mestre da Dedetização. Les données de vos clients ne sont{" "}
        <strong>jamais</strong> envoyées à Google par l’application.
      </p>

      <h3>4.1 Consentement</h3>
      <p>
        Lorsque la loi l’exige (comme dans l’Espace économique européen, au
        Royaume-Uni et en vertu de la LGPD), l’application demande votre
        consentement avant d’afficher des publicités. Sans consentement,
        l’application ne demande que des publicités non personnalisées. Vous
        pouvez revoir ce choix dans <strong>Plus → Confidentialité</strong>{" "}
        (lorsque disponible) et réinitialiser ou désactiver l’identifiant
        publicitaire dans les paramètres d’Android.
      </p>
      <p>
        En savoir plus : <Ext href={LINK_ADS}>{LINK_ADS}</Ext>
      </p>

      <h2>5. Données d’utilisation et de plantage (Firebase)</h2>
      <p>
        Pour corriger les erreurs et comprendre où les utilisateurs rencontrent
        des difficultés, l’application peut utiliser{" "}
        <strong>Firebase Analytics</strong> et{" "}
        <strong>Firebase Crashlytics</strong>, des services de Google. Ils
        peuvent recevoir :
      </p>
      <ul>
        <li>
          Des événements d’utilisation de l’application, comme « inscription
          terminée », « justificatif émis » ou « écran de l’offre Pro consulté »,
          sans aucun texte saisi ;
        </li>
        <li>
          Des rapports de plantage (ce que l’application faisait lorsqu’elle a
          cessé de fonctionner), avec la version de l’application, le modèle de
          l’appareil et la version du système ;
        </li>
        <li>
          Un identifiant d’installation Firebase et le pays approximatif de
          l’appareil.
        </li>
      </ul>
      <p>
        Ces données <strong>n’incluent pas</strong> de noms, téléphones,
        e-mails, adresses, photos, montants ni aucune donnée de vos clients.
      </p>
      <p>
        <strong>Union européenne, Espace économique européen, Royaume-Uni et
        Suisse :</strong> l’application n’envoie ces données qu’après avoir
        demandé et obtenu votre accord. <strong>Dans les autres pays :</strong>{" "}
        l’envoi est activé par défaut et vous pouvez le désactiver à tout moment
        dans <strong>Plus → Confidentialité</strong>. Refuser ou désactiver ne
        retire aucune fonction de l’application. En savoir plus :{" "}
        <Ext href={LINK_FIREBASE}>{LINK_FIREBASE}</Ext>
      </p>

      <h2>6. Offre Pro (Google Play)</h2>
      <p>
        L’application propose une offre Pro, sous forme d’abonnement mensuel ou
        annuel à renouvellement automatique, qui supprime les publicités et
        débloque des fonctions supplémentaires (comme davantage de clients,
        l’absence de filigrane sur les PDF et les rappels de garantie et de
        prochain nettoyage). L’abonnement et la facturation sont entièrement
        gérés par <strong>Google Play</strong>. L’application ne reçoit ni ne
        stocke vos données de paiement (comme les numéros de carte). Vous pouvez
        résilier à tout moment dans Google Play › Paiements et abonnements.
      </p>
      <p>
        Pour savoir si Pro est actif, l’application interroge Google Play et
        conserve sur votre appareil uniquement l’offre que vous avez et la date
        de la dernière confirmation du store, afin de fonctionner hors ligne.
        Rien de tout cela n’est envoyé aux serveurs du développeur. En savoir
        plus dans la{" "}
        <Ext href={LINK_GOOGLE}>Politique de confidentialité de Google</Ext>.
      </p>
      <p>
        Avec l’offre Pro, il n’y a ni publicités ni partage de données comme
        décrit à la section 4.
      </p>

      <h2>7. Notifications et mises à jour</h2>
      <p>
        Les rappels de garantie et de prochain nettoyage (offre Pro) sont des
        notifications <strong>locales</strong>, programmées sur l’appareil
        lui-même ; aucune donnée n’est envoyée pour cela. L’application ne
        demande l’autorisation d’envoyer des notifications que lorsque vous
        activez cette fonction, et vous pouvez la désactiver dans l’application
        ou dans les paramètres d’Android. L’application demande aussi à Google
        Play si une nouvelle version est disponible afin de faciliter la mise à
        jour ; cela est fait par Google Play et le développeur ne reçoit aucune
        donnée de cette vérification.
      </p>

      <h2>8. Durée de conservation</h2>
      <p>
        Les données de l’application restent sur votre appareil jusqu’à ce que
        vous les supprimiez. Les données Firebase suivent les durées de
        conservation standard de Google.
      </p>

      <h2>9. Enfants</h2>
      <p>
        L’application s’adresse à des professionnels adultes et n’est pas
        destinée aux personnes de moins de 18 ans. L’application ne collecte pas
        de données directement auprès d’enfants.
      </p>

      <h2>10. Vos droits (RGPD et LGPD)</h2>
      <p>
        Comme les données de l’application restent sur votre appareil, vous en
        avez le contrôle total : vous pouvez les modifier, les supprimer ou les
        sauvegarder à tout moment. Pour demander l’accès, la rectification ou la
        suppression des données d’utilisation et de plantage associées à
        l’installation de votre appareil, écrivez à l’adresse e-mail ci-dessous.
        En vertu de lois sur la protection des données comme le RGPD et la LGPD,
        vous pouvez aussi vous opposer au traitement et demander des
        informations à son sujet. Pour les données traitées par Google
        (publicités, Firebase), utilisez les paramètres de votre compte Google
        et désactivez la collecte dans Plus → Confidentialité.
      </p>

      <h2>11. Sécurité</h2>
      <p>
        L’application n’a ni compte ni mot de passe propre. Pour protéger les
        données de vos clients, utilisez un verrouillage d’écran sur l’appareil,
        gardez Android à jour et prenez soin des fichiers de sauvegarde et des
        PDF que vous générez.
      </p>

      <h2>12. Modifications de cette politique</h2>
      <p>
        Cette politique peut être mise à jour. La date en haut indique la
        version la plus récente et, en cas de changement important, nous vous
        préviendrons dans l’application.
      </p>

      <h2>13. Contact</h2>
      <p>
        Pour toute question relative à la confidentialité, écrivez à
        <strong> contato@jfcoder.com</strong>.
      </p>
    </>
  );
}
