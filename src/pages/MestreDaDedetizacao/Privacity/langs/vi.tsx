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
      <h1>CHÍNH SÁCH QUYỀN RIÊNG TƯ — Mestre da Dedetização (Bậc thầy Diệt côn trùng)</h1>

      <p>
        <strong>Cập nhật lần cuối:</strong> ngày 2 tháng 12 năm 2026
      </p>

      <p>
        Mestre da Dedetização (“ứng dụng”, gói com.jfcoder.mestredadedetizacao)
        do JF Coder phát triển, giúp những người cung cấp dịch vụ diệt côn trùng
        và vệ sinh bể nước lên lịch công việc, ghi lại những gì đã làm và cấp
        biên nhận thực hiện dịch vụ có số thứ tự, do khách ký ngay trên màn hình.
        Ứng dụng hoạt động không cần tài khoản, không cần đăng ký và không có máy
        chủ riêng. Chính sách này giải thích ứng dụng sử dụng những dữ liệu nào và
        sử dụng ra sao.
      </p>

      <p>Khi sử dụng ứng dụng, bạn đồng ý với chính sách này.</p>

      <h2>1. Dữ liệu bạn nhập</h2>
      <p>
        Khách hàng (tên, số điện thoại, địa chỉ và ghi chú), địa điểm và bể nước,
        các dịch vụ đã lên lịch và đã hoàn thành, côn trùng, sản phẩm đã sử dụng
        (tên, hoạt chất, số đăng ký, thuốc giải và lượng dùng), bảo hành, biên
        nhận thực hiện dịch vụ và giấy chứng nhận có số thứ tự, phiếu thu, các
        khoản thanh toán, ảnh công việc, <strong>chữ ký</strong> của khách và của
        kỹ thuật viên, cùng thông tin chuyên môn của doanh nghiệp bạn (tên pháp
        lý, giấy phép, mã đăng ký kỹ thuật viên, số điện thoại trung tâm chống độc
        và khóa thanh toán) {" "}
        <strong>chỉ được lưu trên thiết bị của bạn</strong>. Nhà phát triển không
        nhận dữ liệu này, không gửi đến bất kỳ máy chủ nào và không có cách nào
        truy cập được.
      </p>
      <p>
        Ảnh và chữ ký có thể cho thấy địa điểm hoặc nhận diện được khách hàng. Bạn
        quyết định nhập dữ liệu khách hàng và ảnh nào, đồng thời chịu trách nhiệm
        xử lý chúng theo quy định pháp luật (như GDPR hoặc LGPD (Brasil)), chẳng
        hạn thông báo cho khách hàng rằng bạn lưu giữ các dữ liệu này. Biên nhận
        đã cấp không thể chỉnh sửa trong ứng dụng (muốn chỉnh lại, bạn cấp biên
        nhận mới) và, nếu ngành nghề của bạn yêu cầu lưu hồ sơ trong một thời hạn
        nhất định, việc sao lưu và lưu giữ là trách nhiệm của bạn. Bạn có thể xóa
        bất cứ lúc nào bằng cách xóa bản ghi trong ứng dụng, xóa dữ liệu ứng dụng
        trong phần cài đặt Android hoặc gỡ cài đặt ứng dụng.
      </p>

      <h2>2. PDF, sao lưu, WhatsApp và bản đồ</h2>
      <p>
        Khi bạn tạo biên nhận, giấy chứng nhận hoặc phiếu thu dưới dạng{" "}
        <strong>PDF</strong> (có thể kèm ảnh và chữ ký), gửi thông báo bảo hành
        hoặc xuất <strong>bản sao lưu</strong>, ứng dụng tạo tệp hoặc văn bản và
        mở bảng chia sẻ của Android. Nơi nhận (WhatsApp, email, Google Drive,
        v.v.) do bạn chọn và tuân theo chính sách quyền riêng tư của dịch vụ đó.
        Nhà phát triển không có quyền truy cập vào nội dung.
      </p>
      <p>
        Tệp sao lưu <strong>không được mã hóa</strong> và chứa toàn bộ dữ liệu của
        bạn, kể cả dữ liệu khách hàng. Hãy cất ở nơi an toàn và xóa khi không còn
        cần.
      </p>
      <p>
        Các nút WhatsApp, gọi điện và bản đồ chỉ mở ứng dụng bạn chọn với tin nhắn
        hoặc địa chỉ đã điền sẵn. Việc gửi do ứng dụng đó thực hiện; ứng dụng này
        không tự gửi tin nhắn. Mã “sao chép và dán” Pix (một phương thức thanh toán
        của Brazil) được tạo trên thiết bị từ khóa bạn đã nhập và ứng dụng không
        gửi cho bất kỳ ai.
      </p>

      <h2>3. Ảnh, tệp và quyền truy cập</h2>
      <p>
        Ảnh công việc do bạn chọn từ máy ảnh hoặc thư viện, thông qua trình chọn
        của hệ thống, và được sao chép vào thư mục của ứng dụng. Ứng dụng không
        yêu cầu quyền truy cập chung vào ảnh của bạn hay vị trí của bạn. Kết nối
        internet được dùng cho quảng cáo, giao dịch mua, kiểm tra cập nhật và dữ
        liệu sử dụng, dữ liệu sự cố được mô tả ở mục 5.
      </p>

      <h2>4. Quảng cáo (Google AdMob)</h2>
      <p>
        Ở gói miễn phí, ứng dụng hiển thị quảng cáo Google AdMob. Để làm vậy,
        Google có thể thu thập và sử dụng thông tin thiết bị, chẳng hạn:
      </p>
      <ul>
        <li>ID quảng cáo;</li>
        <li>Địa chỉ IP gần đúng;</li>
        <li>Kiểu thiết bị và thông tin kỹ thuật;</li>
        <li>Tương tác với quảng cáo.</li>
      </ul>
      <p>
        Thông tin này được dùng để hiển thị và đo lường quảng cáo cũng như ngăn
        chặn gian lận. Việc thu thập này do Google thực hiện, không phải ứng dụng.
        Dữ liệu khách hàng của bạn <strong>không bao giờ</strong> được ứng dụng
        gửi cho Google.
      </p>

      <h3>4.1 Sự đồng ý</h3>
      <p>
        Khi pháp luật yêu cầu (như tại Khu vực Kinh tế Châu Âu, Vương quốc Anh và
        theo LGPD (Brasil)), ứng dụng xin sự đồng ý của bạn trước khi hiển thị
        quảng cáo. Nếu không đồng ý, ứng dụng chỉ yêu cầu quảng cáo không cá nhân
        hóa. Bạn có thể xem lại lựa chọn này tại <strong>Thêm → Quyền riêng tư</strong>{" "}
        (khi có) và đặt lại hoặc tắt ID quảng cáo trong phần cài đặt Android.
      </p>
      <p>
        Tìm hiểu thêm: <Ext href={LINK_ADS}>{LINK_ADS}</Ext>
      </p>

      <h2>5. Dữ liệu sử dụng và sự cố (Firebase)</h2>
      <p>
        Để sửa lỗi và hiểu người dùng gặp khó khăn ở đâu, ứng dụng có thể dùng{" "}
        <strong>Firebase Analytics</strong> và <strong>Firebase Crashlytics</strong>,
        các dịch vụ của Google. Các dịch vụ này có thể nhận:
      </p>
      <ul>
        <li>
          Các sự kiện sử dụng ứng dụng, như “hoàn tất đăng ký”, “đã cấp biên nhận”
          hoặc “đã xem màn hình gói Pro”, không kèm văn bản đã nhập;
        </li>
        <li>
          Báo cáo sự cố (ứng dụng đang làm gì khi bị lỗi), kèm phiên bản ứng dụng,
          kiểu thiết bị và phiên bản hệ điều hành;
        </li>
        <li>ID cài đặt Firebase và quốc gia gần đúng của thiết bị.</li>
      </ul>
      <p>
        Dữ liệu này <strong>không bao gồm</strong> tên, số điện thoại, email, địa
        chỉ, ảnh, số tiền hay bất kỳ dữ liệu khách hàng nào của bạn.
      </p>
      <p>
        <strong>Liên minh Châu Âu, Khu vực Kinh tế Châu Âu, Vương quốc Anh và Thụy
        Sĩ:</strong> ứng dụng chỉ gửi dữ liệu này sau khi hỏi và bạn chấp nhận.{" "}
        <strong>Ở nơi khác:</strong> việc gửi được bật theo mặc định và bạn có thể
        tắt bất cứ lúc nào tại <strong>Thêm → Quyền riêng tư</strong>. Từ chối hoặc
        tắt không làm mất bất kỳ tính năng nào của ứng dụng. Tìm hiểu thêm:{" "}
        <Ext href={LINK_FIREBASE}>{LINK_FIREBASE}</Ext>
      </p>

      <h2>6. Gói Pro (Google Play)</h2>
      <p>
        Ứng dụng cung cấp gói Pro dưới dạng đăng ký theo tháng hoặc theo năm, tự
        động gia hạn, giúp loại bỏ quảng cáo và mở khóa các tính năng bổ sung (như
        nhiều khách hàng hơn, không có hình mờ trên PDF, cùng nhắc hạn bảo hành và
        lần vệ sinh tiếp theo). Việc đăng ký và thanh toán hoàn toàn do{" "}
        <strong>Google Play</strong> xử lý. Ứng dụng không nhận hay lưu thông tin
        thanh toán của bạn (như số thẻ). Bạn có thể hủy bất cứ lúc nào trong Google
        Play › Thanh toán và gói đăng ký.
      </p>
      <p>
        Để biết Pro có đang hoạt động hay không, ứng dụng truy vấn Google Play và
        chỉ lưu trên thiết bị của bạn gói bạn đang có cùng ngày xác nhận gần nhất
        từ cửa hàng, để có thể hoạt động ngoại tuyến. Không thông tin nào trong số
        này được gửi đến máy chủ của nhà phát triển. Tìm hiểu thêm trong{" "}
        <Ext href={LINK_GOOGLE}>Chính sách quyền riêng tư của Google</Ext>.
      </p>
      <p>
        Ở gói Pro không có quảng cáo và không có việc chia sẻ dữ liệu như mô tả ở
        mục 4.
      </p>

      <h2>7. Thông báo và cập nhật</h2>
      <p>
        Nhắc hạn bảo hành và lần vệ sinh tiếp theo (gói Pro) là thông báo{" "}
        <strong>cục bộ</strong> được lên lịch ngay trên thiết bị; không có dữ liệu
        nào được gửi cho việc này. Ứng dụng chỉ xin quyền thông báo khi bạn bật
        tính năng đó, và bạn có thể tắt trong ứng dụng hoặc trong cài đặt Android.
        Ứng dụng cũng hỏi Google Play xem có phiên bản mới hay không để việc cập
        nhật dễ hơn; việc này do Google Play thực hiện và nhà phát triển không nhận
        dữ liệu nào từ lần kiểm tra đó.
      </p>

      <h2>8. Chúng tôi lưu dữ liệu trong bao lâu</h2>
      <p>
        Dữ liệu ứng dụng nằm trên thiết bị của bạn cho đến khi bạn xóa. Dữ liệu
        Firebase tuân theo thời hạn lưu giữ tiêu chuẩn của Google.
      </p>

      <h2>9. Trẻ em</h2>
      <p>
        Ứng dụng dành cho các chuyên gia là người trưởng thành và không hướng đến
        bất kỳ ai dưới 18 tuổi. Ứng dụng không trực tiếp thu thập dữ liệu từ trẻ
        em.
      </p>

      <h2>10. Quyền của bạn (GDPR và LGPD (Brasil))</h2>
      <p>
        Vì dữ liệu của ứng dụng nằm trên thiết bị của bạn, bạn có toàn quyền kiểm
        soát: bạn có thể chỉnh sửa, xóa hoặc sao lưu bất cứ lúc nào. Để yêu cầu
        truy cập, chỉnh sửa hoặc xóa dữ liệu sử dụng và sự cố gắn với lần cài đặt
        trên thiết bị của bạn, hãy gửi email đến địa chỉ bên dưới. Theo các luật về
        quyền riêng tư như GDPR và LGPD (Brasil), bạn cũng có thể phản đối việc xử
        lý và yêu cầu thông tin về việc đó. Đối với dữ liệu do Google xử lý (quảng
        cáo, Firebase), hãy dùng phần cài đặt của tài khoản Google và tắt việc thu
        thập tại Thêm → Quyền riêng tư.
      </p>

      <h2>11. Bảo mật</h2>
      <p>
        Ứng dụng không có tài khoản hay mật khẩu riêng. Để bảo vệ dữ liệu khách
        hàng của bạn, hãy dùng khóa màn hình trên thiết bị, luôn cập nhật Android
        và giữ gìn các tệp sao lưu cũng như PDF bạn tạo ra.
      </p>

      <h2>12. Thay đổi đối với chính sách này</h2>
      <p>
        Chính sách này có thể được cập nhật. Ngày ở đầu trang cho biết phiên bản
        mới nhất và, với những thay đổi đáng kể, chúng tôi sẽ thông báo cho bạn
        trong ứng dụng.
      </p>

      <h2>13. Liên hệ</h2>
      <p>
        Với các câu hỏi liên quan đến quyền riêng tư, hãy gửi email đến
        <strong> contato@jfcoder.com</strong>.
      </p>
    </>
  );
}
