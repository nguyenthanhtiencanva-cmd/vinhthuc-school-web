"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Sparkles,
  Trophy,
  Award,
  Palette,
  Cpu,
  BookOpen,
  Landmark,
  Users,
  CheckCircle2,
  X,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Share2,
  Printer,
  Medal,
  Star,
} from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  aspect: "wide169" | "landscape43" | "portrait34";
}

const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "/images/tong-ket-20-11-2026/01-trao-thuong-phan-hieu-vinh-trung-bia.jpg",
    alt: "Thầy Đinh Công Thép – Phó Hiệu trưởng cùng các thầy cô trao thưởng cho học sinh trước không gian trưng bày sản phẩm STEM và tranh vẽ tại Phân hiệu Vĩnh Trung",
    caption:
      "Thầy Đinh Công Thép – Phó Hiệu trưởng cùng các thầy cô trao thưởng cho học sinh trước không gian trưng bày sản phẩm STEM và tranh vẽ tại Phân hiệu Vĩnh Trung sáng ngày 30/11/2026.",
    aspect: "wide169",
  },
  {
    src: "/images/tong-ket-20-11-2026/02-toan-canh-tong-ket-khu-trung-tam.jpg",
    alt: "Toàn cảnh lễ chào cờ tổng kết đợt thi đua chào mừng Ngày Nhà giáo Việt Nam 20/11 tại Khu Trung tâm (Thôn Đầu Đông)",
    caption:
      "Toàn cảnh lễ chào cờ tổng kết đợt thi đua chào mừng Ngày Nhà giáo Việt Nam 20/11 tại Khu Trung tâm (Thôn Đầu Đông).",
    aspect: "landscape43",
  },
  {
    src: "/images/tong-ket-20-11-2026/03-tong-ket-trien-lam-thon-dau-tan.jpg",
    alt: "Quang cảnh lễ tổng kết và triển lãm tranh vẽ Em vẽ thành phố Quảng Ninh tại Điểm trường Thôn Đầu Tán",
    caption:
      "Quang cảnh lễ tổng kết và không gian triển lãm tranh vẽ \"Em vẽ thành phố Quảng Ninh\" tại Điểm trường Thôn Đầu Tán.",
    aspect: "landscape43",
  },
  {
    src: "/images/tong-ket-20-11-2026/04-toan-canh-tong-ket-phan-hieu-vinh-trung.jpg",
    alt: "Không khí trang nghiêm, rực rỡ sắc màu STEM và hội họa trong buổi tổng kết tại Phân hiệu Vĩnh Trung",
    caption:
      "Không khí trang nghiêm, rực rỡ sắc màu STEM và hội họa trong buổi tổng kết tại Phân hiệu Vĩnh Trung.",
    aspect: "wide169",
  },
  {
    src: "/images/tong-ket-20-11-2026/05-cham-thi-stem-ngoi-nha-thong-minh-khoi-5.jpg",
    alt: "Học sinh thuyết trình mô hình STEM Ngôi nhà thông minh – Năng lượng sạch trước Ban Giám khảo",
    caption:
      "Học sinh thuyết trình mô hình STEM \"Ngôi nhà thông minh – Năng lượng sạch\" (điện gió, pin mặt trời) trước Ban Giám khảo.",
    aspect: "portrait34",
  },
  {
    src: "/images/tong-ket-20-11-2026/06-thuyet-trinh-stem-he-mat-troi-khoi-3.jpg",
    alt: "Học sinh Khối 3 tự tin giới thiệu sản phẩm STEM Mô hình Hệ Mặt Trời 3D trực quan, sinh động",
    caption:
      "Học sinh Khối 3 tự tin giới thiệu sản phẩm STEM \"Mô hình Hệ Mặt Trời 3D\" trực quan, sinh động.",
    aspect: "portrait34",
  },
  {
    src: "/images/tong-ket-20-11-2026/07-san-pham-stem-dao-la-nha-bien-ca-la-que-huong.jpg",
    alt: "Sản phẩm STEM bản đồ Đảo là nhà – Biển cả là quê hương của học sinh Khối 4",
    caption:
      "Sản phẩm STEM bản đồ \"Đảo là nhà – Biển cả là quê hương\" của học sinh Khối 4, giàu ý nghĩa giáo dục tình yêu biển đảo.",
    aspect: "portrait34",
  },
  {
    src: "/images/tong-ket-20-11-2026/08-trien-lam-tranh-em-ve-thanh-pho-quang-ninh.jpg",
    alt: "Góc triển lãm những tác phẩm tiêu biểu trong cuộc thi vẽ tranh Em vẽ thành phố Quảng Ninh",
    caption:
      "Góc triển lãm những tác phẩm tiêu biểu trong cuộc thi vẽ tranh \"Em vẽ thành phố Quảng Ninh\" với hình ảnh Hải đăng Vĩnh Thực, Vịnh Hạ Long và mái trường thân yêu.",
    aspect: "wide169",
  },
  {
    src: "/images/tong-ket-20-11-2026/09-boc-tham-hom-phieu-hoa-diem-tot.jpg",
    alt: "Khoảnh khắc học sinh hào hứng bốc thăm tại Hòm phiếu Hoa điểm tốt trong buổi tổng kết ở Khu Trung tâm",
    caption:
      "Khoảnh khắc học sinh hào hứng bốc thăm tại \"Hòm phiếu Hoa điểm tốt\" trong buổi tổng kết sáng 30/11/2026 tại Khu Trung tâm.",
    aspect: "portrait34",
  },
  {
    src: "/images/tong-ket-20-11-2026/10-trao-thuong-hoc-sinh-khu-trung-tam.jpg",
    alt: "Đại diện nhà trường trao phần thưởng tuyên dương các học sinh tiêu biểu tại Khu Trung tâm (Thôn Đầu Đông)",
    caption:
      "Đại diện nhà trường trao phần thưởng tuyên dương các học sinh tiêu biểu tại Khu Trung tâm (Thôn Đầu Đông).",
    aspect: "landscape43",
  },
  {
    src: "/images/tong-ket-20-11-2026/11-trao-thuong-hoc-sinh-thon-dau-tan.jpg",
    alt: "Đại diện nhà trường trao thưởng chúc mừng các em học sinh đạt thành tích xuất sắc tại Điểm trường Thôn Đầu Tán",
    caption:
      "Đại diện nhà trường trao thưởng chúc mừng các em học sinh đạt thành tích xuất sắc tại Điểm trường Thôn Đầu Tán.",
    aspect: "landscape43",
  },
];

