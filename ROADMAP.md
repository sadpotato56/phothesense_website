# ROADMAP — PhotheSense Website

Cách dùng: mỗi ô `[ ]` = 1 PR nhỏ. Làm từ trên xuống.
Nói với Claude Code: **"Làm việc tiếp theo trong ROADMAP."**
Xong và đã merge → `[x]`.

---

## Giai đoạn 0 — Thiết lập
- [ ] Thêm `CLAUDE.md` và `ROADMAP.md` vào repo

## Giai đoạn 1 — Tour Schema (safety net 2 tầng)
- [x] Bước 0: Đọc các trang dùng dữ liệu tour, báo field nào dùng ở đâu (không sửa gì)
- [x] Bước 1: Thêm `src/content.config.ts` (chưa trang nào dùng)
- [x] Bước 2: Chạy build, liệt kê cảnh báo / dữ liệu cần sửa
- [x] Bước 3: `[slug].astro` đọc dữ liệu từ collection (giao diện giữ nguyên)
- [x] Bước 4a: Ẩn section Highlights khi trống (trang coffee đã bỏ Highlights)
- [ ] Bước 4b: Ẩn section Itinerary khi trống
- [ ] Bước 4c: Ẩn section Reviews khi trống
- [ ] Bước 4d: Ẩn gallery khi trống
- [x] Bước 5: Báo lỗi khi `reviewId` / `galleryJsonPath` điền sai (đã có trong schema ở Bước 1)
- [ ] Bước 6: Xoá code tải dữ liệu cũ không còn dùng

### Trang sản phẩm: FAQs
- [x] Thêm field `faqs` (câu hỏi thường gặp), hiện sau "What guests are saying", để trống thì ẩn; thêm FAQs cho trang coffee

### Dữ liệu cần chuẩn hoá (chủ dự án tự làm, tìm thấy ở Bước 2)
- [ ] `banhmi-reviews.json`, review "James H": 4 ảnh `/picture/review_pic/banhmi_rv2*.jpg` chưa có trong `public/` (một ảnh bị lặp)
- [ ] `coffee-reviews.json`: cả 2 review để `date` trống
- [x] `sapa-easy-walking-for-kids-seniors.md`: giá ₫2,575,000 đã được chủ dự án xác nhận là giá thật
- [ ] `coffee-workshop.md`: chú thích cũ ở `itinerary` ghi "lịch trình mẫu của Knife Workshop" (nội dung thật đã đúng)
- [ ] `coffee-workshop.md`: dòng `meta_list` có icon địa điểm không có chữ "Location:", nên thẻ ở trang danh sách không hiện địa danh cụ thể
- [x] Trang danh sách có nút lọc "Ninh Binh" nhưng chưa có tour nào ở Ninh Bình (đã thêm tour `ninh-binh-slow-escape`)

### Tour mới: Ninh Binh Slow Escape & Ha Long Bay
- [x] Thêm tour `ninh-binh-slow-escape` và `ha-long-bay-slow-day-cruise` vào collection
- [x] Thêm "Ha Long" vào bộ lọc Location ở trang `/experience`
- [x] Thẻ "NINH BINH SLOW ESCAPE" trên trang chủ trỏ tới `/experience/ninh-binh-slow-escape`

### Tour mới: Reverie Cruise
- [x] Thêm layout riêng cho cruise (`pageLayout: "cruise"`) và tour `reverie-cruise-ha-long-bay`
- [x] Reverie Cruise: giá Junior Suite ₫6,800,000 và Executive Suite ₫8,200,000 (mỗi cabin, 2 khách); hạng khác mời liên hệ
- [ ] Reverie Cruise: xác nhận giá đã gồm thuế và phí dịch vụ chưa, foot massage ở Reverie Suite
- [ ] Reverie Cruise: chính sách huỷ, hoàn tiền khi cấm vịnh, giá trẻ em, giá xe đưa đón
- [ ] Reverie Cruise: ảnh riêng cho Signature Suite và Reverie Suite (sale kit đang trùng ảnh)
- [ ] Quyết định giữ hay bỏ tour cũ `ha-long-bay-slow-day-cruise`

### Dữ liệu còn thiếu của 2 tour mới (chủ dự án bàn rồi bổ sung)
- [ ] Cả 2 tour: `calLink` / `calNamespace` đang tạm dùng `phothesense/quick-chat`, cần event Cal.com riêng
- [ ] Cả 2 tour: `thumbnail` trống (thẻ ở trang danh sách hiện ảnh lỗi), `galleryJsonPath` trống, chưa có review
- [ ] Ninh Binh: dòng "Duration" trong `meta_list` (thẻ ở trang danh sách chưa hiện thời lượng)
- [ ] Ha Long: `itinerary` 2 ngày 1 đêm (phần "The Journey" đang trống)
- [ ] Ha Long: `type` chưa chốt (nút lọc "Experience" không bắt được tour này)
- [ ] Ha Long: tên đối tác cruise (licensed cruise partner), chính sách huỷ
- [ ] Ha Long: giá ₫3,500,000 là giá/người hay giá/cabin?
- [ ] Ha Long: slug `ha-long-bay-slow-day-cruise` còn chữ "day" dù tour là cruise 1 đêm — có đổi slug không? (đổi slug = đổi đường dẫn)
- [ ] Trang chủ, thẻ Ninh Binh: chữ "1 day" và "From $49" viết cứng, chưa khớp giá ₫1,060,000

