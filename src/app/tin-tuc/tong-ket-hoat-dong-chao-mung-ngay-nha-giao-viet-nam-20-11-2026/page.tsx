import type { Metadata } from "next";
import TongKet2011Content from "./TongKet2011Content";

export const metadata: Metadata = {
  title:
    "Tổng kết chuỗi hoạt động thi đua chào mừng kỷ niệm 44 năm Ngày Nhà giáo Việt Nam 20/11 (1982 – 2026)",
  description:
    "Sáng ngày 30/11/2026, Trường TH & THCS Vĩnh Thực tổ chức tổng kết và trao thưởng đợt thi đua chào mừng kỷ niệm 44 năm Ngày Nhà giáo Việt Nam 20/11 tại cả 03 điểm trường với 29 tập thể lớp tham gia các hoạt động Hoa điểm tốt, Sáng tạo STEM, vẽ tranh Em vẽ thành phố Quảng Ninh, lớp học sạch đẹp và trải nghiệm di tích lịch sử.",
  openGraph: {
    type: "article",
    siteName: "Trường TH & THCS Vĩnh Thực",
    locale: "vi_VN",
    title:
      "Tổng kết chuỗi hoạt động thi đua chào mừng kỷ niệm 44 năm Ngày Nhà giáo Việt Nam 20/11 (1982 – 2026)",
    description:
      "Vinh danh các tập thể lớp dẫn đầu tại 03 phân hiệu (7A1, 5B, 7A2, 5A1, 1A1, 2B2) cùng 15 giải cá nhân vẽ tranh và các sản phẩm STEM tiêu biểu của thầy trò Trường TH & THCS Vĩnh Thực.",
    url: "https://ththcsvinhthuc.edu.vn/tin-tuc/tong-ket-hoat-dong-chao-mung-ngay-nha-giao-viet-nam-20-11-2026",
    images: [
      {
        url: "https://ththcsvinhthuc.edu.vn/images/tong-ket-20-11-2026/tong-ket-20-11-2026-og-1200x630.jpg",
        secureUrl:
          "https://ththcsvinhthuc.edu.vn/images/tong-ket-20-11-2026/tong-ket-20-11-2026-og-1200x630.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Tổng kết chuỗi hoạt động thi đua chào mừng kỷ niệm 44 năm Ngày Nhà giáo Việt Nam 20/11 tại Trường TH & THCS Vĩnh Thực",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Tổng kết chuỗi hoạt động thi đua chào mừng 44 năm Ngày Nhà giáo Việt Nam 20/11",
    description:
      "Trường TH & THCS Vĩnh Thực tổng kết đợt thi đua chào mừng 20/11 tại cả 03 điểm trường: Hoa điểm tốt, Sáng tạo STEM, Em vẽ thành phố Quảng Ninh và trải nghiệm di tích lịch sử.",
    images: [
      {
        url: "https://ththcsvinhthuc.edu.vn/images/tong-ket-20-11-2026/tong-ket-20-11-2026-og-1200x630.jpg",
        width: 1200,
        height: 630,
        alt: "Tổng kết chuỗi hoạt động thi đua chào mừng 44 năm Ngày Nhà giáo Việt Nam 20/11 tại Trường TH & THCS Vĩnh Thực",
      },
    ],
  },
};

export default function TongKet2011Page() {
  return <TongKet2011Content />;
}