interface TopClassRow {
  campus: string;
  campusRank: number;
  className: string;
  schoolRank: string;
  total: number;
  highlight: string;
}

const TOP_SIX_CLASSES: TopClassRow[] = [
  {
    campus: "Khu Trung tâm (Thôn Đầu Đông)",
    campusRank: 1,
    className: "7A1",
    schoolRank: "Hạng 1 toàn trường",
    total: 41,
    highlight:
      "Nhất Học tập, Nhất Tranh tập thể, Nhất Tranh cá nhân, Nhì STEM, Nhì Vệ sinh lớp",
  },
  {
    campus: "Khu Trung tâm (Thôn Đầu Đông)",
    campusRank: 2,
    className: "7A2",
    schoolRank: "Đồng Hạng 3 toàn trường",
    total: 26,
    highlight: "Nhất Vệ sinh lớp, Nhì Học tập, Nhì STEM",
  },
  {
    campus: "Điểm trường Thôn Đầu Tán",
    campusRank: 1,
    className: "5A1",
    schoolRank: "Đồng Hạng 3 toàn trường",
    total: 26,
    highlight: "Nhất STEM, Nhất Vệ sinh lớp, Ba Tranh tập thể",
  },
  {
    campus: "Điểm trường Thôn Đầu Tán",
    campusRank: 2,
    className: "1A1",
    schoolRank: "Đồng Hạng 5 toàn trường",
    total: 22,
    highlight: "Nhất Tranh tập thể, Ba STEM, Ba Vệ sinh lớp",
  },
  {
    campus: "Phân hiệu Vĩnh Trung",
    campusRank: 1,
    className: "5B",
    schoolRank: "Hạng 2 toàn trường",
    total: 40,
    highlight:
      "Nhất STEM, Nhất Vệ sinh lớp, Nhì Tranh tập thể, 03 giải Tranh cá nhân (Nhất, Nhì, Ba)",
  },
  {
    campus: "Phân hiệu Vĩnh Trung",
    campusRank: 2,
    className: "2B2",
    schoolRank: "Đồng Hạng 5 toàn trường",
    total: 22,
    highlight: "Nhì Vệ sinh lớp, Nhì Tranh tập thể, Ba STEM",
  },
];

interface ClassScoreRow {
  className: string;
  total: number;
  study?: string;
  stem?: string;
  clean?: string;
  groupArt?: string;
  indivArt?: string;
  note?: string;
}

type CampusKey = "trung-tam" | "dau-tan" | "vinh-trung";

const CAMPUS_SCORES: Record<
  CampusKey,
  { label: string; shortLabel: string; count: number; rows: ClassScoreRow[] }