## Giai đoạn 2 — Tự động hoá nội dung
- [ ] File mẫu cho sản phẩm mới (template tour `.md`)
- [ ] Hướng dẫn "tạo sản phẩm mới" để dán vào Claude Code
- [ ] Hướng dẫn "thêm review" từ TripAdvisor / Viator / Airbnb
- [ ] Gallery tự động: đọc ảnh trong thư mục lúc build, bỏ `gallery.json` thủ công

## Giai đoạn 3 — Sửa lỗi đã biết
- [ ] Hiện số sao theo `rating`
- [ ] Sửa icon "+" ở timeline (dùng `<Icon>`)
- [ ] Sửa đường dẫn tương đối `../` (script.js, header/footer)
- [ ] Sửa xung đột TripAdvisor link với lightbox ảnh review
- [x] Link trong bài blog: màu navy, gạch chân, hover đổi sang cam
- [ ] Thêm `alt` và `loading="lazy"` cho ảnh
- [x] Trang `/experience`: bấm tên tour mở trong cùng tab (bỏ `target="_blank"`)

### Nút WhatsApp nổi (góc phải dưới, mọi trang)
- [x] Bước 1: Nút WhatsApp nổi (mobile: tròn chỉ icon; desktop: có chữ "Chat with us"), nút lên đầu trang xếp phía trên; trang sản phẩm gửi câu soạn sẵn theo tên tour
- [ ] Bước 2: Mobile: nhãn "Chat with us" hiện ~4 giây rồi thu lại thành icon (chỉ dùng CSS)
- [x] Gom số WhatsApp về 1 file `src/data/contact.ts` (nút nổi, khung WhatsApp trong blog, footer cùng đọc từ đây)
- [x] Footer: đổi link ngắn `wa.me/message/...` sang link số điện thoại, giống nút nổi
- [x] Xoá `src/styles/post-detail.css` (không file nào dùng)
- [x] Meta Pixel: gửi sự kiện `Contact` khi khách bấm bất kỳ link WhatsApp nào (kèm vị trí nút)

## Giai đoạn 4 — Hosting & kiểm tra
- [ ] Xác định web đang host ở đâu
- [ ] Bật preview link cho mỗi PR
- [ ] GitHub Action: tự chạy build cho mỗi PR

## Giai đoạn 5 — SEO
- [ ] Đổi `price` sang dạng số, định dạng ở layout
- [ ] Thông tin cho Google (giá, rating, số review)
- [ ] Ảnh và mô tả khi chia sẻ link (Open Graph)
- [x] Nút to "Add PhotheSense on Google" (Preferred Source, deeplink) ở cuối mỗi bài blog, thay khung email chưa hoạt động
- [x] Sửa URL trong schema (JSON-LD) từ `phothesense.github.io` thành `phothesense.com`
- [ ] Theo dõi lượt "Preferred source selections" trong Search Console

