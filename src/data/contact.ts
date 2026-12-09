// Thông tin liên hệ dùng chung cho cả site.
// Đổi số WhatsApp: chỉ sửa ở đây, mọi nút/link WhatsApp tự cập nhật khi build.

/** Số WhatsApp của PhotheSense (+84 81 3301611), định dạng wa.me: bỏ dấu "+" và khoảng trắng */
export const WHATSAPP_NUMBER = '84813301611';

/** Câu soạn sẵn mặc định khi trang không truyền câu riêng */
export const WHATSAPP_DEFAULT_MESSAGE = 'Hi PhotheSense! I have a question';

/** Tạo link wa.me kèm câu soạn sẵn (ghép lúc build, không tốn gì khi khách tải trang) */
export function whatsappLink(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