> = {
  "trung-tam": {
    label: "Khu Trung tâm (Thôn Đầu Đông)",
    shortLabel: "Khu Trung tâm",
    count: 8,
    rows: [
      {
        className: "7A1",
        total: 41,
        study: "Nhất (10)",
        stem: "Nhì (8)",
        clean: "Nhì (8)",
        groupArt: "Nhất (10)",
        indivArt: "Nhất: 01 (5)",
        note: "Nhóm tác giả",
      },
      {
        className: "7A2",
        total: 26,
        study: "Nhì (8)",
        stem: "Nhì (8)",
        clean: "Nhất (10)",
      },
      {
        className: "8A2",
        total: 20,
        stem: "Nhì (8)",
        clean: "Ba (6)",
        groupArt: "Ba (6)",
      },
      {
        className: "8A1",
        total: 14,
        stem: "Nhì (8)",
        groupArt: "KK (4)",
        indivArt: "KK: 01 (2)",
        note: "Trần Thị Thuý Nga",
      },
      { className: "6A1", total: 12, stem: "Ba (6)", clean: "Ba (6)" },
      { className: "6A2", total: 10, study: "KK (4)", stem: "Ba (6)" },
      {
        className: "9A1",
        total: 6,
        stem: "KK (4)",
        indivArt: "KK: 01 (2)",
        note: "Hoàng Thị Hồng Ngọc",
      },
      { className: "9A2", total: 4, stem: "KK (4)" },
    ],
  },
  "dau-tan": {
    label: "Điểm trường Thôn Đầu Tán",
    shortLabel: "Thôn Đầu Tán",
    count: 11,
    rows: [
      {
        className: "5A1",
        total: 26,
        stem: "Nhất (10)",
        clean: "Nhất (10)",
        groupArt: "Ba (6)",
      },
      {
        className: "1A1",
        total: 22,
        stem: "Ba (6)",
        clean: "Ba (6)",
        groupArt: "Nhất (10)",
      },
      {
        className: "5A2",
        total: 21,
        stem: "Nhất (10)",
        groupArt: "Nhì (8)",
        indivArt: "Ba: 01 (3)",
        note: "Lê Anh Hùng",
      },
      {
        className: "3A2",
        total: 20,
        stem: "KK (4)",
        clean: "Nhì (8)",
        groupArt: "KK (4)",
        indivArt: "Nhì: 01 (4)",
        note: "Lê Hoàng Gia Hân",
      },
      {
        className: "3A1",
        total: 12,
        stem: "KK (4)",
        clean: "Ba (6)",
        indivArt: "KK: 01 (2)",
        note: "Nguyễn Ngọc Bảo Anh",
      },
      {
        className: "1A2",
        total: 12,
        stem: "Ba (6)",
        indivArt: "Nhì: 01 (4), KK: 01 (2)",
        note: "Hoàng Ngọc Tường Vy, Vũ Hoàng Yến Nhi",
      },
      { className: "4A2", total: 10, stem: "KK (4)", clean: "Ba (6)" },
      {
        className: "2A2",
        total: 8,
        stem: "Ba (6)",
        indivArt: "KK: 01 (2)",
        note: "Lê Huyền Thương",
      },
      { className: "2A1", total: 6, stem: "Ba (6)" },
      { className: "4A1", total: 4, stem: "KK (4)" },
      { className: "4A3", total: 4, stem: "KK (4)" },
    ],
  },
  "vinh-trung": {
    label: "Phân hiệu Vĩnh Trung",
    shortLabel: "Phân hiệu Vĩnh Trung",
    count: 10,
    rows: [
      {
        className: "5B",
        total: 40,
        stem: "Nhất (10)",
        clean: "Nhất (10)",
        groupArt: "Nhì (8)",
        indivArt: "Nhất (5), Nhì (4), Ba (3)",
        note: "Nguyễn Lan Phương, Vương Bảo Ngọc, Phạm Anh Khoa",
      },
      {
        className: "2B2",
        total: 22,
        stem: "Ba (6)",
        clean: "Nhì (8)",
        groupArt: "Nhì (8)",
      },
      {
        className: "1B",
        total: 21,
        stem: "Ba (6)",
        clean: "Ba (6)",
        groupArt: "Ba (6)",
        indivArt: "Ba: 01 (3)",
        note: "Bùi Nguyễn Hoàng Hải",
      },
      {
        className: "2B1",
        total: 18,
        stem: "Ba (6)",
        clean: "Ba (6)",
        groupArt: "Ba (6)",
      },
      {
        className: "9B",
        total: 18,
        study: "KK (4)",
        stem: "KK (4)",
        groupArt: "Nhì (8)",
        indivArt: "KK: 01 (2)",
        note: "Phạm Lê Huy",
      },
      {
        className: "3B",
        total: 16,
        stem: "KK (4)",
        clean: "Nhì (8)",
        groupArt: "KK (4)",
      },
      {
        className: "6B",
        total: 16,
        study: "Ba (6)",
        stem: "Ba (6)",
        groupArt: "KK (4)",
      },
      {
        className: "4B",
        total: 14,
        stem: "KK (4)",
        clean: "Ba (6)",
        groupArt: "KK (4)",
      },
      { className: "7B", total: 14, study: "Ba (6)", stem: "Nhì (8)" },
      {
        className: "8B",
        total: 12,
        stem: "Nhì (8)",
        indivArt: "Nhì: 01 (4)",
        note: "Đặng Thị Nhã Uyên",
      },
    ],
  },
};

const INDIVIDUAL_ART_AWARDS = [
  {
    rank: "Giải Nhất (02 giải)",
    badgeClass: "bg-amber-100 text-amber-900 border-amber-300",
    winners: ["Nhóm tác giả (lớp 7A1)", "Em Nguyễn Lan Phương (lớp 5B)"],
  },
  {
    rank: "Giải Nhì (04 giải)",
    badgeClass: "bg-sky-100 text-sky-900 border-sky-300",
    winners: [
      "Em Lê Hoàng Gia Hân (lớp 3A2)",
      "Em Hoàng Ngọc Tường Vy (lớp 1A2)",
      "Em Vương Bảo Ngọc (lớp 5B)",
      "Em Đặng Thị Nhã Uyên (lớp 8B)",
    ],
  },
  {
    rank: "Giải Ba (03 giải)",
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300",
    winners: [
      "Em Lê Anh Hùng (lớp 5A2)",
      "Em Phạm Anh Khoa (lớp 5B)",
      "Em Bùi Nguyễn Hoàng Hải (lớp 1B)",
    ],
  },
  {
    rank: "Giải Khuyến khích (06 giải)",
    badgeClass: "bg-slate-100 text-slate-800 border-slate-300",
    winners: [
      "Em Trần Thị Thuý Nga (lớp 8A1)",
      "Em Hoàng Thị Hồng Ngọc (lớp 9A1)",
      "Em Nguyễn Ngọc Bảo Anh (lớp 3A1)",
      "Em Vũ Hoàng Yến Nhi (lớp 1A2)",
      "Em Lê Huyền Thương (lớp 2A2)",
      "Em Phạm Lê Huy (lớp 9B)",
    ],
  },
];

interface ArticleFigureProps {
  index: number;
  onSelect: (idx: number) => void;
  sizes?: string;
  objectPosition?: string;
  compactCaption?: boolean;
}

function ArticleFigure({
  index,
  onSelect,
  sizes = "(max-width: 896px) 100vw, 896px",
  objectPosition = "object-center",
  compactCaption = false,
}: ArticleFigureProps) {
  const image = GALLERY_IMAGES[index];
  const aspectClass =
    image.aspect === "portrait34"
      ? "aspect-[3/4]"
      : image.aspect === "landscape43"
        ? "aspect-[4/3]"
        : "aspect-video";

  return (
    <figure className="space-y-2.5">
      <div
        className={`relative ${aspectClass} w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 group cursor-pointer shadow-xs`}
        onClick={() => onSelect(index)}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          className={`object-cover ${objectPosition} group-hover:scale-102 transition-transform duration-300`}
        />
        <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
          <span className="bg-slate-900/80 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5" /> Xem ảnh lớn
          </span>
        </div>
      </div>
      <figcaption
        className={`text-center ${compactCaption ? "text-xs" : "text-xs sm:text-sm"} text-slate-500 italic px-2 leading-relaxed`}
      >
        {image.caption}
      </figcaption>
    </figure>
  );
}

