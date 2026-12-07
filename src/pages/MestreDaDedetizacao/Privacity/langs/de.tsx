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
      <h1>DATENSCHUTZERKLÄRUNG — Mestre da Dedetização (Schädlingsbekämpfungs-Meister)</h1>

      <p>
        <strong>Zuletzt aktualisiert:</strong> 2. Dezember 2026
      </p>

      <p>
        Mestre da Dedetização („App“, Paket com.jfcoder.mestredadedetizacao)
        wird von JF Coder entwickelt und hilft Menschen, die Schädlingsbekämpfung
        und Wassertankreinigung anbieten, Aufträge zu planen, das Erledigte zu
        dokumentieren und einen nummerierten Nachweis auszustellen, den der
        Kunde auf dem Display unterschreibt. Die App funktioniert ohne Konto,
        ohne Registrierung und ohne eigenen Server. Diese Erklärung beschreibt,
        welche Daten die App verwendet und wie.
      </p>

      <p>Mit der Nutzung der App stimmst du dieser Erklärung zu.</p>

      <h2>1. Daten, die du eingibst</h2>
      <p>
        Kunden (Name, Telefon, Adresse und Notizen), Einsatzorte und Wassertanks,
        geplante und erledigte Aufträge, Schädlinge, verwendete Produkte (Name,
        Wirkstoff, Zulassung, Gegenmittel und Menge), Garantien, nummerierte
        Nachweise und Zertifikate, Quittungen, Zahlungen, Auftragsfotos, die
        <strong> Unterschriften</strong> von Kunde und Techniker sowie die
        beruflichen Angaben deines Betriebs (Firmenname, Genehmigungen,
        Technikerregistrierung, Telefonnummer der Giftnotrufzentrale und
        Zahlungsschlüssel) werden{" "}
        <strong>nur auf deinem Gerät gespeichert</strong>. Der Entwickler
        erhält diese Daten nicht, sendet sie an keinen Server und hat keine
        Möglichkeit, darauf zuzugreifen.
      </p>
      <p>
        Fotos und Unterschriften können den Einsatzort zeigen oder den Kunden
        identifizieren. Du entscheidest, welche Kundendaten und Fotos du
        erfasst, und bist dafür verantwortlich, sie gesetzeskonform zu
        verarbeiten (etwa nach der DSGVO oder der LGPD (Brasilien)), zum
        Beispiel indem du deine Kunden darüber informierst, dass du diese Daten
        speicherst. Ausgestellte Nachweise können in der App nicht bearbeitet
        werden (zum Korrigieren stellst du einen neuen aus), und wenn dein
        Beruf verlangt, Aufzeichnungen über einen bestimmten Zeitraum
        aufzubewahren, liegen Sicherung und Aufbewahrung bei dir. Du kannst die
        Daten jederzeit löschen, indem du Einträge in der App entfernst, die
        App-Daten in den Android-Einstellungen löschst oder die App
        deinstallierst.
      </p>

      <h2>2. PDFs, Sicherung, WhatsApp und Karten</h2>
      <p>
        Wenn du einen Nachweis, ein Zertifikat oder eine Quittung als{" "}
        <strong>PDF</strong> erstellst (das die Fotos und die Unterschrift
        enthalten kann), einen Garantiehinweis sendest oder eine{" "}
        <strong>Sicherung</strong> exportierst, erstellt die App die Datei oder
        den Text und öffnet das Android-Menü „Teilen“. Das Ziel (WhatsApp,
        E-Mail, Google Drive usw.) wählst du selbst, und es unterliegt der
        Datenschutzerklärung dieses Dienstes. Der Entwickler hat keinen Zugriff
        auf den Inhalt.
      </p>
      <p>
        Die Sicherungsdatei ist <strong>nicht verschlüsselt</strong> und enthält
        alle deine Daten, auch die deiner Kunden. Bewahre sie an einem sicheren
        Ort auf und lösche sie, wenn du sie nicht mehr brauchst.
      </p>
      <p>
        Die Schaltflächen für WhatsApp, Anruf und Karte öffnen nur die von dir
        gewählte App, wobei Nachricht oder Adresse bereits ausgefüllt sind. Das
        Senden übernimmt diese App; die App versendet von sich aus keine
        Nachrichten. Der Pix-Code „Kopieren und Einfügen“ (ein brasilianisches
        Zahlungsverfahren) wird auf dem Gerät aus dem von dir eingegebenen
        Schlüssel erzeugt und von der App an niemanden gesendet.
      </p>

      <h2>3. Fotos, Dateien und Berechtigungen</h2>
      <p>
        Auftragsfotos wählst du selbst über die Kamera oder die Galerie mit der
        Systemauswahl aus, und sie werden in den Ordner der App kopiert. Die App
        verlangt weder allgemeinen Zugriff auf deine Fotos noch auf deinen
        Standort. Der Internetzugriff wird für Werbung, Käufe, die Prüfung auf
        Updates und für die in Abschnitt 5 beschriebenen Nutzungs- und
        Absturzdaten verwendet.
      </p>

      <h2>4. Werbung (Google AdMob)</h2>
      <p>
        Im kostenlosen Tarif zeigt die App Werbung von Google AdMob. Dafür kann
        Google Geräteinformationen erfassen und verwenden, zum Beispiel:
      </p>
      <ul>
        <li>Werbe-ID;</li>
        <li>Ungefähre IP-Adresse;</li>
        <li>Gerätemodell und technische Informationen;</li>
        <li>Interaktionen mit Werbeanzeigen.</li>
      </ul>
      <p>
        Diese Informationen werden verwendet, um Werbung anzuzeigen und zu
        messen und um Betrug zu verhindern. Diese Erfassung erfolgt durch Google,
        nicht durch die App. Daten deiner Kunden werden von der App{" "}
        <strong>niemals</strong> an Google gesendet.
      </p>

      <h3>4.1 Einwilligung</h3>
      <p>
        Wo es gesetzlich vorgeschrieben ist (etwa im Europäischen Wirtschaftsraum,
        im Vereinigten Königreich und nach der LGPD), fragt die App vor der
        Anzeige von Werbung nach deiner Einwilligung. Ohne Einwilligung fordert
        die App nur nicht personalisierte Werbung an. Du kannst diese Wahl unter{" "}
        <strong>Mehr → Datenschutz</strong> (sofern verfügbar) überprüfen und die
        Werbe-ID in den Android-Einstellungen zurücksetzen oder deaktivieren.
      </p>
      <p>
        Mehr erfährst du hier: <Ext href={LINK_ADS}>{LINK_ADS}</Ext>
      </p>

      <h2>5. Nutzungs- und Absturzdaten (Firebase)</h2>
      <p>
        Um Fehler zu beheben und zu verstehen, wo Nutzer Schwierigkeiten haben,
        kann die App <strong>Firebase Analytics</strong> und{" "}
        <strong>Firebase Crashlytics</strong> verwenden, Dienste von Google. Sie
        können Folgendes erhalten:
      </p>
      <ul>
        <li>
          Nutzungsereignisse der App, etwa „Registrierung abgeschlossen“,
          „Nachweis ausgestellt“ oder „Pro-Tarif-Bildschirm angesehen“, ohne
          eingegebenen Text;
        </li>
        <li>
          Absturzberichte (was die App tat, als sie ausfiel), mit der
          App-Version sowie Gerätemodell und Betriebssystemversion;
        </li>
        <li>
          Eine Firebase-Installations-ID und das ungefähre Land des Geräts.
        </li>
      </ul>
      <p>
        Diese Daten <strong>enthalten keine</strong> Namen, Telefonnummern,
        E-Mail-Adressen, Adressen, Fotos, Beträge oder sonstigen Daten deiner
        Kunden.
      </p>
      <p>
        <strong>Europäische Union, Europäischer Wirtschaftsraum, Vereinigtes
        Königreich und Schweiz:</strong> Die App sendet diese Daten erst, nachdem
        sie gefragt hat und du zugestimmt hast. <strong>In allen anderen
        Ländern:</strong> Das Senden ist standardmäßig eingeschaltet, und du
        kannst es jederzeit unter <strong>Mehr → Datenschutz</strong>{" "}
        ausschalten. Ablehnen oder Ausschalten nimmt der App keine Funktion
        weg. Mehr erfährst du hier:{" "}
        <Ext href={LINK_FIREBASE}>{LINK_FIREBASE}</Ext>
      </p>

      <h2>6. Pro-Tarif (Google Play)</h2>
      <p>
        Die App bietet einen Pro-Tarif als Monats- oder Jahresabo mit
        automatischer Verlängerung an, der die Werbung entfernt und Extras
        freischaltet (etwa mehr Kunden, kein Wasserzeichen in den PDFs sowie
        Erinnerungen an Garantie und nächste Reinigung). Abo und Abrechnung
        laufen vollständig über <strong>Google Play</strong>. Die App erhält
        oder speichert deine Zahlungsdaten (wie Kartennummern) nicht. Du kannst
        jederzeit in Google Play › Zahlungen und Abos kündigen.
      </p>
      <p>
        Um zu wissen, ob Pro aktiv ist, fragt die App Google Play ab und
        speichert auf deinem Gerät nur, welchen Tarif du hast und das Datum der
        letzten Bestätigung durch den Store, damit sie offline funktioniert.
        Nichts davon wird an Server des Entwicklers gesendet. Mehr dazu in der{" "}
        <Ext href={LINK_GOOGLE}>Datenschutzerklärung von Google</Ext>.
      </p>
      <p>
        Im Pro-Tarif gibt es keine Werbung und keine der in Abschnitt 4
        beschriebenen Datenweitergaben.
      </p>

      <h2>7. Mitteilungen und Updates</h2>
      <p>
        Erinnerungen an Garantie und nächste Reinigung (Pro-Tarif) sind{" "}
        <strong>lokale</strong> Mitteilungen, die auf dem Gerät selbst geplant
        werden; dafür werden keine Daten gesendet. Die App fragt die Berechtigung
        für Mitteilungen nur ab, wenn du diese Funktion einschaltest, und du
        kannst sie in der App oder in den Android-Einstellungen ausschalten. Die
        App fragt außerdem bei Google Play nach, ob eine neue Version verfügbar
        ist, um das Aktualisieren zu erleichtern; das übernimmt Google Play, und
        der Entwickler erhält keine Daten aus dieser Prüfung.
      </p>

      <h2>8. Wie lange wir Daten speichern</h2>
      <p>
        Die Daten der App bleiben auf deinem Gerät, bis du sie löschst. Die
        Firebase-Daten unterliegen den üblichen Aufbewahrungsfristen von Google.
      </p>

      <h2>9. Kinder</h2>
      <p>
        Die App richtet sich an erwachsene Fachkräfte und nicht an Personen unter
        18 Jahren. Die App erfasst keine Daten direkt von Kindern.
      </p>

      <h2>10. Deine Rechte (DSGVO und LGPD)</h2>
      <p>
        Da die Daten der App auf deinem Gerät bleiben, hast du die volle
        Kontrolle darüber: Du kannst sie jederzeit bearbeiten, löschen oder
        sichern. Um Auskunft, Berichtigung oder Löschung der Nutzungs- und
        Absturzdaten zu verlangen, die der Installation auf deinem Gerät
        zugeordnet sind, schreibe an die unten genannte E-Mail-Adresse. Nach
        Datenschutzgesetzen wie der DSGVO und der LGPD kannst du außerdem der
        Verarbeitung widersprechen und Informationen darüber verlangen. Für Daten,
        die Google verarbeitet (Werbung, Firebase), nutze die Einstellungen
        deines Google-Kontos und schalte die Erfassung unter Mehr → Datenschutz
        aus.
      </p>

      <h2>11. Sicherheit</h2>
      <p>
        Die App hat kein eigenes Konto und kein eigenes Passwort. Um die Daten
        deiner Kunden zu schützen, nutze eine Bildschirmsperre auf dem Gerät,
        halte Android auf dem neuesten Stand und gehe sorgfältig mit allen
        Sicherungsdateien und PDFs um, die du erstellst.
      </p>

      <h2>12. Änderungen dieser Erklärung</h2>
      <p>
        Diese Erklärung kann aktualisiert werden. Das Datum oben zeigt die
        neueste Version, und bei wesentlichen Änderungen informieren wir dich in
        der App.
      </p>

      <h2>13. Kontakt</h2>
      <p>
        Bei Fragen zum Datenschutz schreibe eine E-Mail an
        <strong> contato@jfcoder.com</strong>.
      </p>
    </>
  );
}