### AI search (để ChatGPT, Perplexity, Gemini, Claude tìm thấy PhotheSense)
- [x] Bật sitemap (`@astrojs/sitemap`) và thêm `public/robots.txt` cho phép bot của Google, Bing, OpenAI, Perplexity, Anthropic
- [x] Dữ liệu có cấu trúc (JSON-LD) cho mỗi trang tour: giá, thời lượng, địa điểm, rating, FAQ
- [x] Thêm FAQs cho các tour còn lại (chỉ dùng thông tin có trong file tour)
- [x] Trang tổng hợp `/workshops-in-hanoi`
- [x] Bài blog "Hanoi Itinerary: 1, 2 or 3 Days"
- [x] Knife workshop: trẻ em từ 8 tuổi trở lên tham gia được (FAQ "Is it kid-friendly?")
- [x] Gắn link Google Maps (5 sao) vào thông tin doanh nghiệp (JSON-LD `TravelAgency`: `sameAs`, `hasMap`)
- [x] FAQ: khách muốn điểm nào thì báo khi đặt, không thì PhotheSense chọn và báo lại
- [x] Coffee workshop: cập nhật FAQ hạt cà phê (Robusta, Fine Robusta Gia Lai), thêm FAQ cho khách không uống caffeine
- [x] Coffee workshop: giá mới 6 loại ₫600,000, 4 loại ₫550,000 (trang sản phẩm, FAQ, bài blog chi phí)
- [x] Coffee workshop: giá chính trên trang hiện ₫550,000 (4 loại); giá 6 loại ghi ở phần chi tiết và FAQ
- [x] Coffee workshop: thêm bước cuối "Before You Go" vào The Journey (gửi công thức, host chỉ chỗ ăn uống, mua sắm)
- [x] Gắn thêm 3 link Google Maps doanh nghiệp vào JSON-LD; bỏ 2 link địa chỉ quản lý nội bộ (`sXRYFJL1ow5iKJAP9`, `2HHHF8uHRDck6NEw5`) theo xác nhận của chủ dự án
- [x] FAQ "Where is…?": thêm địa chỉ 2 điểm Coffee Workshop (76 Hàng Gai, Bich cafe 34 Cầu Đất) và 2 điểm Knife Workshop (232 Tổ 5 Đa Sỹ, 176 Tổ 2 Kiến Hưng)
- [x] Knife workshop: giá mới ₫1,200,000 (trang sản phẩm, JSON-LD, bài blog chi phí)
- [ ] Trang chủ thẻ Knife Workshop và bài "4 Authentic Hanoi Experiences": chữ "From $42" viết cứng, chờ chủ dự án chốt giá USD
- [ ] Gắn link Google Maps riêng cho từng địa điểm (chờ chủ dự án cho biết link nào là địa điểm nào)
- [ ] Chủ dự án bổ sung câu trả lời FAQ còn thiếu (ghi `CẦN BỔ SUNG` trong từng file tour), ví dụ: cách đến làng Đa Sỹ, độ tuổi trẻ em
- [ ] Gắn link tới `/workshops-in-hanoi` từ menu hoặc trang chủ (cần chốt vị trí)
- [x] Coffee Workshop: tiêu đề và H1 có cụm "Coffee Workshop in Hanoi", đoạn mở đầu 2–3 câu trả lời thẳng (giá, thời lượng, 6 món, địa điểm), thêm 4 FAQ
- [x] Trang chủ: thẻ Coffee Workshop và Knife Workshop dẫn thẳng tới trang sản phẩm (trước đó dẫn sang `/blog` và `/experience`)
- [ ] Coffee Workshop: chủ dự án bổ sung độ tuổi trẻ em, số khách tối đa, giờ bắt đầu, có nhận đặt trong ngày không
- [ ] Thống nhất giá USD ở thẻ trang chủ ("From $19") với giá ₫550,000–₫600,000 trên trang sản phẩm
- [ ] Thống nhất số review trên trang chủ ("5000+ Testimonials" và "over 1,000 outstanding reviews")
- [ ] Thẻ trang chủ Hanoi Street Stories, Sapa Home Stories, Banh Mi Tour vẫn dẫn sang `/blog`
- [ ] Dòng "Last updated" trên trang sản phẩm (cần thêm field mới)
- [ ] Gửi `sitemap-index.xml` lên Google Search Console và Bing Webmaster Tools
- [ ] Ngoài website: Google Business Profile, review TripAdvisor/Google, đăng tour lên Viator/GetYourGuide/Airbnb

## Giai đoạn 6 — Giao diện (bàn sau)
- [ ] Brainstorm thay đổi giao diện

## Giai đoạn 7 — Blog cà phê + WhatsApp + AI search
Thông tin đã chốt: Coffee Workshop 2.5 giờ, 6 loại ₫600,000 / 4 loại ₫550,000, open bar (khách pha món gì cũng được).
Không có cà phê sữa chua (chỉ nhắc trong blog, ghi rõ "không có trong menu"). Không có ring workshop.
- [x] Bước 1: Component `WhatsAppCTA` (link wa.me/84813301611 kèm tin nhắn soạn sẵn)
- [x] Bước 2: Sửa thời lượng trang Coffee Workshop thành 2.5 giờ
- [x] Bước 3: Bài "How to Make Hanoi Egg Coffee at Home" + PDF công thức (`marketing/egg-coffee-pocket-recipe.pdf`, không public)
- [x] Bài "What Does Vegan Mean in Vietnam? (Ăn Chay Explained)", chuyên mục mới "Vietnamese Food"
- [ ] Bước 4: Bài "Commercial Cooking Class vs. Local Home Coffee Workshop"
- [ ] Bước 5: Bài "Beyond Egg Coffee: 4 Vietnamese Brews"
- [ ] Bước 6: Bài "Rainy Day in Hanoi" (Coffee + Knife workshop)
- [ ] Bước 7: `public/robots.txt` cho phép bot AI
- [ ] Bước 8: Sitemap (`@astrojs/sitemap`, add-on chính thức của Astro)
- [ ] Bước 9: `public/llms.txt`

---

## Quyết định đã chốt
- Safety net 2 tầng: chỉ thiếu thông tin cốt lõi mới dừng build (xem `CLAUDE.md` mục 4).
- Giá giữ dạng chữ đến Giai đoạn 5.
- Không đổi tên field cũ; field mới dùng camelCase.
- Làm việc qua PR, merge sau khi xem kỹ.
