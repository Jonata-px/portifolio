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
      <h1>GİZLİLİK POLİTİKASI — Mestre da Dedetização (Haşere Kontrol Ustası)</h1>

      <p>
        <strong>Son güncelleme:</strong> 2 Aralık 2026
      </p>

      <p>
        Mestre da Dedetização (“uygulama”, paket com.jfcoder.mestredadedetizacao)
        JF Coder tarafından geliştirilir ve haşere kontrolü ile su deposu
        temizliği hizmeti verenlere işleri planlamada, yapılanları kaydetmede ve
        müşterinin ekranda imzaladığı numaralı hizmet kaydını düzenlemede yardımcı
        olur. Uygulama hesap, kayıt ve kendi sunucusu olmadan çalışır. Bu politika,
        uygulamanın hangi verileri kullandığını ve nasıl kullandığını açıklar.
      </p>

      <p>Uygulamayı kullanarak bu politikayı kabul etmiş olursunuz.</p>

      <h2>1. Girdiğiniz veriler</h2>
      <p>
        Müşteriler (ad, telefon, adres ve notlar), hizmet verilen mekânlar ve su
        depoları, planlanan ve tamamlanan işler, haşereler, uygulanan ürünler (ad,
        etkin madde, ruhsat, panzehir ve miktar), garantiler, numaralı hizmet
        kayıtları ve belgeler, makbuzlar, ödemeler, iş fotoğrafları, müşterinin ve
        teknisyenin <strong>imzaları</strong> ile işletmenizin mesleki bilgileri
        (ticari unvan, ruhsatlar, teknisyen sicili, zehir danışma merkezi telefonu
        ve Pix anahtarı){" "}
        <strong>yalnızca cihazınızda saklanır</strong>. Geliştirici bu verileri
        almaz, hiçbir sunucuya göndermez ve bunlara erişemez.
      </p>
      <p>
        Fotoğraflar ve imzalar mekânı gösterebilir veya müşteriyi tanımlayabilir.
        Hangi müşteri verilerini ve fotoğraflarını gireceğinize siz karar verirsiniz
        ve bunları yasalara (LGPD (Brezilya) veya KVKK ve GDPR gibi) uygun şekilde
        işlemekten siz sorumlusunuz; örneğin müşterilerinize bu verileri
        sakladığınızı bildirerek. Düzenlenmiş hizmet kayıtları uygulamada
        düzenlenemez (düzeltmek için yenisini düzenlersiniz) ve mesleğiniz kayıtların
        belirli bir süre saklanmasını gerektiriyorsa, yedekleme ve saklama size aittir.
        Verileri istediğiniz zaman uygulamadaki kayıtları silerek, Android
        ayarlarından uygulama verilerini temizleyerek veya uygulamayı kaldırarak
        silebilirsiniz.
      </p>

      <h2>2. PDF’ler, yedekleme, WhatsApp ve haritalar</h2>
      <p>
        Bir hizmet kaydını, belgeyi veya makbuzu <strong>PDF</strong> olarak
        oluşturduğunuzda (fotoğrafları ve imzayı içerebilir), bir garanti bildirimi
        gönderdiğinizde veya bir <strong>yedek</strong> dışa aktardığınızda,
        uygulama dosyayı veya metni oluşturur ve Android’in paylaşım ekranını açar.
        Hedef (WhatsApp, e-posta, Google Drive vb.) sizin tarafınızdan seçilir ve o
        hizmetin gizlilik politikasına tabidir. Geliştiricinin içeriğe erişimi yoktur.
      </p>
      <p>
        Yedek dosyası <strong>şifrelenmez</strong> ve müşterilerinizin verileri dahil
        tüm verilerinizi içerir. Güvenli bir yerde saklayın ve artık gerekmediğinde
        silin.
      </p>
      <p>
        WhatsApp, arama ve harita düğmeleri yalnızca seçtiğiniz uygulamayı mesaj
        veya adres önceden doldurulmuş olarak açar. Gönderimi o uygulama yapar;
        Mestre da Dedetização kendiliğinden mesaj göndermez. Pix “kopyala ve
        yapıştır” kodu (Brezilya’ya özgü bir ödeme yöntemi) girdiğiniz anahtardan
        cihazda üretilir ve uygulama tarafından hiç kimseye gönderilmez.
      </p>

      <h2>3. Fotoğraflar, dosyalar ve izinler</h2>
      <p>
        İş fotoğraflarını kameradan veya galeriden, sistem seçicisi üzerinden siz
        seçersiniz ve uygulamanın klasörüne kopyalanır. Uygulama fotoğraflarınıza
        genel erişim veya konumunuzu istemez. İnternet erişimi; reklamlar, satın
        almalar, güncelleme kontrolleri ve 5. bölümde açıklanan kullanım ve çökme
        verileri için kullanılır.
      </p>

      <h2>4. Reklamlar (Google AdMob)</h2>
      <p>
        Ücretsiz planda uygulama Google AdMob reklamları gösterir. Bunun için Google
        aşağıdaki gibi cihaz bilgilerini toplayabilir ve kullanabilir:
      </p>
      <ul>
        <li>Reklam kimliği;</li>
        <li>Yaklaşık IP adresi;</li>
        <li>Cihaz modeli ve teknik bilgiler;</li>
        <li>Reklamlarla etkileşimler.</li>
      </ul>
      <p>
        Bu bilgiler reklamları göstermek ve ölçmek ve sahtekârlığı önlemek için
        kullanılır. Bu toplama işlemini Mestre da Dedetização değil, Google yapar.
        Müşterilerinizin verileri uygulama tarafından Google’a{" "}
        <strong>asla</strong> gönderilmez.
      </p>

      <h3>4.1 Onay</h3>
      <p>
        Yasaların gerektirdiği durumlarda (Avrupa Ekonomik Alanı, Birleşik Krallık
        ve LGPD (Brezilya) kapsamında olduğu gibi) uygulama, reklam göstermeden önce
        onayınızı ister. Onay olmadan uygulama yalnızca kişiselleştirilmemiş reklam
        ister. Bu tercihi <strong>Daha fazla → Gizlilik</strong> bölümünde (mevcut
        olduğunda) gözden geçirebilir, reklam kimliğini Android ayarlarından
        sıfırlayabilir veya devre dışı bırakabilirsiniz.
      </p>
      <p>
        Daha fazla bilgi: <Ext href={LINK_ADS}>{LINK_ADS}</Ext>
      </p>

      <h2>5. Kullanım ve çökme verileri (Firebase)</h2>
      <p>
        Hataları düzeltmek ve kullanıcıların nerede zorlandığını anlamak için
        uygulama, Google hizmetleri olan <strong>Firebase Analytics</strong> ve{" "}
        <strong>Firebase Crashlytics</strong>’i kullanabilir. Bunlar şunları
        alabilir:
      </p>
      <ul>
        <li>
          “Kayıt tamamlandı”, “hizmet kaydı düzenlendi” veya “Pro plan ekranı
          görüntülendi” gibi, yazılmış hiçbir metin içermeyen uygulama kullanım
          olayları;
        </li>
        <li>
          Uygulama sürümü, cihaz modeli ve sistem sürümüyle birlikte çökme raporları
          (uygulamanın çöktüğünde ne yaptığı);
        </li>
        <li>Bir Firebase kurulum kimliği ve cihazın yaklaşık ülkesi.</li>
      </ul>
      <p>
        Bu veriler ad, telefon, e-posta, adres, fotoğraf, tutar veya müşterilerinizin
        herhangi bir verisini <strong>içermez</strong>.
      </p>
      <p>
        <strong>Avrupa Birliği, Avrupa Ekonomik Alanı, Birleşik Krallık ve
        İsviçre:</strong> uygulama bu verileri yalnızca sorduktan ve siz kabul
        ettikten sonra gönderir. <strong>Diğer ülkelerde:</strong> gönderim varsayılan
        olarak açıktır ve istediğiniz zaman <strong>Daha fazla → Gizlilik</strong>
        bölümünden kapatabilirsiniz. Reddetmek veya kapatmak uygulamadan hiçbir
        işlevi kaldırmaz. Daha fazla bilgi:{" "}
        <Ext href={LINK_FIREBASE}>{LINK_FIREBASE}</Ext>
      </p>

      <h2>6. Pro plan (Google Play)</h2>
      <p>
        Uygulama, reklamları kaldıran ve ek özelliklerin kilidini açan (daha fazla
        müşteri, PDF’lerde filigran olmaması ile garanti ve bir sonraki temizlik
        hatırlatmaları gibi), otomatik yenilenen aylık veya yıllık abonelik olarak
        bir Pro plan sunar. Abonelik ve faturalandırma tamamen{" "}
        <strong>Google Play</strong> tarafından yürütülür. Uygulama ödeme
        bilgilerinizi (kart gibi) almaz ve saklamaz. İstediğiniz zaman Google Play ›
        Ödemeler ve abonelikler bölümünden iptal edebilirsiniz.
      </p>
      <p>
        Pro’nun etkin olup olmadığını öğrenmek için uygulama Google Play’i sorgular
        ve çevrimdışı çalışabilmek için cihazınızda yalnızca hangi plana sahip
        olduğunuzu ve mağazanın son onay tarihini saklar. Bunların hiçbiri
        geliştiricinin sunucularına gönderilmez. Daha fazla bilgi için{" "}
        <Ext href={LINK_GOOGLE}>Google Gizlilik Politikası</Ext>.
      </p>
      <p>
        Pro planda reklam yoktur ve 4. bölümde açıklanan veri paylaşımı da yoktur.
      </p>

      <h2>7. Bildirimler ve güncellemeler</h2>
      <p>
        Garanti ve bir sonraki temizlik hatırlatmaları (Pro plan), cihazın kendisinde
        planlanan <strong>yerel</strong> bildirimlerdir; bunun için hiçbir veri
        gönderilmez. Uygulama bildirim iznini yalnızca bu özelliği açtığınızda ister
        ve özelliği uygulamadan veya Android ayarlarından kapatabilirsiniz.
        Uygulama ayrıca güncellemeyi kolaylaştırmak için Google Play’e yeni bir
        sürüm olup olmadığını sorar; bunu Google Play yapar ve geliştirici bu
        kontrolden hiçbir veri almaz.
      </p>

      <h2>8. Verileri ne kadar süre saklıyoruz</h2>
      <p>
        Uygulama verileri siz silene kadar cihazınızda kalır. Firebase verileri
        Google’ın standart saklama sürelerine tabidir.
      </p>

      <h2>9. Çocuklar</h2>
      <p>
        Uygulama yetişkin profesyonellere yöneliktir ve 18 yaşın altındaki kişilere
        yönelik değildir. Uygulama çocuklardan doğrudan veri toplamaz.
      </p>

      <h2>10. Haklarınız (LGPD (Brezilya), KVKK ve GDPR)</h2>
      <p>
        Uygulama verileri cihazınızda kaldığı için bunlar üzerinde tam kontrole
        sahipsiniz: istediğiniz zaman düzenleyebilir, silebilir veya
        yedekleyebilirsiniz. Cihazınızın kurulumuna bağlı kullanım ve çökme
        verilerine erişim, düzeltme veya silme talep etmek için aşağıdaki e-postaya
        yazın. LGPD (Brezilya), GDPR ve benzeri yasalar kapsamında ayrıca işlemeye
        itiraz edebilir ve bu konuda bilgi isteyebilirsiniz. Google tarafından
        işlenen veriler (reklamlar, Firebase) için Google hesabınızın ayarlarını
        kullanın ve Daha fazla → Gizlilik bölümünden toplamayı kapatın.
      </p>

      <h2>11. Güvenlik</h2>
      <p>
        Uygulamanın kendi hesabı veya parolası yoktur. Müşterilerinizin verilerini
        korumak için cihazda ekran kilidi kullanın, Android’i güncel tutun ve
        oluşturduğunuz yedek dosyalarına ve PDF’lere özen gösterin.
      </p>

      <h2>12. Bu politikadaki değişiklikler</h2>
      <p>
        Bu politika güncellenebilir. Üstteki tarih en son sürümü gösterir ve önemli
        değişikliklerde sizi uygulama içinde bilgilendireceğiz.
      </p>

      <h2>13. İletişim</h2>
      <p>
        Gizlilikle ilgili sorularınız için şu adrese e-posta gönderin:
        <strong> contato@jfcoder.com</strong>.
      </p>
    </>
  );
}
