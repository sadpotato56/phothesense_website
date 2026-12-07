// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
// https://astro.build/config
export default defineConfig({
  // 1. URL của trang web (Ví dụ: https://username.github.io)
  site: 'https://phothesense.com/', 
  
  // 2. Tên repository (Ví dụ: /ten-repo). Bắt buộc nếu không phải repo chính.
  base: '/', 

  // sitemap(): tự tạo sitemap-index.xml khi build (cần `site` ở trên)
  integrations: [
    icon(),
    mdx(),
    sitemap({
      // Bỏ trang sao lưu cũ khỏi sitemap (trang vẫn tồn tại, chỉ không mời Google/AI đọc)
      filter: (page) => !page.includes('/blog/index_back_up'),
    }),
  ],
  build: {
    inlineStylesheets: 'always', // Tùy chọn: 'always', 'auto', hoặc 'never' | Đặt thành 'always' để luôn nhúng CSS vào HTML, giúp giảm số lượng yêu cầu HTTP và cải thiện hiệu suất tải trang.
  },
});