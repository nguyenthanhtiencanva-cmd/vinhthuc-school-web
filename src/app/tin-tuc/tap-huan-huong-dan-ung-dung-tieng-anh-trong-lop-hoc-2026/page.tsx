import type { Metadata } from "next";
import TapHuanTiengAnhContent from "./TapHuanTiengAnhContent";

export const metadata: Metadata = {
  title:
    "Trường TH & THCS Vĩnh Thực tổ chức tập huấn \"Hướng dẫn ứng dụng Tiếng Anh trong lớp học\" dành cho giáo viên các môn học",
  description:
    "Ngày 27/11/2026, Trường TH & THCS Vĩnh Thực tổ chức tập huấn chuyên môn Hướng dẫn ứng dụng Tiếng Anh trong lớp học dành cho giáo viên các môn học, do nhóm Tiếng Anh (cô giáo Đinh Thị Mỳ – Nhóm trưởng) chuẩn bị nội dung và trực tiếp hướng dẫn.",
  openGraph: {
    type: "article",
    siteName: "Trường TH & THCS Vĩnh Thực",
    locale: "vi_VN",
    title:
      "Trường TH & THCS Vĩnh Thực tổ chức tập huấn Hướng dẫn ứng dụng Tiếng Anh trong lớp học",
    description:
      "Ngày 27/11/2026, nhóm Tiếng Anh (cô giáo Đinh Thị Mỳ – Nhóm trưởng) trực tiếp tập huấn 5 nhóm tình huống giao tiếp Tiếng Anh trong lớp học dành cho toàn thể giáo viên các môn học.",
    url: "https://ththcsvinhthuc.edu.vn/tin-tuc/tap-huan-huong-dan-ung-dung-tieng-anh-trong-lop-hoc-2026",
    images: [
      {
        url: "https://ththcsvinhthuc.edu.vn/images/tap-huan-tieng-anh-2026/tap-huan-tieng-anh-2026-og-1200x630.jpg",
        secureUrl:
          "https://ththcsvinhthuc.edu.vn/images/tap-huan-tieng-anh-2026/tap-huan-tieng-anh-2026-og-1200x630.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Tập huấn Hướng dẫn ứng dụng Tiếng Anh trong lớp học tại Trường TH & THCS Vĩnh Thực",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Trường TH & THCS Vĩnh Thực tổ chức tập huấn Hướng dẫn ứng dụng Tiếng Anh trong lớp học",
    description:
      "Tập huấn chuyên môn dành cho giáo viên các môn học do nhóm Tiếng Anh (cô giáo Đinh Thị Mỳ – Nhóm trưởng) trực tiếp hướng dẫn ngày 27/11/2026.",
    images: [
      {
        url: "https://ththcsvinhthuc.edu.vn/images/tap-huan-tieng-anh-2026/tap-huan-tieng-anh-2026-og-1200x630.jpg",
        width: 1200,
        height: 630,
        alt: "Tập huấn Hướng dẫn ứng dụng Tiếng Anh trong lớp học tại Trường TH & THCS Vĩnh Thực",
      },
    ],
  },
};

export default function TapHuanTiengAnhPage() {
  return <TapHuanTiengAnhContent />;
}
