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
      <h1>POLITYKA PRYWATNOŚCI — Mestre da Dedetização (Mistrz Dezynsekcji)</h1>

      <p>
        <strong>Ostatnia aktualizacja:</strong> 2 grudnia 2026 r.
      </p>

      <p>
        Mestre da Dedetização („aplikacja”, pakiet com.jfcoder.mestredadedetizacao)
        jest tworzona przez JF Coder i pomaga osobom świadczącym usługi
        zwalczania szkodników oraz czyszczenia zbiorników na wodę planować
        zlecenia, zapisywać wykonane prace i wystawiać numerowane potwierdzenie
        wykonania usługi, podpisane przez klienta na ekranie. Aplikacja działa bez
        konta, bez rejestracji i bez własnego serwera. Ta polityka wyjaśnia, jakie
        dane wykorzystuje aplikacja i w jaki sposób.
      </p>

      <p>Korzystając z aplikacji, akceptujesz tę politykę.</p>

      <h2>1. Dane, które wprowadzasz</h2>
      <p>
        Klienci (imię i nazwisko, telefon, adres i uwagi), miejsca usług i
        zbiorniki na wodę, zaplanowane i wykonane usługi, szkodniki, zastosowane
        środki (nazwa, substancja czynna, rejestracja, antidotum i ilość),
        gwarancje, numerowane potwierdzenia i certyfikaty, pokwitowania,
        płatności, zdjęcia z usług, <strong>podpisy</strong> klienta i technika
        oraz dane zawodowe Twojej firmy (nazwa firmy, licencje, rejestr
        technika, telefon ośrodka toksykologicznego i klucz Pix) są{" "}
        <strong>przechowywane wyłącznie na Twoim urządzeniu</strong>. Twórca nie
        otrzymuje tych danych, nie wysyła ich na żaden serwer i nie ma do nich
        dostępu.
      </p>
      <p>
        Zdjęcia i podpisy mogą pokazywać miejsce usługi lub identyfikować
        klienta. To Ty decydujesz, jakie dane klientów i zdjęcia wprowadzasz, i
        odpowiadasz za ich przetwarzanie zgodnie z prawem (takim jak LGPD (Brazylia)
        czy RODO), na przykład informując swoich klientów, że przechowujesz te
        dane. Wystawionych potwierdzeń nie można edytować w aplikacji (aby je
        poprawić, wystawiasz nowe), a jeśli Twoja działalność wymaga
        przechowywania dokumentacji przez określony czas, kopia zapasowa i
        przechowywanie leżą po Twojej stronie. Możesz je usunąć w dowolnym
        momencie, kasując rekordy w aplikacji, czyszcząc dane aplikacji w
        ustawieniach Androida lub odinstalowując aplikację.
      </p>

      <h2>2. PDF-y, kopia zapasowa, WhatsApp i mapy</h2>
      <p>
        Gdy generujesz potwierdzenie, certyfikat lub pokwitowanie w formacie{" "}
        <strong>PDF</strong> (mogą zawierać zdjęcia i podpis), wysyłasz
        informację o gwarancji lub eksportujesz <strong>kopię zapasową</strong>,
        aplikacja tworzy plik lub tekst i otwiera menu udostępniania Androida.
        Miejsce docelowe (WhatsApp, e-mail, Google Drive itp.) wybierasz Ty i
        obowiązuje je polityka prywatności danej usługi. Twórca nie ma dostępu do
        zawartości.
      </p>
      <p>
        Plik kopii zapasowej <strong>nie jest szyfrowany</strong> i zawiera
        wszystkie Twoje dane, w tym dane Twoich klientów. Przechowuj go w
        bezpiecznym miejscu i usuń, gdy przestanie być potrzebny.
      </p>
      <p>
        Przyciski WhatsApp, połączenia i mapy jedynie otwierają wybraną przez
        Ciebie aplikację z już wypełnioną wiadomością lub adresem. Wysyłkę
        wykonuje ta aplikacja; Mestre da Dedetização nie wysyła wiadomości
        samodzielnie. Kod Pix „kopiuj i wklej” (brazylijska metoda płatności)
        jest generowany na urządzeniu na podstawie wprowadzonego przez Ciebie
        klucza i aplikacja nikomu go nie wysyła.
      </p>

      <h2>3. Zdjęcia, pliki i uprawnienia</h2>
      <p>
        Zdjęcia z usług wybierasz Ty, z aparatu lub galerii, za pomocą selektora
        systemowego, a następnie są kopiowane do folderu aplikacji. Aplikacja nie
        prosi o ogólny dostęp do Twoich zdjęć ani o Twoją lokalizację. Dostęp do
        internetu służy do reklam, zakupów, sprawdzania aktualizacji oraz do
        wysyłania danych o użyciu i awariach opisanych w sekcji 5.
      </p>

      <h2>4. Reklamy (Google AdMob)</h2>
      <p>
        W planie bezpłatnym aplikacja wyświetla reklamy Google AdMob. W tym celu
        Google może zbierać i wykorzystywać informacje o urządzeniu, takie jak:
      </p>
      <ul>
        <li>Identyfikator reklamowy;</li>
        <li>Przybliżony adres IP;</li>
        <li>Model urządzenia i informacje techniczne;</li>
        <li>Interakcje z reklamami.</li>
      </ul>
      <p>
        Te informacje służą do wyświetlania i mierzenia reklam oraz do
        zapobiegania nadużyciom. Zbieranie to odbywa się po stronie Google, a nie
        Mestre da Dedetização. Dane Twoich klientów <strong>nigdy</strong> nie
        są wysyłane przez aplikację do Google.
      </p>

      <h3>4.1 Zgoda</h3>
      <p>
        Gdy wymaga tego prawo (np. w Europejskim Obszarze Gospodarczym, w
        Wielkiej Brytanii i na podstawie LGPD (Brazylia)), aplikacja prosi o
        Twoją zgodę przed wyświetleniem reklam. Bez zgody aplikacja żąda tylko
        reklam niespersonalizowanych. Możesz zmienić ten wybór w{" "}
        <strong>Więcej → Prywatność</strong> (gdy jest dostępne) oraz
        zresetować lub wyłączyć identyfikator reklamowy w ustawieniach Androida.
      </p>
      <p>
        Dowiedz się więcej: <Ext href={LINK_ADS}>{LINK_ADS}</Ext>
      </p>

      <h2>5. Dane o użyciu i awariach (Firebase)</h2>
      <p>
        Aby naprawiać błędy i zrozumieć, z czym użytkownicy mają trudności,
        aplikacja może korzystać z <strong>Firebase Analytics</strong> i{" "}
        <strong>Firebase Crashlytics</strong>, usług Google. Mogą one otrzymywać:
      </p>
      <ul>
        <li>
          Zdarzenia użycia aplikacji, takie jak „rejestracja zakończona”,
          „potwierdzenie wystawione” lub „wyświetlono ekran planu Pro”, bez
          żadnego wpisanego tekstu;
        </li>
        <li>
          Raporty o awariach (co aplikacja robiła w chwili awarii), z wersją
          aplikacji, modelem urządzenia i wersją systemu;
        </li>
        <li>
          Identyfikator instalacji Firebase i przybliżony kraj urządzenia.
        </li>
      </ul>
      <p>
        Te dane <strong>nie zawierają</strong> imion i nazwisk, numerów
        telefonów, adresów e-mail, adresów, zdjęć, kwot ani żadnych danych Twoich
        klientów.
      </p>
      <p>
        <strong>Unia Europejska, Europejski Obszar Gospodarczy, Wielka Brytania i
        Szwajcaria:</strong> aplikacja wysyła te dane dopiero po zapytaniu i
        Twojej akceptacji. <strong>W pozostałych krajach:</strong> wysyłanie jest
        domyślnie włączone i możesz je w każdej chwili wyłączyć w{" "}
        <strong>Więcej → Prywatność</strong>. Odmowa lub wyłączenie nie odbiera
        aplikacji żadnej funkcji. Dowiedz się więcej:{" "}
        <Ext href={LINK_FIREBASE}>{LINK_FIREBASE}</Ext>
      </p>

      <h2>6. Plan Pro (Google Play)</h2>
      <p>
        Aplikacja oferuje plan Pro w formie miesięcznej lub rocznej subskrypcji
        z automatycznym odnawianiem, który usuwa reklamy i odblokowuje dodatkowe
        funkcje (takie jak więcej klientów, brak znaku wodnego w PDF-ach oraz
        przypomnienia o gwarancji i kolejnym czyszczeniu). Subskrypcję i
        rozliczenia obsługuje w całości <strong>Google Play</strong>. Aplikacja
        nie otrzymuje ani nie przechowuje Twoich danych płatniczych (takich jak
        karta czy boleto). Możesz anulować w dowolnym momencie w Google Play ›
        Płatności i subskrypcje.
      </p>
      <p>
        Aby sprawdzić, czy Pro jest aktywny, aplikacja odpytuje Google Play i
        zapisuje na Twoim urządzeniu tylko informację o posiadanym planie oraz
        datę ostatniego potwierdzenia przez sklep, aby działać bez internetu.
        Nic z tego nie jest wysyłane na serwery twórcy. Dowiedz się więcej w{" "}
        <Ext href={LINK_GOOGLE}>Polityce prywatności Google</Ext>.
      </p>
      <p>
        W planie Pro nie ma reklam ani udostępniania danych opisanego w sekcji 4.
      </p>

      <h2>7. Powiadomienia i aktualizacje</h2>
      <p>
        Przypomnienia o gwarancji i kolejnym czyszczeniu (plan Pro) to
        powiadomienia <strong>lokalne</strong>, planowane na samym urządzeniu;
        żadne dane nie są w tym celu wysyłane. Aplikacja prosi o uprawnienie do
        powiadomień tylko wtedy, gdy włączasz tę funkcję, a możesz ją wyłączyć w
        aplikacji lub w ustawieniach Androida. Aplikacja pyta też Google Play, czy
        jest dostępna nowa wersja, aby ułatwić aktualizację; robi to Google Play,
        a twórca nie otrzymuje żadnych danych z tego sprawdzenia.
      </p>

      <h2>8. Jak długo przechowujemy dane</h2>
      <p>
        Dane aplikacji pozostają na Twoim urządzeniu, dopóki ich nie usuniesz.
        Dane Firebase podlegają standardowym okresom przechowywania Google.
      </p>

      <h2>9. Dzieci</h2>
      <p>
        Aplikacja jest skierowana do dorosłych profesjonalistów i nie jest
        przeznaczona dla osób poniżej 18. roku życia. Aplikacja nie zbiera danych
        bezpośrednio od dzieci.
      </p>

      <h2>10. Twoje prawa (LGPD (Brazylia) i RODO)</h2>
      <p>
        Ponieważ dane aplikacji pozostają na Twoim urządzeniu, masz nad nimi
        pełną kontrolę: możesz je w każdej chwili edytować, usuwać lub tworzyć ich
        kopię zapasową. Aby zażądać dostępu, sprostowania lub usunięcia danych o
        użyciu i awariach powiązanych z instalacją na Twoim urządzeniu, napisz na
        poniższy adres e-mail. Na podstawie LGPD (Brazylia), RODO i podobnych
        przepisów możesz też sprzeciwić się przetwarzaniu i poprosić o informacje
        na jego temat. W przypadku danych przetwarzanych przez Google (reklamy,
        Firebase) skorzystaj z ustawień swojego konta Google i wyłącz zbieranie w
        Więcej → Prywatność.
      </p>

      <h2>11. Bezpieczeństwo</h2>
      <p>
        Aplikacja nie ma własnego konta ani hasła. Aby chronić dane swoich
        klientów, używaj blokady ekranu na urządzeniu, aktualizuj Androida i
        dbaj o pliki kopii zapasowej oraz generowane PDF-y.
      </p>

      <h2>12. Zmiany w tej polityce</h2>
      <p>
        Ta polityka może być aktualizowana. Data na górze wskazuje najnowszą
        wersję, a w przypadku istotnych zmian poinformujemy o tym w aplikacji.
      </p>

      <h2>13. Kontakt</h2>
      <p>
        W sprawach dotyczących prywatności napisz na adres e-mail
        <strong> contato@jfcoder.com</strong>.
      </p>
    </>
  );
}
