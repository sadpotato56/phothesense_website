// src/utils/tourInfo.ts
// Hàm dùng chung để đọc thông tin từ dữ liệu tour (src/data/tours/*.md).
// Dùng cho: JSON-LD trang sản phẩm, trang /workshops-in-hanoi.
// Không viết cứng nội dung tour ở đây: mọi thông tin đều lấy từ frontmatter.
import type { CollectionEntry } from 'astro:content';

type Tour = CollectionEntry<'tours'>;
type MetaItem = { icon: string; text: string };

export type Review = {
  author: string;
  date?: string;
  rating?: number;
  content: string;
};

/** Tìm dòng meta_list bắt đầu bằng "<label>:" và trả phần chữ phía sau. */
export function getMetaValue(tour: Tour, label: string): string | undefined {
  const prefix = `${label.toLowerCase()}:`;
  const item = (tour.data.meta_list ?? []).find((m: MetaItem) =>
    m.text.trim().toLowerCase().startsWith(prefix),
  );
  return item ? item.text.trim().slice(prefix.length).trim() : undefined;
}

/** Thời lượng, lấy từ dòng "Duration: ..." trong meta_list. */
export function getDuration(tour: Tour): string | undefined {
  return getMetaValue(tour, 'Duration');
}

/**
 * Địa điểm: ưu tiên dòng "Location: ...".
 * Nếu không có, dùng dòng có icon địa điểm (fa6-solid:location-dot).
 */
export function getLocationText(tour: Tour): string | undefined {
  const fromLabel = getMetaValue(tour, 'Location');
  if (fromLabel) return fromLabel;
  const pin = (tour.data.meta_list ?? []).find(
    (m: MetaItem) => m.icon === 'fa6-solid:location-dot',
  );
  return pin?.text.trim() || undefined;
}

/** "₫1,100,000" -> 1100000. Không đọc được thì trả undefined. */
export function getPriceNumber(price: string): number | undefined {
  const digits = price.replace(/[^\d]/g, '');
  return digits ? Number(digits) : undefined;
}

/** Đổi đường dẫn tương đối (/picture/...) thành URL đầy đủ. */
function absoluteUrl(path: string, site: URL): string {
  return new URL(path, site).href;
}

/**
 * Tạo dữ liệu có cấu trúc (JSON-LD, schema.org) cho 1 trang tour.
 * - Product + Offer: tên, mô tả, giá (VND), link đặt chỗ.
 * - aggregateRating + review: chỉ khi tour có review.
 * - FAQPage: chỉ khi tour có faqs.
 * Field nào trống thì bỏ qua (safety net tầng 2).
 */
export function buildTourJsonLd(tour: Tour, reviews: Review[], pageUrl: URL, site: URL) {
  const d = tour.data;
  const graph: Record<string, unknown>[] = [];

  const additionalProperty: Record<string, unknown>[] = [];
  const duration = getDuration(tour);
  if (duration) additionalProperty.push({ '@type': 'PropertyValue', name: 'Duration', value: duration });
  const location = getLocationText(tour);
  if (location) additionalProperty.push({ '@type': 'PropertyValue', name: 'Location', value: location });

  const product: Record<string, unknown> = {
    '@type': 'Product',
    '@id': `${pageUrl.href}#product`,
    name: d.productTitle,
    url: pageUrl.href,
    brand: { '@type': 'Brand', name: 'PhotheSense' },
  };
  if (d.productSubtitle) product.description = d.productSubtitle;
  if (d.thumbnail) product.image = absoluteUrl(d.thumbnail, site);
  if (d.type) product.category = d.type;
  if (additionalProperty.length) product.additionalProperty = additionalProperty;

  const priceNumber = getPriceNumber(d.price);
  if (priceNumber !== undefined) {
    product.offers = {
      '@type': 'Offer',
      price: priceNumber,
      priceCurrency: 'VND',
      availability: 'https://schema.org/InStock',
      url: pageUrl.href,
    };
  }

  // Chỉ dùng review có rating hợp lệ (1–5)
  const rated = reviews.filter(
    (r) => typeof r.rating === 'number' && r.rating >= 1 && r.rating <= 5,
  );
  if (rated.length > 0) {
    const avg = rated.reduce((sum, r) => sum + (r.rating as number), 0) / rated.length;
    product.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: Math.round(avg * 10) / 10,
      reviewCount: rated.length,
      bestRating: 5,
      worstRating: 1,
    };
    product.review = rated.map((r) => {
      const item: Record<string, unknown> = {
        '@type': 'Review',
        author: { '@type': 'Person', name: r.author },
        reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5, worstRating: 1 },
        reviewBody: r.content,
      };
      return item;
    });
  }

  graph.push(product);

  const faqs = d.faqs ?? [];
  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl.href}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
