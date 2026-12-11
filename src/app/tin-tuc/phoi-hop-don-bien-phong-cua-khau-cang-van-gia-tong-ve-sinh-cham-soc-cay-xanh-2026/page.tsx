import type { Metadata } from "next";
import VeSinhMoiTruongBienPhongContent from "./VeSinhMoiTruongBienPhongContent";

const ARTICLE_URL =
  "https://ththcsvinhthuc.edu.vn/tin-tuc/phoi-hop-don-bien-phong-cua-khau-cang-van-gia-tong-ve-sinh-cham-soc-cay-xanh-2026";
const OG_IMAGE_URL =
  "https://ththcsvinhthuc.edu.vn/images/ve-sinh-moi-truong-bien-phong-2026/ve-sinh-moi-truong-bien-phong-2026-og-1200x630.jpg";

export const metadata: Metadata = {
  title:
    "Ấm tình quân – dân nơi xã đảo: Trường TH & THCS Vĩnh Thực phối hợp Đồn Biên phòng Cửa khẩu cảng Vạn Gia tổng vệ sinh, chăm sóc bồn hoa, cây cảnh",
  description:
    "Chiều ngày 11/12/2026, thực hiện Kế hoạch phối hợp số 48/KHPH-TH&THCS và chương trình hành quân dã ngoại làm công tác dân vận, Trường TH & THCS Vĩnh Thực phối hợp Đồn Biên phòng Cửa khẩu cảng Vạn Gia tổng vệ sinh khuôn viên, chăm sóc bồn hoa, cây cảnh tại điểm trường chính.",
  alternates: {
    canonical: ARTICLE_URL,
  },
  openGraph: {
    type: "article",
    siteName: "Trường TH & THCS Vĩnh Thực",
    locale: "vi_VN",
    title:
      "Ấm tình quân – dân nơi xã đảo: Trường TH & THCS Vĩnh Thực phối hợp Đồn Biên phòng Cửa khẩu cảng Vạn Gia tổng vệ sinh, chăm sóc bồn hoa, cây cảnh",
    description:
      "Ban Giám hiệu, thầy cô giáo, học sinh lớp 7A1, 7A2 cùng cán bộ, chiến sĩ Đồn Biên phòng Cửa khẩu cảng Vạn Gia chung tay dọn vệ sinh môi trường, chăm sóc cây xanh và chỉnh trang cảnh quan điểm trường chính xanh – sạch – đẹp.",
    url: ARTICLE_URL,
    publishedTime: "2026-12-11T13:30:00+07:00",
    images: [
      {
        url: OG_IMAGE_URL,
        secureUrl: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Thầy trò Trường TH & THCS Vĩnh Thực chụp ảnh lưu niệm cùng cán bộ, chiến sĩ Đồn Biên phòng Cửa khẩu cảng Vạn Gia chiều 11/12/2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Ấm tình quân – dân nơi xã đảo: Tổng vệ sinh, chăm sóc bồn hoa, cây cảnh tại Trường TH & THCS Vĩnh Thực",
    description:
      "Chiều 11/12/2026, thầy trò Trường TH & THCS Vĩnh Thực phối hợp Đồn Biên phòng Cửa khẩu cảng Vạn Gia ra quân vệ sinh môi trường, xây dựng trường học xanh – sạch – đẹp.",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Thầy trò Trường TH & THCS Vĩnh Thực chụp ảnh lưu niệm cùng cán bộ, chiến sĩ Đồn Biên phòng Cửa khẩu cảng Vạn Gia",
      },
    ],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline:
    "Ấm tình quân – dân nơi xã đảo: Trường TH & THCS Vĩnh Thực phối hợp Đồn Biên phòng Cửa khẩu cảng Vạn Gia tổng vệ sinh, chăm sóc bồn hoa, cây cảnh",
  description:
    "Chiều ngày 11/12/2026, thực hiện Kế hoạch phối hợp số 48/KHPH-TH&THCS, Trường TH & THCS Vĩnh Thực phối hợp Đồn Biên phòng Cửa khẩu cảng Vạn Gia tổng vệ sinh khuôn viên, chăm sóc bồn hoa, cây cảnh tại điểm trường chính.",
  image: [OG_IMAGE_URL],
  datePublished: "2026-12-11T13:30:00+07:00",
  dateModified: "2026-12-11T16:55:00+07:00",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": ARTICLE_URL,
  },
  author: {
    "@type": "Organization",
    name: "Ban Biên tập Trường TH & THCS Vĩnh Thực",
  },
  publisher: {
    "@type": "EducationalOrganization",
    name: "Trường Tiểu học và Trung học cơ sở Vĩnh Thực",
    logo: {
      "@type": "ImageObject",
      url: "https://ththcsvinhthuc.edu.vn/brand/logo.jpeg",
    },
  },
};

export default function VeSinhMoiTruongBienPhongPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <VeSinhMoiTruongBienPhongContent />
    </>
  );
}
