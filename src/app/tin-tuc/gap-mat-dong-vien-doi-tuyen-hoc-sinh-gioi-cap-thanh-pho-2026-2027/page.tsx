import type { Metadata } from "next";
import GapMatDoiTuyenHSGContent from "./GapMatDoiTuyenHSGContent";

export const metadata: Metadata = {
  title:
    "Trường TH & THCS Vĩnh Thực gặp mặt động viên đội tuyển học sinh giỏi cấp Thành phố năm học 2026–2027",
  description:
    "Chiều ngày 08/12/2026, Trường TH & THCS Vĩnh Thực tổ chức gặp mặt động viên và thống nhất chương trình bồi dưỡng cho đội tuyển học sinh giỏi THCS tham dự Kỳ thi chọn học sinh giỏi cấp Thành phố năm học 2026–2027.",
  openGraph: {
    type: "article",
    siteName: "Trường TH & THCS Vĩnh Thực",
    locale: "vi_VN",
    title:
      "Trường TH & THCS Vĩnh Thực gặp mặt động viên đội tuyển học sinh giỏi cấp Thành phố năm học 2026–2027",
    description:
      "Ban Giám hiệu, các thầy cô giáo trực tiếp ôn luyện, quý phụ huynh và các em học sinh đội tuyển HSG cấp Thành phố cùng thống nhất lộ trình bồi dưỡng và tiếp thêm quyết tâm trước kỳ thi.",
    url: "https://ththcsvinhthuc.edu.vn/tin-tuc/gap-mat-dong-vien-doi-tuyen-hoc-sinh-gioi-cap-thanh-pho-2026-2027",
    images: [
      {
        url: "https://ththcsvinhthuc.edu.vn/images/gap-mat-doi-tuyen-hsg-2026/gap-mat-doi-tuyen-hsg-2026-og-1200x630.jpg",
        secureUrl:
          "https://ththcsvinhthuc.edu.vn/images/gap-mat-doi-tuyen-hsg-2026/gap-mat-doi-tuyen-hsg-2026-og-1200x630.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Gặp mặt động viên đội tuyển học sinh giỏi cấp Thành phố năm học 2026–2027 tại Trường TH & THCS Vĩnh Thực",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Trường TH & THCS Vĩnh Thực gặp mặt động viên đội tuyển HSG cấp Thành phố năm học 2026–2027",
    description:
      "Chiều 08/12/2026, Ban Giám hiệu, thầy cô ôn luyện, phụ huynh và học sinh đội tuyển HSG cấp Thành phố họp mặt động viên và thống nhất chương trình bồi dưỡng.",
    images: [
      {
        url: "https://ththcsvinhthuc.edu.vn/images/gap-mat-doi-tuyen-hsg-2026/gap-mat-doi-tuyen-hsg-2026-og-1200x630.jpg",
        width: 1200,
        height: 630,
        alt: "Gặp mặt động viên đội tuyển học sinh giỏi cấp Thành phố năm học 2026–2027 tại Trường TH & THCS Vĩnh Thực",
      },
    ],
  },
};

export default function GapMatDoiTuyenHSGPage() {
  return <GapMatDoiTuyenHSGContent />;
}
