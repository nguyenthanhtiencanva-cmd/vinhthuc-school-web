import type { MetadataRoute } from "next";
import { hanhTrinh } from "@/data/ve-dia-chi-do";
import { noiChuyen } from "@/data/noi-chuyen-22-12";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ththcsvinhthuc.edu.vn";
  const now = new Date();

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/tin-tuc/${noiChuyen.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tin-tuc/${hanhTrinh.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tin-tuc/phoi-hop-don-bien-phong-cua-khau-cang-van-gia-tong-ve-sinh-cham-soc-cay-xanh-2026`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tin-tuc/gap-mat-dong-vien-doi-tuyen-hoc-sinh-gioi-cap-thanh-pho-2026-2027`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tin-tuc/tong-ket-hoat-dong-chao-mung-ngay-nha-giao-viet-nam-20-11-2026`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tin-tuc/tap-huan-huong-dan-ung-dung-tieng-anh-trong-lop-hoc-2026`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tin-tuc/thu-cam-on-ngan-hang-agribank-dong-quang-ninh-tang-02-tivi-75-inch-2026`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tin-tuc/doi-bong-da-nu-truong-th-thcs-vinh-thuc-gianh-chuc-vo-dich-2026`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tin-tuc/tuyen-truyen-pho-bien-phap-luat-hoc-sinh-xa-dao-vinh-thuc`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/tin-tuc/tiet-hoc-stem-khoa-hoc-tu-nhien-7-mo-hinh-nha-cach-am`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tin-tuc/cong-khai-chi-ngan-sach-quy-3-nam-2026`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/tin-tuc/cong-khai-chi-ngan-sach-quy-2-nam-2026`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tin-tuc/cong-khai-quyet-toan-thu-chi-ngan-sach-quy-1-nam-2026`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tin-tuc/tong-ket-hoat-dong-quan-ly-giao-duc-thanh-thieu-nhi-he-2026`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tin-tuc/tong-ket-nam-hoc-2025-2026-nhiem-vu-nam-hoc-moi`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
