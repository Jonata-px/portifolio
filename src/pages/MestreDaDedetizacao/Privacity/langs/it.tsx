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
      <h1>INFORMATIVA SULLA PRIVACY — Mestre da Dedetização (Maestro della Disinfestazione)</h1>

      <p>
        <strong>Ultimo aggiornamento:</strong> 2 dicembre 2026
      </p>

      <p>
        Mestre da Dedetização («app», pacchetto com.jfcoder.mestredadedetizacao)
        è sviluppata da JF Coder e aiuta chi offre servizi di disinfestazione e
        pulizia di serbatoi dell'acqua a pianificare i lavori, registrare ciò
        che è stato fatto ed emettere la ricevuta di esecuzione numerata, firmata
        dal cliente sullo schermo. L'app funziona senza account, senza
        registrazione e senza un server proprio. Questa informativa spiega quali
        dati usa l'app e come.
      </p>

      <p>Usando l'applicazione, accetti questa informativa.</p>

      <h2>1. Dati che inserisci</h2>
      <p>
        Clienti (nome, telefono, indirizzo e note), luoghi serviti e serbatoi
        dell'acqua, lavori pianificati ed eseguiti, infestanti, prodotti
        applicati (nome, principio attivo, registrazione, antidoto e quantità),
        garanzie, ricevute e certificati numerati, ricevute di pagamento,
        pagamenti, le foto del lavoro, le <strong>firme</strong> del cliente e
        del responsabile tecnico e i dati professionali della tua attività
        (ragione sociale, licenze, iscrizione del tecnico, telefono del centro
        antiveleni e chiave di pagamento) restano{" "}
        <strong>memorizzati solo sul tuo dispositivo</strong>. Lo sviluppatore
        non riceve questi dati, non li invia a nessun server e non ha modo di
        accedervi.
      </p>
      <p>
        Le foto e le firme possono mostrare il luogo o identificare il cliente.
        Sei tu a decidere quali dati e foto dei clienti inserire e sei
        responsabile del loro trattamento in conformità alla legge (come il GDPR
        o la LGPD brasiliana), ad esempio informando i tuoi clienti che conservi
        questi dati. Le ricevute emesse non possono essere modificate
        nell'app (per correggere, ne emetti una nuova) e, se la tua attività
        richiede di conservare i registri per un certo periodo, il backup e la
        conservazione sono a tuo carico. Puoi cancellarli in qualsiasi momento
        eliminando i registri nell'app, cancellando i dati dell'app nelle
        impostazioni di Android o disinstallandola.
      </p>

      <h2>2. PDF, backup, WhatsApp e mappe</h2>
      <p>
        Quando generi una ricevuta, un certificato o una ricevuta di pagamento
        in <strong>PDF</strong> (che possono includere le foto e la firma), invii
        un avviso di garanzia o esporti un <strong>backup</strong>, l'app crea
        il file o il testo e apre la schermata di condivisione di Android. La
        destinazione (WhatsApp, e-mail, Google Drive ecc.) è scelta da te ed è
        regolata dall'informativa sulla privacy di quel servizio. Lo sviluppatore
        non ha accesso al contenuto.
      </p>
      <p>
        Il file di backup <strong>non è crittografato</strong> e contiene tutti i
        tuoi dati, compresi quelli dei tuoi clienti. Conservalo in un luogo
        sicuro ed eliminalo quando non ti serve più.
      </p>
      <p>
        I pulsanti di WhatsApp, chiamata e mappa si limitano ad aprire
        l'applicazione che scegli con il messaggio o l'indirizzo già compilati.
        L'invio è fatto da quell'applicazione; l'app non invia messaggi per
        conto proprio. Il codice Pix «copia e incolla» (un metodo di pagamento
        brasiliano) è generato sul dispositivo a partire dalla chiave che hai
        registrato e non viene inviato a nessuno dall'app.
      </p>

      <h2>3. Foto, file e autorizzazioni</h2>
      <p>
        Le foto dei lavori sono scelte da te dalla fotocamera o dalla galleria,
        tramite il selettore di sistema, e copiate nella cartella dell'app.
        L'app non chiede l'accesso generale alle tue foto né alla tua posizione.
        L'accesso a internet è usato per gli annunci, gli acquisti, il controllo
        degli aggiornamenti e per l'invio dei dati di utilizzo e di errore
        descritto nella sezione 5.
      </p>

      <h2>4. Annunci (Google AdMob)</h2>
      <p>
        Nel piano gratuito, l'app mostra annunci di Google AdMob. A tal fine,
        Google può raccogliere e usare informazioni del dispositivo, come:
      </p>
      <ul>
        <li>ID pubblicitario;</li>
        <li>Indirizzo IP approssimativo;</li>
        <li>Modello del dispositivo e informazioni tecniche;</li>
        <li>Interazioni con gli annunci.</li>
      </ul>
      <p>
        Queste informazioni servono a mostrare e misurare gli annunci e a
        prevenire le frodi. Questa raccolta è effettuata da Google, non
        dall'app. I dati dei tuoi clienti non vengono <strong>mai</strong>{" "}
        inviati a Google dall'app.
      </p>

      <h3>4.1 Consenso</h3>
      <p>
        Quando richiesto dalla legge (come nello Spazio economico europeo, nel
        Regno Unito e ai sensi della LGPD brasiliana), l'app chiede il tuo
        consenso prima di mostrare gli annunci. Senza consenso, l'app richiede
        solo annunci non personalizzati. Puoi rivedere questa scelta in{" "}
        <strong>Altro → Privacy</strong> (quando disponibile) e reimpostare o
        disattivare l'ID pubblicitario nelle impostazioni di Android.
      </p>
      <p>
        Per saperne di più: <Ext href={LINK_ADS}>{LINK_ADS}</Ext>
      </p>

      <h2>5. Dati di utilizzo e di errore (Firebase)</h2>
      <p>
        Per correggere gli errori e capire dove gli utenti incontrano
        difficoltà, l'app può usare <strong>Firebase Analytics</strong> e{" "}
        <strong>Firebase Crashlytics</strong>, servizi di Google. Possono
        ricevere:
      </p>
      <ul>
        <li>
          Eventi di utilizzo dell'app, come «registrazione completata»,
          «ricevuta emessa» o «schermata del piano Pro vista», senza alcun testo
          digitato;
        </li>
        <li>
          Segnalazioni di errori (cosa stava facendo l'app quando si è
          bloccata), con la versione dell'app e il modello e la versione del
          sistema del dispositivo;
        </li>
        <li>
          Un identificativo di installazione di Firebase e il paese approssimativo
          del dispositivo.
        </li>
      </ul>
      <p>
        Questi dati <strong>non includono</strong> nomi, numeri di telefono,
        e-mail, indirizzi, foto, importi né alcun dato dei tuoi clienti.
      </p>
      <p>
        <strong>Unione Europea, Spazio economico europeo, Regno Unito e
        Svizzera:</strong> l'app invia questi dati solo dopo averlo chiesto e
        dopo che hai accettato. <strong>Negli altri paesi:</strong> l'invio è
        attivo per impostazione predefinita e puoi disattivarlo in qualsiasi
        momento in <strong>Altro → Privacy</strong>. Rifiutare o disattivare non
        toglie nessuna funzione dell'app. Per saperne di più:{" "}
        <Ext href={LINK_FIREBASE}>{LINK_FIREBASE}</Ext>
      </p>

      <h2>6. Piano Pro (Google Play)</h2>
      <p>
        L'app offre il piano Pro, con abbonamento mensile o annuale a rinnovo
        automatico, che rimuove gli annunci e sblocca funzioni aggiuntive (come
        più clienti, l'assenza di filigrana nei PDF e i promemoria di garanzia e
        di prossima pulizia). L'abbonamento e l'addebito sono gestiti
        interamente da <strong>Google Play</strong>. L'app non riceve né
        memorizza i tuoi dati di pagamento (come la carta). Puoi annullare in
        qualsiasi momento in Google Play › Pagamenti e abbonamenti.
      </p>
      <p>
        Per sapere se il Pro è attivo, l'app interroga Google Play e conserva
        sul tuo dispositivo soltanto quale piano hai e la data dell'ultima
        conferma dello store, per funzionare senza internet. Nulla di tutto ciò
        viene inviato ai server dello sviluppatore. Per saperne di più
        consulta l'<Ext href={LINK_GOOGLE}>Informativa sulla privacy di Google</Ext>.
      </p>
      <p>
        Nel piano Pro non ci sono annunci né la condivisione di dati descritta
        nella sezione 4.
      </p>

      <h2>7. Notifiche e aggiornamenti</h2>
      <p>
        I promemoria di garanzia e di prossima pulizia (piano Pro) sono notifiche{" "}
        <strong>locali</strong>, programmate sul dispositivo stesso; per questo
        non viene inviato alcun dato. L'app chiede l'autorizzazione per le
        notifiche solo quando attivi questa funzione e puoi disattivarla
        nell'app o nelle impostazioni di Android. L'app chiede inoltre a Google
        Play se è disponibile una nuova versione per facilitare
        l'aggiornamento; questo è fatto da Google Play e lo sviluppatore non
        riceve alcun dato da questo controllo.
      </p>

      <h2>8. Per quanto tempo conserviamo i dati</h2>
      <p>
        I dati dell'app restano sul tuo dispositivo finché non li cancelli. I
        dati di Firebase seguono i periodi di conservazione standard di Google.
      </p>

      <h2>9. Minori</h2>
      <p>
        L'app è rivolta a professionisti adulti e non è destinata a minori di 18
        anni. L'app non raccoglie dati direttamente dai minori.
      </p>

      <h2>10. I tuoi diritti (LGPD e GDPR)</h2>
      <p>
        Poiché i dati dell'app restano sul tuo dispositivo, ne hai il pieno
        controllo: puoi modificarli, eliminarli o farne un backup in qualsiasi
        momento. Per chiedere l'accesso, la rettifica o la cancellazione dei
        dati di utilizzo e di errore associati all'installazione sul tuo
        dispositivo, scrivi all'e-mail indicata sotto. Ai sensi della LGPD, del
        GDPR e di leggi simili puoi anche opporti al trattamento e chiedere
        informazioni su di esso. Per i dati trattati da Google (annunci,
        Firebase), usa le impostazioni del tuo account Google e disattiva la
        raccolta in Altro → Privacy.
      </p>

      <h2>11. Sicurezza</h2>
      <p>
        L'app non ha un account né una password propri. Per proteggere i dati
        dei tuoi clienti, usa il blocco schermo sul dispositivo, tieni Android
        aggiornato e custodisci con cura i file di backup e i PDF che generi.
      </p>

      <h2>12. Modifiche a questa informativa</h2>
      <p>
        Questa informativa può essere aggiornata. La data in alto indica la
        versione più recente e, se la modifica è rilevante, ti avviseremo
        nell'app.
      </p>

      <h2>13. Contatti</h2>
      <p>
        Per domande relative alla privacy, scrivi a
        <strong> contato@jfcoder.com</strong>.
      </p>
    </>
  );
}
