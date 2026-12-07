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
      <h1>KEBIJAKAN PRIVASI — Mestre da Dedetização (Master Pengendalian Hama)</h1>

      <p>
        <strong>Terakhir diperbarui:</strong> 2 Desember 2026
      </p>

      <p>
        Mestre da Dedetização (“aplikasi”, paket com.jfcoder.mestredadedetizacao)
        dikembangkan oleh JF Coder dan membantu para penyedia jasa pengendalian
        hama dan pembersihan tangki air menjadwalkan pekerjaan, mencatat apa yang
        telah dikerjakan, dan menerbitkan bukti pelaksanaan bernomor yang
        ditandatangani pelanggan di layar. Aplikasi ini berjalan tanpa akun, tanpa
        pendaftaran, dan tanpa server sendiri. Kebijakan ini menjelaskan data apa
        yang digunakan aplikasi dan bagaimana penggunaannya.
      </p>

      <p>Dengan menggunakan aplikasi, Anda menyetujui kebijakan ini.</p>

      <h2>1. Data yang Anda masukkan</h2>
      <p>
        Pelanggan (nama, telepon, alamat, dan catatan), lokasi dan tangki air,
        layanan yang dijadwalkan dan yang sudah selesai, hama, produk yang
        digunakan (nama, bahan aktif, registrasi, antidot, dan jumlah), garansi,
        bukti pelaksanaan dan sertifikat bernomor, kuitansi, pembayaran, foto
        pekerjaan, <strong>tanda tangan</strong> pelanggan dan teknisi, serta data
        profesional usaha Anda (nama badan usaha, izin, registrasi teknisi,
        telepon pusat informasi keracunan, dan kunci pembayaran){" "}
        <strong>hanya disimpan di perangkat Anda</strong>. Pengembang tidak
        menerima data ini, tidak mengirimkannya ke server mana pun, dan tidak
        memiliki cara untuk mengaksesnya.
      </p>
      <p>
        Foto dan tanda tangan dapat memperlihatkan lokasi atau mengidentifikasi
        pelanggan. Anda yang menentukan data pelanggan dan foto apa yang
        dimasukkan, dan Anda bertanggung jawab menanganinya sesuai hukum (seperti
        GDPR atau LGPD (Brasil)), misalnya dengan memberi tahu pelanggan bahwa
        Anda menyimpan data ini. Bukti pelaksanaan yang sudah terbit tidak dapat
        diubah di aplikasi (untuk memperbaikinya, Anda menerbitkan yang baru) dan,
        jika bidang usaha Anda mewajibkan penyimpanan catatan selama jangka waktu
        tertentu, mencadangkan dan menyimpannya menjadi tanggung jawab Anda. Anda
        dapat menghapusnya kapan saja dengan menghapus catatan di aplikasi,
        menghapus data aplikasi di pengaturan Android, atau mencopot pemasangan
        aplikasi.
      </p>

      <h2>2. PDF, cadangan, WhatsApp, dan peta</h2>
      <p>
        Saat Anda membuat bukti pelaksanaan, sertifikat, atau kuitansi dalam
        bentuk <strong>PDF</strong> (yang dapat memuat foto dan tanda tangan),
        mengirim pemberitahuan garansi, atau mengekspor{" "}
        <strong>cadangan</strong>, aplikasi membuat file atau teksnya dan membuka
        menu berbagi Android. Tujuan pengiriman (WhatsApp, email, Google Drive,
        dll.) dipilih oleh Anda dan tunduk pada kebijakan privasi layanan
        tersebut. Pengembang tidak memiliki akses ke isinya.
      </p>
      <p>
        File cadangan <strong>tidak dienkripsi</strong> dan berisi seluruh data
        Anda, termasuk data pelanggan Anda. Simpan di tempat yang aman dan hapus
        bila tidak lagi diperlukan.
      </p>
      <p>
        Tombol WhatsApp, telepon, dan peta hanya membuka aplikasi pilihan Anda
        dengan pesan atau alamat yang sudah terisi. Pengiriman dilakukan oleh
        aplikasi tersebut; aplikasi ini tidak mengirim pesan dengan sendirinya.
        Kode “salin dan tempel” Pix (metode pembayaran Brasil) dibuat di perangkat
        dari kunci yang Anda masukkan dan tidak dikirim ke siapa pun oleh
        aplikasi.
      </p>

      <h2>3. Foto, file, dan izin</h2>
      <p>
        Foto pekerjaan dipilih oleh Anda dari kamera atau galeri, melalui pemilih
        sistem, dan disalin ke folder aplikasi. Aplikasi tidak meminta akses umum
        ke foto Anda maupun lokasi Anda. Akses internet digunakan untuk iklan,
        pembelian, pengecekan pembaruan, serta data penggunaan dan kerusakan yang
        dijelaskan di bagian 5.
      </p>

      <h2>4. Iklan (Google AdMob)</h2>
      <p>
        Pada paket gratis, aplikasi menampilkan iklan Google AdMob. Untuk itu,
        Google dapat mengumpulkan dan menggunakan informasi perangkat, seperti:
      </p>
      <ul>
        <li>ID iklan;</li>
        <li>Alamat IP perkiraan;</li>
        <li>Model perangkat dan informasi teknis;</li>
        <li>Interaksi dengan iklan.</li>
      </ul>
      <p>
        Informasi ini digunakan untuk menampilkan dan mengukur iklan serta
        mencegah penipuan. Pengumpulan ini dilakukan oleh Google, bukan oleh
        aplikasi. Data pelanggan Anda <strong>tidak pernah</strong> dikirim ke
        Google oleh aplikasi.
      </p>

      <h3>4.1 Persetujuan</h3>
      <p>
        Jika diwajibkan oleh hukum (seperti di Wilayah Ekonomi Eropa, Inggris
        Raya, dan berdasarkan LGPD (Brasil)), aplikasi meminta persetujuan Anda
        sebelum menampilkan iklan. Tanpa persetujuan, aplikasi hanya meminta iklan
        non-personalisasi. Anda dapat meninjau pilihan ini di{" "}
        <strong>Lainnya → Privasi</strong> (jika tersedia) dan mengatur ulang atau
        menonaktifkan ID iklan di pengaturan Android.
      </p>
      <p>
        Pelajari lebih lanjut: <Ext href={LINK_ADS}>{LINK_ADS}</Ext>
      </p>

      <h2>5. Data penggunaan dan kerusakan (Firebase)</h2>
      <p>
        Untuk memperbaiki kesalahan dan memahami di mana pengguna mengalami
        kesulitan, aplikasi dapat menggunakan <strong>Firebase Analytics</strong>{" "}
        dan <strong>Firebase Crashlytics</strong>, layanan Google. Layanan ini
        dapat menerima:
      </p>
      <ul>
        <li>
          Peristiwa penggunaan aplikasi, seperti “pendaftaran selesai”, “bukti
          pelaksanaan diterbitkan”, atau “layar paket Pro dilihat”, tanpa teks
          yang diketik;
        </li>
        <li>
          Laporan kerusakan (apa yang sedang dilakukan aplikasi saat gagal),
          beserta versi aplikasi, model perangkat, dan versi sistem operasi;
        </li>
        <li>ID instalasi Firebase dan perkiraan negara perangkat.</li>
      </ul>
      <p>
        Data ini <strong>tidak mencakup</strong> nama, nomor telepon, email,
        alamat, foto, nominal, atau data pelanggan Anda apa pun.
      </p>
      <p>
        <strong>Uni Eropa, Wilayah Ekonomi Eropa, Inggris Raya, dan Swiss:</strong>{" "}
        aplikasi mengirim data ini hanya setelah bertanya dan Anda menerima.{" "}
        <strong>Di tempat lain:</strong> pengiriman aktif secara default dan Anda
        dapat mematikannya kapan saja di <strong>Lainnya → Privasi</strong>.
        Menolak atau mematikannya tidak menghilangkan fitur apa pun dari
        aplikasi. Pelajari lebih lanjut:{" "}
        <Ext href={LINK_FIREBASE}>{LINK_FIREBASE}</Ext>
      </p>

      <h2>6. Paket Pro (Google Play)</h2>
      <p>
        Aplikasi menawarkan paket Pro sebagai langganan bulanan atau tahunan yang
        diperpanjang otomatis, yang menghapus iklan dan membuka fitur tambahan
        (seperti lebih banyak pelanggan, tanpa tanda air pada PDF, serta
        pengingat garansi dan pembersihan berikutnya). Langganan dan penagihan
        sepenuhnya ditangani oleh <strong>Google Play</strong>. Aplikasi tidak
        menerima atau menyimpan data pembayaran Anda (seperti nomor kartu). Anda
        dapat berhenti berlangganan kapan saja di Google Play › Pembayaran &amp;
        langganan.
      </p>
      <p>
        Untuk mengetahui apakah Pro aktif, aplikasi menanyakan ke Google Play dan
        hanya menyimpan di perangkat Anda paket yang Anda miliki dan tanggal
        konfirmasi terakhir dari toko, agar dapat berfungsi secara offline.
        Semua ini tidak dikirim ke server pengembang. Pelajari lebih lanjut di{" "}
        <Ext href={LINK_GOOGLE}>Kebijakan Privasi Google</Ext>.
      </p>
      <p>
        Pada paket Pro tidak ada iklan dan tidak ada pembagian data seperti yang
        dijelaskan di bagian 4.
      </p>

      <h2>7. Notifikasi dan pembaruan</h2>
      <p>
        Pengingat garansi dan pembersihan berikutnya (paket Pro) adalah notifikasi{" "}
        <strong>lokal</strong> yang dijadwalkan di perangkat itu sendiri; tidak
        ada data yang dikirim untuk ini. Aplikasi meminta izin notifikasi hanya
        saat Anda mengaktifkan fitur tersebut, dan Anda dapat mematikannya di
        aplikasi atau di pengaturan Android. Aplikasi juga menanyakan ke Google
        Play apakah ada versi baru untuk mempermudah pembaruan; ini dilakukan oleh
        Google Play dan pengembang tidak menerima data apa pun dari pengecekan
        tersebut.
      </p>

      <h2>8. Berapa lama kami menyimpan data</h2>
      <p>
        Data aplikasi tetap berada di perangkat Anda sampai Anda menghapusnya.
        Data Firebase mengikuti masa retensi standar Google.
      </p>

      <h2>9. Anak-anak</h2>
      <p>
        Aplikasi ini ditujukan bagi profesional dewasa dan tidak ditujukan bagi
        siapa pun yang berusia di bawah 18 tahun. Aplikasi tidak mengumpulkan data
        langsung dari anak-anak.
      </p>

      <h2>10. Hak Anda (GDPR dan LGPD (Brasil))</h2>
      <p>
        Karena data aplikasi tetap berada di perangkat Anda, Anda memiliki kendali
        penuh atasnya: Anda dapat mengubah, menghapus, atau mencadangkannya kapan
        saja. Untuk meminta akses, koreksi, atau penghapusan data penggunaan dan
        kerusakan yang terkait dengan instalasi di perangkat Anda, kirim email ke
        alamat di bawah. Berdasarkan undang-undang privasi seperti GDPR dan LGPD
        (Brasil), Anda juga dapat menolak pemrosesan dan meminta informasi
        tentangnya. Untuk data yang diproses oleh Google (iklan, Firebase),
        gunakan pengaturan akun Google Anda dan matikan pengumpulan di Lainnya →
        Privasi.
      </p>

      <h2>11. Keamanan</h2>
      <p>
        Aplikasi tidak memiliki akun atau kata sandi sendiri. Untuk melindungi
        data pelanggan Anda, gunakan kunci layar di perangkat, selalu perbarui
        Android, dan jaga file cadangan serta PDF yang Anda buat.
      </p>

      <h2>12. Perubahan pada kebijakan ini</h2>
      <p>
        Kebijakan ini dapat diperbarui. Tanggal di bagian atas menunjukkan versi
        terbaru dan, untuk perubahan yang signifikan, kami akan memberi tahu Anda
        di dalam aplikasi.
      </p>

      <h2>13. Kontak</h2>
      <p>
        Untuk pertanyaan terkait privasi, kirim email ke
        <strong> contato@jfcoder.com</strong>.
      </p>
    </>
  );
}