export default function TongKet2011Content() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showFullTable, setShowFullTable] = useState(false);
  const [activeCampus, setActiveCampus] = useState<CampusKey>("trung-tam");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_IMAGES.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  const handleShareFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      "_blank"
    );
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Đã sao chép liên kết bài viết vào bộ nhớ tạm!");
  };

  const selectedImage =
    selectedIndex !== null ? GALLERY_IMAGES[selectedIndex] : null;
  const campusData = CAMPUS_SCORES[activeCampus];

  return (
    <main className="bg-slate-50 min-h-screen py-8 sm:py-12 lg:py-16">
      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#tin-tuc"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-sky-700 transition-colors hover:text-sky-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Quay lại Tin tức &amp; Hoạt động</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200">
            <Trophy className="w-3.5 h-3.5 text-amber-600" />
            <span>Kỷ niệm 44 năm Ngày Nhà giáo Việt Nam 20/11</span>
          </span>
        </div>

        {/* Main Article Container */}
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
          {/* Cover Hero Banner */}
          <div
            className="relative aspect-video w-full bg-slate-900 overflow-hidden group cursor-pointer"
            onClick={() => setSelectedIndex(0)}
          >
            <Image
              src={GALLERY_IMAGES[0].src}
              alt={GALLERY_IMAGES[0].alt}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover object-center group-hover:scale-102 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white text-xs sm:text-sm drop-shadow-md">
              <span className="bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/20 inline-flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                <span>
                  Tổng kết chuỗi hoạt động thi đua chào mừng 44 năm Ngày Nhà giáo Việt Nam 20/11 (1982 – 2026)
                </span>
              </span>
            </div>
          </div>

          {/* Article Header */}
          <div className="p-6 sm:p-8 lg:p-10 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-wider border border-rose-200">
                <Award className="w-3.5 h-3.5" />
                TỔNG KẾT THI ĐUA 20/11
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold border border-sky-200">
                <Users className="w-3.5 h-3.5" />
                29 tập thể lớp • 03 điểm trường
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-snug tracking-tight">
              Tổng kết chuỗi hoạt động thi đua chào mừng kỷ niệm 44 năm Ngày Nhà giáo Việt Nam 20/11 (1982 – 2026)
            </h1>

            {/* Meta info row */}
            <div className="mt-5 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs sm:text-sm text-slate-500 border-t border-slate-100 pt-4">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-sky-600" />
                <span>Sáng ngày 30/11/2026</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-amber-600" />
                <span>03 điểm trường – Trường TH &amp; THCS Vĩnh Thực</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Ban Biên tập Vĩnh Thực</span>
              </span>
            </div>
          </div>

          {/* Sapo Box */}
          <div className="px-6 sm:px-8 lg:px-10 pt-6 sm:pt-8 space-y-6">
            <div className="rounded-2xl bg-sky-50/80 border border-sky-100 p-4 sm:p-6 text-slate-700 text-sm sm:text-base leading-relaxed font-medium italic border-l-4 border-l-sky-600">
              Hướng tới kỷ niệm 44 năm Ngày Nhà giáo Việt Nam (20/11/1982 – 20/11/2026) và Ngày Văn hóa Việt Nam (24/11), trong tháng 11/2026, Trường TH &amp; THCS Vĩnh Thực đã triển khai đồng bộ chuỗi hoạt động thi đua sôi nổi, thiết thực tại cả 03 điểm trường với sự tham gia hào hứng của 29 tập thể lớp. Sáng ngày 30/11/2026, nhà trường đã long trọng tổ chức tổng kết và trao thưởng, ghi nhận những &ldquo;bông hoa điểm tốt&rdquo;, sản phẩm STEM sáng tạo và tác phẩm hội họa giàu ý nghĩa tri ân thầy cô giáo nơi xã đảo.
            </div>

            {/* Quick Campaign Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-sky-700">
                  29
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-slate-600 mt-0.5">
                  Tập thể lớp tham gia
                </div>
              </div>
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-amber-600">
                  03
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-slate-600 mt-0.5">
                  Điểm trường đồng loạt
                </div>
              </div>
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-emerald-600">
                  05
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-slate-600 mt-0.5">
                  Mảng hoạt động trọng tâm
                </div>
              </div>
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-rose-600">
                  15
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-slate-600 mt-0.5">
                  Giải cá nhân vẽ tranh
                </div>
              </div>
            </div>
          </div>

          {/* Article Body */}
          <div className="p-6 sm:p-8 lg:p-10 space-y-9 text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
            {/* Section 1 */}
            <div className="space-y-4">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                <span className="w-2 h-6 bg-sky-600 rounded-full inline-block shrink-0"></span>
                1. Phát động đồng bộ, lan tỏa sâu rộng tới cả 03 điểm trường
              </h2>
              <p>
                Thực hiện <strong>Kế hoạch số 43/KH-TH&amp;THCS</strong> ngày 26/10/2026, <strong>Kế hoạch số 44/KH-TH&amp;THCS</strong> ngày 29/10/2026 (triển khai Công văn số 3694/KH-SGDĐT của Sở Giáo dục và Đào tạo Quảng Ninh) và <strong>Kế hoạch số 45/KH-TH&amp;THCS</strong> ngày 11/11/2026, đợt thi đua cao điểm được tổ chức từ ngày <strong>02/11 đến ngày 20/11/2026</strong> (cùng hoạt động trải nghiệm di tích lịch sử ngày <strong>23/11/2026</strong>) tại cả 03 cơ sở: <strong>Khu Trung tâm (Thôn Đầu Đông)</strong>, <strong>Điểm trường Thôn Đầu Tán</strong> và <strong>Phân hiệu Vĩnh Trung</strong> với đầy đủ <strong>29 tập thể lớp</strong> (12 lớp THCS, 17 lớp Tiểu học).
              </p>
              <p>
                Mọi nội dung thi đua đều gắn chặt với nhiệm vụ nâng cao chất lượng giáo dục toàn diện, tạo sân chơi lành mạnh, bổ ích để mỗi học sinh gửi gắm lòng biết ơn tới các thầy cô giáo bằng chính những thành tích học tập và sản phẩm sáng tạo thiết thực.
              </p>

              {/* Campus Overview Gallery: Photo 2 + Photo 3 (4:3 side by side) + Photo 4 (16:9 full) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <ArticleFigure
                  index={1}
                  onSelect={setSelectedIndex}
                  sizes="(max-width: 640px) 100vw, 420px"
                  compactCaption
                />
                <ArticleFigure
                  index={2}
                  onSelect={setSelectedIndex}
                  sizes="(max-width: 640px) 100vw, 420px"
                  compactCaption
                />
              </div>
              <div className="pt-1">
                <ArticleFigure index={3} onSelect={setSelectedIndex} />
              </div>
            </div>

            {/* Section 2: 5 Highlight Activities */}
            <div className="space-y-7 pt-2">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                <span className="w-2 h-6 bg-amber-500 rounded-full inline-block shrink-0"></span>
                2. Năm dấu ấn nổi bật trong chuỗi hoạt động chào mừng 20/11
              </h2>

              {/* 2.1 Hoa điểm tốt + Portrait Photo 9 */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-bold border border-sky-200">
                    <BookOpen className="w-3.5 h-3.5 text-sky-600" />
                    <span>Dấu ấn 1 • Thi đua Dạy tốt – Học tốt</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    Phong trào &ldquo;Hoa điểm tốt&rdquo; và &ldquo;Ngày học tốt – Tuần học tốt&rdquo;
                  </h3>
                  <p>
                    Ngay từ đầu tháng 11, các tập thể lớp đã xây dựng <em>&ldquo;Vườn hoa điểm tốt&rdquo;</em>, tích cực ghi nhận những điểm 9, điểm 10 thực chất trong học tập, kết hợp chấm điểm 10 Sổ ghi đầu bài ở cấp THCS.
                  </p>
                  <p>
                    Đặc biệt, hoạt động bốc thăm <strong>&ldquo;Hòm phiếu Hoa điểm tốt&rdquo;</strong> trong sáng tổng kết 30/11/2026 đã tạo nên không khí hào hứng, rộn ràng tiếng vỗ tay cổ vũ tinh thần tự giác vươn lên của các em học sinh.
                  </p>
                </div>
                <div className="md:col-span-5">
                  <ArticleFigure
                    index={8}
                    onSelect={setSelectedIndex}
                    sizes="(max-width: 768px) 100vw, 340px"
                    compactCaption
                  />
                </div>
              </div>

              {/* 2.2 Cuộc thi Sáng tạo sản phẩm STEM + 3-column Portrait Grid */}
              <div className="space-y-4 pt-3 border-t border-slate-100">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold border border-indigo-200">
                  <Cpu className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Dấu ấn 2 • Tư duy khoa học &amp; Ứng dụng thực tiễn</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  Cuộc thi Sáng tạo sản phẩm STEM – Khơi nguồn đam mê khám phá
                </h3>
                <p>
                  Được tổ chức chấm thi trực tiếp theo khối lớp trong hai ngày <strong>17–18/11/2026</strong>, cuộc thi đã quy tụ nhiều mô hình công phu, thẩm mỹ và gắn liền với kiến thức bài học. Tiêu biểu là mô hình <strong>&ldquo;Ngôi nhà thông minh – Thành phố xanh năng lượng sạch&rdquo;</strong> ứng dụng điện gió và pin mặt trời (Khối 5), <strong>&ldquo;Mô hình Hệ Mặt Trời 3D&rdquo;</strong> (Khối 3), bản đồ biển đảo <strong>&ldquo;Đảo là nhà – Biển cả là quê hương&rdquo;</strong> (Khối 4), <strong>&ldquo;Lăng Chủ tịch Hồ Chí Minh&rdquo;</strong> (Khối 6), <strong>&ldquo;Rạp chiếu Mini&rdquo;</strong> (Khối 7), <strong>&ldquo;Tên lửa nước&rdquo;</strong>, mô hình <strong>&ldquo;Home Sweet Home&rdquo;</strong> cùng các bảng học toán trực quan của học sinh Khối 1, Khối 2.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                  <ArticleFigure
                    index={4}
                    onSelect={setSelectedIndex}
                    sizes="(max-width: 640px) 100vw, 270px"
                    compactCaption
                  />
                  <ArticleFigure
                    index={5}
                    onSelect={setSelectedIndex}
                    sizes="(max-width: 640px) 100vw, 270px"
                    compactCaption
                  />
                  <ArticleFigure
                    index={6}
                    onSelect={setSelectedIndex}
                    sizes="(max-width: 640px) 100vw, 270px"
                    compactCaption
                  />
                </div>
              </div>

              {/* 2.3 Cuộc thi vẽ tranh + Wide Photo 8 */}
              <div className="space-y-4 pt-3 border-t border-slate-100">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold border border-rose-200">
                  <Palette className="w-3.5 h-3.5 text-rose-600" />
                  <span>Dấu ấn 3 • Hội họa &amp; Tình yêu quê hương</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  Cuộc thi vẽ tranh &ldquo;Em vẽ thành phố Quảng Ninh&rdquo; và không gian triển lãm sân trường
                </h3>
                <p>
                  Triển khai từ <strong>30/10 đến 19/11/2026</strong> ở cả hai hạng mục cá nhân (khổ A3) và tập thể (khổ A2), cuộc thi nhận được sự hưởng ứng sôi nổi của học sinh toàn trường. Từ các tác phẩm tiêu biểu nhất của mỗi lớp, nhà trường đã dựng không gian triển lãm ngay tại sân trường cả 03 điểm trường. Những nét cọ trong trẻo khắc họa ngọn Hải đăng Vĩnh Thực, Vịnh Hạ Long, con tàu vươn khơi, mái trường và hình ảnh người thầy đã trở thành điểm nhấn nghệ thuật sâu lắng trong mùa tri ân 20/11.
                </p>
                <ArticleFigure index={7} onSelect={setSelectedIndex} />
              </div>

              {/* 2.4 & 2.5 Clean Classroom + Historical Heritage Visit Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-100">
                <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-5 space-y-2.5">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Dấu ấn 4 • Môi trường học đường</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    Hội thi &ldquo;Lớp học sạch sẽ, gọn gàng, ngăn nắp&rdquo;
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Diễn ra từ ngày <strong>09/11 đến 19/11/2026</strong>, 29 tập thể lớp tại cả 03 phân hiệu đã tích cực tổng vệ sinh, sắp xếp bàn ghế khoa học, chăm sóc cây xanh và trang trí góc học tập thân thiện, chung tay xây dựng môi trường học đường <em>&ldquo;Xanh – Sạch – Đẹp – An toàn&rdquo;</em>.
                  </p>
                </div>

                <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-5 space-y-2.5">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                    <Landmark className="w-3.5 h-3.5 text-amber-700" />
                    <span>Dấu ấn 5 • Ngày Văn hóa Việt Nam 24/11</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    Trải nghiệm Di tích lịch sử địa phương (Chiều 23/11/2026)
                  </h3>
                  <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5 leading-relaxed list-disc pl-4">
                    <li>
                      <strong>Đoàn 1 (lớp 9A1, 9A2):</strong> Tham quan, tìm hiểu tại <strong>Đình Vĩnh Thực</strong> (thôn Vạn Gia) do thầy <strong>Khổng Duy Phong</strong> – Hiệu trưởng làm Trưởng đoàn, cùng cô Vương Thị Hiền (GVCN 9A2) và cô Nguyễn Ninh Phương (GVCN 9A1) phụ trách.
                    </li>
                    <li>
                      <strong>Đoàn 2 (lớp 9B):</strong> Tham quan, tìm hiểu tại <strong>Đền thờ Đại tướng quân Lê Bá Đức</strong> (thôn Vĩnh Trung) do cô <strong>Nguyễn Thị Huế</strong> – Phó Hiệu trưởng làm Trưởng đoàn, cùng cô Lê Thị Hiền và cô Đoàn Thị Linh (GVCN 9B) phụ trách.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 3: Results & Honor Roll */}
            <div className="space-y-6 pt-4">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                <span className="w-2 h-6 bg-rose-600 rounded-full inline-block shrink-0"></span>
                3. Kết quả thi đua và Bảng vàng tuyên dương sáng 30/11/2026
              </h2>
              <p>
                Căn cứ kết quả chấm điểm công tâm, khách quan ở từng hạng mục (<em>Cấp THCS gồm 4 nội dung: Học tập, STEM, Vệ sinh lớp, Vẽ tranh; Cấp Tiểu học gồm 3 nội dung: STEM, Vệ sinh lớp, Vẽ tranh</em>), sáng ngày <strong>30/11/2026</strong>, nhà trường đã đồng loạt tổ chức lễ tổng kết, biểu dương và trao thưởng cho các tập thể, cá nhân tiêu biểu tại cả 03 điểm trường.
              </p>

              {/* Award Ceremony Photos at Center & Dau Tan */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ArticleFigure
                  index={9}
                  onSelect={setSelectedIndex}
                  sizes="(max-width: 640px) 100vw, 420px"
                  compactCaption
                />
                <ArticleFigure
                  index={10}
                  onSelect={setSelectedIndex}
                  sizes="(max-width: 640px) 100vw, 420px"
                  compactCaption
                />
              </div>

              {/* A. Top 6 Classes Honor Table */}
              <div className="space-y-3 pt-2">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-500 shrink-0" />
                  <span>
                    A. Tuyên dương 06 tập thể lớp dẫn đầu tại 03 phân hiệu (Top 6 toàn trường)
                  </span>
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-sky-900 text-white">
                        <th className="py-3 px-3.5 font-bold">Phân hiệu / Điểm trường</th>
                        <th className="py-3 px-3 font-bold text-center">Lớp</th>
                        <th className="py-3 px-3 font-bold text-center">Tổng điểm</th>
                        <th className="py-3 px-3.5 font-bold">Thành tích nổi bật</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {TOP_SIX_CLASSES.map((row, idx) => (
                        <tr
                          key={row.className}
                          className={
                            idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                          }
                        >
                          <td className="py-3 px-3.5 font-medium text-slate-700">
                            <div>{row.campus}</div>
                            <div className="text-[11px] text-amber-700 font-semibold mt-0.5">
                              Top {row.campusRank} phân hiệu • {row.schoolRank}
                            </div>
                          </td>
                          <td className="py-3 px-3 text-center">
                            <span className="inline-flex items-center justify-center min-w-[44px] px-2.5 py-1 rounded-xl bg-amber-100 text-amber-900 font-extrabold border border-amber-300">
                              {row.className}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-center font-extrabold text-sky-800 text-sm sm:text-base">
                            {row.total}đ
                          </td>
                          <td className="py-3 px-3.5 text-slate-600 leading-relaxed">
                            {row.highlight}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 italic">
                  Cùng nhiều tập thể đạt thành tích ấn tượng theo sát phía sau như: 5A2 (21đ), 1B (21đ), 8A2 (20đ), 3A2 (20đ), 9B (18đ), 2B1 (18đ), 6B (16đ), 3B (16đ)...
                </p>
              </div>

              {/* B. Category Highlights */}
              <div className="space-y-3 pt-2">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Star className="w-5 h-5 text-sky-600 shrink-0" />
                  <span>B. Kết quả nổi bật theo từng mảng thi đua tập thể</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5">
                    <h4 className="font-bold text-slate-900 text-sm">
                      Thi đua Học tập (Cấp THCS)
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      <strong>Giải Nhất:</strong> 7A1 • <strong>Giải Nhì:</strong> 7A2 • <strong>Giải Ba:</strong> 7B, 6B • <strong>Giải Khuyến khích:</strong> 9B, 6A2.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5">
                    <h4 className="font-bold text-slate-900 text-sm">
                      Sáng tạo sản phẩm STEM (Chấm theo khối)
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      <strong>Giải Nhất:</strong> Khối 5 • <strong>Giải Nhì:</strong> Khối 7, Khối 8 • <strong>Giải Ba:</strong> Khối 6, Khối 2, Khối 1 • <strong>Giải Khuyến khích:</strong> Khối 9, Khối 4, Khối 3.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5">
                    <h4 className="font-bold text-slate-900 text-sm">
                      Lớp học sạch sẽ, gọn gàng, ngăn nắp
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      <strong>Giải Nhất</strong> thuộc về các tập thể: <strong>7A2</strong> (Khu Trung tâm), <strong>5A1</strong> (Thôn Đầu Tán) và <strong>5B</strong> (Phân hiệu Vĩnh Trung).
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5">
                    <h4 className="font-bold text-slate-900 text-sm">
                      Vẽ tranh tập thể &ldquo;Em vẽ thành phố Quảng Ninh&rdquo;
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      <strong>Giải Nhất:</strong> 7A1, 1A1 • <strong>Giải Nhì:</strong> 5B, 5A2, 2B2, 9B • <strong>Giải Ba:</strong> 8A2, 5A1, 1B, 2B1 • <strong>Giải Khuyến khích:</strong> 8A1, 6B, 4B, 3A2, 3B.
                    </p>
                  </div>
                </div>
              </div>

              {/* C. 15 Individual Drawing Awards */}
              <div className="space-y-3 pt-2">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Medal className="w-5 h-5 text-rose-600 shrink-0" />
                  <span>
                    C. Vinh danh 15 giải cá nhân cuộc thi vẽ tranh &ldquo;Em vẽ thành phố Quảng Ninh&rdquo;
                  </span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {INDIVIDUAL_ART_AWARDS.map((tier) => (
                    <div
                      key={tier.rank}
                      className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5 shadow-2xs"
                    >
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${tier.badgeClass}`}
                      >
                        {tier.rank}
                      </span>
                      <ul className="space-y-1 text-xs sm:text-sm text-slate-700 list-disc pl-5">
                        {tier.winners.map((winner) => (
                          <li key={winner} className="font-medium">
                            {winner}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* D. Optional Expandable Complete 29-Class Lookup */}
              <div className="pt-2">
                <div className="rounded-2xl border border-sky-200/80 bg-sky-50/40 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setShowFullTable((prev) => !prev)}
                    className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-sky-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <Award className="w-5 h-5 text-sky-700 shrink-0" />
                      <div>
                        <div className="text-sm sm:text-base font-bold text-slate-900">
                          Tra cứu Bảng điểm chi tiết cả 29 tập thể lớp theo 03 phân hiệu
                        </div>
                        <div className="text-xs text-slate-500">
                          Bấm để {showFullTable ? "thu gọn" : "mở xem"} chi tiết điểm Học tập, STEM, Vệ sinh và Vẽ tranh của từng lớp
                        </div>
                      </div>
                    </div>
                    <span className="p-1.5 rounded-xl bg-white border border-sky-200 text-sky-700 shrink-0">
                      {showFullTable ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {showFullTable && (
                    <div className="p-4 sm:p-5 border-t border-sky-200/70 bg-white space-y-4">
                      {/* Campus Tabs */}
                      <div className="flex flex-wrap gap-2">
                        {(
                          Object.keys(CAMPUS_SCORES) as CampusKey[]
                        ).map((key) => {
                          const item = CAMPUS_SCORES[key];
                          const isActive = activeCampus === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setActiveCampus(key)}
                              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                                isActive
                                  ? "bg-sky-700 text-white shadow-xs"
                                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                              }`}
                            >
                              {item.shortLabel} ({item.count} lớp)
                            </button>
                          );
                        })}
                      </div>

                      <div className="text-xs text-slate-500">
                        Quy ước điểm tập thể: Nhất (10đ), Nhì (8đ), Ba (6đ), KK (4đ) • Cá nhân: Nhất (5đ), Nhì (4đ), Ba (3đ), KK (2đ).
                      </div>

                      <div className="overflow-x-auto rounded-xl border border-slate-200">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-slate-100 text-slate-800 border-b border-slate-200">
                              <th className="py-2.5 px-2.5 text-center font-bold">
                                STT
                              </th>
                              <th className="py-2.5 px-2.5 font-bold">Lớp</th>
                              <th className="py-2.5 px-2.5 text-center font-bold">
                                Tổng
                              </th>
                              <th className="py-2.5 px-2.5 font-bold">
                                Học tập
                              </th>
                              <th className="py-2.5 px-2.5 font-bold">STEM</th>
                              <th className="py-2.5 px-2.5 font-bold">
                                Vệ sinh
                              </th>
                              <th className="py-2.5 px-2.5 font-bold">
                                Tranh tập thể
                              </th>
                              <th className="py-2.5 px-2.5 font-bold">
                                Tranh cá nhân
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {campusData.rows.map((row, i) => (
                              <tr
                                key={row.className}
                                className={
                                  i < 2
                                    ? "bg-amber-50/50"
                                    : i % 2 === 0
                                      ? "bg-white"
                                      : "bg-slate-50/50"
                                }
                              >
                                <td className="py-2.5 px-2.5 text-center font-semibold text-slate-500">
                                  {i + 1}
                                </td>
                                <td className="py-2.5 px-2.5 font-bold text-slate-900">
                                  {row.className}
                                </td>
                                <td className="py-2.5 px-2.5 text-center font-extrabold text-sky-800">
                                  {row.total}
                                </td>
                                <td className="py-2.5 px-2.5 text-slate-600">
                                  {row.study || "—"}
                                </td>
                                <td className="py-2.5 px-2.5 text-slate-600">
                                  {row.stem || "—"}
                                </td>
                                <td className="py-2.5 px-2.5 text-slate-600">
                                  {row.clean || "—"}
                                </td>
                                <td className="py-2.5 px-2.5 text-slate-600">
                                  {row.groupArt || "—"}
                                </td>
                                <td className="py-2.5 px-2.5 text-slate-600">
                                  {row.indivArt ? (
                                    <div>
                                      <span>{row.indivArt}</span>
                                      {row.note && (
                                        <div className="text-[11px] text-slate-500">
                                          ({row.note})
                                        </div>
                                      )}
                                    </div>
                                  ) : (
                                    "—"
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Section 4: Conclusion */}
            <div className="space-y-4 pt-2">
              <div className="rounded-2xl bg-gradient-to-br from-sky-50 via-white to-amber-50/60 border border-sky-200/80 p-5 sm:p-6 space-y-2.5">
                <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
                  <span>Lan tỏa động lực cho thắng lợi của năm học 2026 – 2027</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Chuỗi hoạt động chào mừng kỷ niệm 44 năm Ngày Nhà giáo Việt Nam 20/11 của Trường TH &amp; THCS Vĩnh Thực đã khép lại thành công tốt đẹp, để lại nhiều dấu ấn sâu sắc trong lòng thầy cô, học sinh và phụ huynh xã đảo. Những kết quả đáng tự hào từ đợt thi đua chính là động lực tinh thần to lớn để tập thể sư phạm và các em học sinh toàn trường tiếp tục nỗ lực, gặt hái thêm nhiều thành tích rực rỡ trong năm học 2026 – 2027.
                </p>
              </div>
            </div>

            {/* Signature & Share Bar */}
            <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
              <div>
                <p className="font-bold text-slate-800">
                  BAN BIÊN TẬP TRƯỜNG TH &amp; THCS VĨNH THỰC
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Tổng kết đợt thi đua 20/11 sáng ngày 30/11/2026 • Cả 03 điểm trường
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleShareFacebook}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1877F2] text-white text-xs font-semibold hover:bg-blue-600 transition-colors shadow-2xs cursor-pointer"
                  title="Chia sẻ lên Facebook"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Chia sẻ</span>
                </button>
                <button
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                  title="Sao chép liên kết"
                >
                  <span>Copy Link</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                  title="In bài viết"
                  aria-label="In bài viết"
                >
                  <Printer className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related News Section */}
        <div className="mt-10 sm:mt-12">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-sky-600 rounded-full inline-block"></span>
            TIN TỨC &amp; HOẠT ĐỘNG KHÁC
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/tin-tuc/tap-huan-huong-dan-ung-dung-tieng-anh-trong-lop-hoc-2026"
              className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-sky-300 hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-sky-700 uppercase tracking-wider">
                  CHUYÊN MÔN &amp; ĐỔI MỚI
                </span>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors line-clamp-2 mt-1">
                  Trường TH &amp; THCS Vĩnh Thực tổ chức tập huấn &ldquo;Hướng dẫn ứng dụng Tiếng Anh trong lớp học&rdquo; dành cho giáo viên các môn học
                </h4>
              </div>
              <span className="text-xs text-slate-400 mt-3 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> 27/11/2026
              </span>
            </Link>

            <Link
              href="/tin-tuc/thu-cam-on-ngan-hang-agribank-dong-quang-ninh-tang-02-tivi-75-inch-2026"
              className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-sky-300 hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-rose-700 uppercase tracking-wider">
                  TRI ÂN &amp; ĐỒNG HÀNH 20/11
                </span>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors line-clamp-2 mt-1">
                  Thư cảm ơn Ngân hàng Agribank – Chi nhánh Đông Quảng Ninh trao tặng 02 chiếc Tivi 75 inch
                </h4>
              </div>
              <span className="text-xs text-slate-400 mt-3 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> 20/11/2026
              </span>
            </Link>
          </div>
        </div>
      </article>

      {/* Lightbox Modal with Prev/Next Navigation */}
      {selectedImage && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between mb-2 px-1">
              <span className="text-xs sm:text-sm font-semibold text-white/80 bg-white/10 px-3 py-1 rounded-full">
                Ảnh {selectedIndex + 1} / {GALLERY_IMAGES.length}
              </span>
              <button
                onClick={() => setSelectedIndex(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="relative w-full h-[70vh] sm:h-[76vh] rounded-2xl overflow-hidden border border-white/20 bg-black">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-contain"
                priority
              />

              <button
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + GALLERY_IMAGES.length) %
                      GALLERY_IMAGES.length
                  )
                }
                className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 transition-colors cursor-pointer"
                aria-label="Ảnh trước"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex + 1) % GALLERY_IMAGES.length
                  )
                }
                className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 transition-colors cursor-pointer"
                aria-label="Ảnh tiếp theo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-3 text-center text-xs sm:text-sm text-slate-200 bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 max-w-2xl flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{selectedImage.caption}</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
