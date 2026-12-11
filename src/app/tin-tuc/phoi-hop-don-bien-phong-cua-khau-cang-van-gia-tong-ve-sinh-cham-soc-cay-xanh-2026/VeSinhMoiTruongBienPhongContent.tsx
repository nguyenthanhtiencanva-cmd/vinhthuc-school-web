"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Sparkles,
  Leaf,
  Trees,
  ShieldCheck,
  HeartHandshake,
  Recycle,
  Wrench,
  CheckCircle2,
  FileText,
  Eye,
  Download,
  ExternalLink,
  X,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Share2,
  Printer,
  Check,
  Trophy,
} from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

const PLAN_PDF_URL =
  "/documents/ke-hoach-48-phoi-hop-ve-sinh-moi-truong-don-bien-phong-van-gia-2026.pdf";

const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "/images/ve-sinh-moi-truong-bien-phong-2026/01-luu-niem-quan-dan-ve-sinh-moi-truong-bia.jpg",
    alt: "Ban Giám hiệu, thầy cô giáo, học sinh lớp 7A1, 7A2 Trường TH & THCS Vĩnh Thực chụp ảnh lưu niệm cùng cán bộ, chiến sĩ Đồn Biên phòng Cửa khẩu cảng Vạn Gia chiều 11/12/2026",
    caption:
      "Ban Giám hiệu, thầy cô giáo, học sinh lớp 7A1, 7A2 Trường TH & THCS Vĩnh Thực chụp ảnh lưu niệm cùng cán bộ, chiến sĩ Đồn Biên phòng Cửa khẩu cảng Vạn Gia sau buổi hành quân dã ngoại làm công tác dân vận chiều ngày 11/12/2026.",
  },
  {
    src: "/images/ve-sinh-moi-truong-bien-phong-2026/02-bien-phong-hoc-sinh-don-vuon-hoa-hong.jpg",
    alt: "Cán bộ, chiến sĩ Đồn Biên phòng Cửa khẩu cảng Vạn Gia cùng học sinh dọn vệ sinh khu vực vườn hoa hồng phía trước nhà trường",
    caption:
      "Cán bộ, chiến sĩ Đồn Biên phòng Cửa khẩu cảng Vạn Gia cùng các em học sinh phối hợp phát quang, thu gom lá rụng quanh khu vực vườn hoa, cây xanh phía trước nhà trường.",
  },
  {
    src: "/images/ve-sinh-moi-truong-bien-phong-2026/03-hoc-sinh-quet-don-truong-hoc-hanh-phuc.jpg",
    alt: "Học sinh Trường TH & THCS Vĩnh Thực hăng hái quét dọn trước bồn hoa và bảng thông điệp Trường học hạnh phúc",
    caption:
      "Các em học sinh lớp 7A1, 7A2 hăng hái quét dọn, giữ gìn vệ sinh sạch đẹp trước bồn hoa và bảng thông điệp “Trường học hạnh phúc”.",
  },
  {
    src: "/images/ve-sinh-moi-truong-bien-phong-2026/04-toan-canh-tong-ve-sinh-san-truong-chinh.jpg",
    alt: "Toàn cảnh không khí lao động vệ sinh sôi nổi của học sinh và bộ đội Biên phòng trong sân trường chính Trường TH & THCS Vĩnh Thực",
    caption:
      "Học sinh lớp 7A1, 7A2 phối hợp cùng cán bộ, chiến sĩ Biên phòng đồng loạt quét dọn sân trường chính và thu gom rác thải vào thùng quy định.",
  },
  {
    src: "/images/ve-sinh-moi-truong-bien-phong-2026/05-chien-si-bien-phong-cung-hoc-sinh-quet-san.jpg",
    alt: "Khoảnh khắc gần gũi khi chiến sĩ Đồn Biên phòng Cửa khẩu cảng Vạn Gia cùng học sinh quét và thu gom lá rụng bên bồn hoa sân trường",
    caption:
      "Khoảnh khắc ấm áp tình quân – dân: Cán bộ, chiến sĩ Đồn Biên phòng Cửa khẩu cảng Vạn Gia cùng học sinh quét và thu gom lá rụng bên bồn hoa sân trường.",
  },
  {
    src: "/images/ve-sinh-moi-truong-bien-phong-2026/06-chien-si-bien-phong-cham-soc-bon-hoa.jpg",
    alt: "Cán bộ, chiến sĩ Đồn Biên phòng Cửa khẩu cảng Vạn Gia nhổ cỏ dại, xới đất chăm sóc từng gốc hoa trong khuôn viên nhà trường",
    caption:
      "Cán bộ, chiến sĩ Biên phòng tỉ mỉ xới đất, nhổ cỏ dại, chăm sóc từng gốc hoa và hàng cây xanh trong khuôn viên điểm trường chính.",
  },
  {
    src: "/images/ve-sinh-moi-truong-bien-phong-2026/07-quan-dan-chung-tay-don-vuon-hoa-san-truong.jpg",
    alt: "Cán bộ, chiến sĩ Biên phòng và học sinh phối hợp nhịp nhàng vệ sinh, thu gom cỏ rác quanh các bồn hoa sân trường",
    caption:
      "Cán bộ, chiến sĩ Biên phòng và các em học sinh phối hợp nhịp nhàng trong công tác nhổ cỏ, quét dọn và thu gom rác quanh các bồn hoa.",
  },
  {
    src: "/images/ve-sinh-moi-truong-bien-phong-2026/08-hieu-truong-khong-duy-phong-cung-bien-phong-chinh-trang-cay-canh.jpg",
    alt: "Thầy Khổng Duy Phong – Hiệu trưởng Trường TH & THCS Vĩnh Thực cùng cán bộ Đồn Biên phòng trực tiếp di chuyển đôn đá, chỉnh trang khu vực chậu hoa giấy",
    caption:
      "Thầy Khổng Duy Phong – Hiệu trưởng nhà trường cùng cán bộ Đồn Biên phòng trực tiếp khiêng đôn đá, sắp xếp chỉnh trang khu vực chậu hoa giấy tại sân trường.",
  },
  {
    src: "/images/ve-sinh-moi-truong-bien-phong-2026/09-bien-phong-ho-tro-sap-xep-thiet-bi-the-thao.jpg",
    alt: "Các chiến sĩ Đồn Biên phòng Cửa khẩu cảng Vạn Gia hỗ trợ nhà trường di chuyển, sắp xếp gọn gàng trụ thiết bị thể thao quanh dãy phòng học",
    caption:
      "Các chiến sĩ Biên phòng hỗ trợ nhà trường di chuyển, sắp xếp gọn gàng trụ thiết bị thể thao và chậu cảnh quanh khu vực các dãy phòng học.",
  },
];

const WORK_ITEMS = [
  {
    icon: Leaf,
    color: "bg-emerald-100 text-emerald-700",
    title: "1. Phát quang, tổng vệ sinh khuôn viên",
    desc: "Thu gom rác thải, lá rụng, phát quang cỏ dại toàn bộ khu vực sân trường, hàng rào, lối đi và xung quanh các dãy phòng học.",
  },
  {
    icon: Trees,
    color: "bg-teal-100 text-teal-700",
    title: "2. Chăm sóc bồn hoa, cây cảnh",
    desc: "Xới đất, nhổ cỏ dại, cắt tỉa cành khô, tưới nước và chỉnh trang các bồn hoa hồng, chậu hoa giấy cùng hàng cây xanh sân trường.",
  },
  {
    icon: Wrench,
    color: "bg-sky-100 text-sky-700",
    title: "3. Chỉnh trang, sắp xếp cơ sở vật chất",
    desc: "Hỗ trợ di chuyển, kê đặt lại các đôn đá, chậu cây cảnh và sắp xếp gọn gàng trụ thiết bị thể thao quanh khu vực phòng học.",
  },
  {
    icon: Recycle,
    color: "bg-amber-100 text-amber-700",
    title: "4. Phân loại rác & đảm bảo an toàn",
    desc: "Phân loại rác thải hữu cơ – vô cơ, thu gom tập kết đúng điểm quy định; chuẩn bị đầy đủ dụng cụ, nước uống và giám sát an toàn lao động.",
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

  return (
    <figure className="space-y-2.5">
      <div
        className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 group cursor-pointer shadow-xs"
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

export default function VeSinhMoiTruongBienPhongContent() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const isAnyModalOpen = selectedIndex !== null || isPdfModalOpen;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
        setIsPdfModalOpen(false);
        return;
      }
      if (selectedIndex === null) return;
      if (e.key === "ArrowRight") {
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

    if (isAnyModalOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, isPdfModalOpen]);

  const handleShareFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  const selectedImage =
    selectedIndex !== null ? GALLERY_IMAGES[selectedIndex] : null;

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-12 lg:py-16">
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
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
            <HeartHandshake className="w-3.5 h-3.5 text-emerald-600" />
            <span>Hành quân dã ngoại • Công tác dân vận</span>
          </span>
        </div>

        {/* Main Article Container */}
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
          {/* Cover Hero Banner */}
          <div
            className="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden group cursor-pointer"
            onClick={() => setSelectedIndex(0)}
          >
            <Image
              src={GALLERY_IMAGES[0].src}
              alt={GALLERY_IMAGES[0].alt}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover object-[center_58%] group-hover:scale-102 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white text-xs sm:text-sm drop-shadow-md">
              <span className="bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/20 inline-flex items-center gap-2">
                <Leaf className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  Ấm tình quân – dân nơi xã đảo Vĩnh Thực chiều ngày 11/12/2026
                </span>
              </span>
            </div>
          </div>

          {/* Article Header */}
          <div className="p-6 sm:p-8 lg:p-10 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider border border-emerald-200">
                <HeartHandshake className="w-3.5 h-3.5" />
                ĐOÀN KẾT QUÂN – DÂN &amp; MÔI TRƯỜNG
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-semibold border border-sky-200">
                <ShieldCheck className="w-3.5 h-3.5" />
                Đồn Biên phòng Cửa khẩu cảng Vạn Gia
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-snug tracking-tight">
              Ấm tình quân – dân nơi xã đảo: Trường TH &amp; THCS Vĩnh Thực phối hợp Đồn Biên phòng Cửa khẩu cảng Vạn Gia tổng vệ sinh, chăm sóc bồn hoa, cây cảnh
            </h1>

            {/* Meta info row */}
            <div className="mt-5 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs sm:text-sm text-slate-500 border-t border-slate-100 pt-4">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-sky-600" />
                <span>Chiều Thứ Sáu, ngày 11/12/2026</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-emerald-600" />
                <span>
                  Điểm trường chính – Trường TH &amp; THCS Vĩnh Thực, xã Vĩnh Thực, tỉnh Quảng Ninh
                </span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Ban Biên tập Vĩnh Thực</span>
              </span>
            </div>
          </div>

          {/* Sapo Box */}
          <div className="px-6 sm:px-8 lg:px-10 pt-6 sm:pt-8">
            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-100 p-4 sm:p-6 text-slate-700 text-sm sm:text-base leading-relaxed font-medium italic border-l-4 border-l-emerald-600">
              Chiều ngày 11/12/2026, thực hiện Kế hoạch phối hợp số 48/KHPH-TH&amp;THCS ngày 07/12/2026 và gắn với đợt hành quân dã ngoại làm công tác dân vận của đơn vị kết nghĩa, Trường Tiểu học và Trung học cơ sở Vĩnh Thực đã phối hợp với Đồn Biên phòng Cửa khẩu cảng Vạn Gia tổ chức ra quân dọn dẹp vệ sinh môi trường, chăm sóc bồn hoa, cây cảnh và chỉnh trang khuôn viên tại điểm trường chính (xã Vĩnh Thực, tỉnh Quảng Ninh).
            </div>
          </div>

          {/* Official Plan 48 PDF Card */}
          <div className="px-6 sm:px-8 lg:px-10 pt-6">
            <div className="rounded-2xl border border-slate-200/90 bg-slate-50/90 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex flex-col items-center justify-center shadow-sm shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    <span>KẾ HOẠCH PHỐI HỢP CHÍNH THỨC • SỐ 48/KHPH-TH&amp;THCS</span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5 leading-snug">
                    Kế hoạch phối hợp tổ chức dọn dẹp vệ sinh, chăm sóc bồn hoa, cây cảnh tại trường chính (ký ngày 07/12/2026)
                  </p>
                </div>
              </div>

              <div className="w-full sm:w-auto flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsPdfModalOpen(true)}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold transition-colors shadow-xs cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Xem PDF</span>
                </button>
                <a
                  href={PLAN_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-sky-700" />
                  <span>Tải về</span>
                </a>
              </div>
            </div>
          </div>

          {/* Article Body */}
          <div className="p-6 sm:p-8 lg:p-10 space-y-9 text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
            {/* Section 1 */}
            <div className="space-y-4">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                <span className="w-2 h-6 bg-emerald-600 rounded-full inline-block shrink-0"></span>
                1. Khí thế ra quân sôi nổi, gắn kết tình quân – dân nơi đảo tiền tiêu
              </h2>
              <p>
                Ngay từ <strong>13 giờ 30 phút chiều ngày 11/12/2026</strong>, tại khuôn viên điểm trường chính Trường TH &amp; THCS Vĩnh Thực, không khí lao động đã trở nên vô cùng rộn ràng và ấm áp. Tham gia buổi phối hợp có đông đảo cán bộ, chiến sĩ <strong>Đồn Biên phòng Cửa khẩu cảng Vạn Gia</strong> đang thực hiện nhiệm vụ hành quân dã ngoại làm công tác dân vận; về phía nhà trường có <strong>Ban Giám hiệu</strong> (trực tiếp chỉ đạo và cùng tham gia là thầy <strong>Khổng Duy Phong – Hiệu trưởng nhà trường</strong>), các thầy cô giáo là đoàn viên Đoàn Thanh niên, các thầy giáo nam cùng toàn thể học sinh hai lớp <strong>7A1 và 7A2</strong>.
              </p>
              <p>
                Sau 15 phút tập trung phổ biến nhiệm vụ, phân chia khu vực rõ ràng và quán triệt nội quy an toàn lao động, các tổ phối hợp giữa chiến sĩ Biên phòng, thầy cô giáo và học sinh nhanh chóng bắt tay vào công việc với tinh thần khẩn trương, nền nếp và tràn đầy năng lượng tích cực.
              </p>

              {/* Photo 2: Rose garden cleanup (replacing school gate photo) */}
              <div className="pt-1">
                <ArticleFigure index={1} onSelect={setSelectedIndex} />
              </div>

              {/* Photo 3 & Photo 4 side-by-side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <ArticleFigure
                  index={2}
                  onSelect={setSelectedIndex}
                  sizes="(max-width: 640px) 100vw, 420px"
                  compactCaption
                />
                <ArticleFigure
                  index={3}
                  onSelect={setSelectedIndex}
                  sizes="(max-width: 640px) 100vw, 420px"
                  compactCaption
                />
              </div>
            </div>

            {/* Section 2 */}
            <div className="space-y-5 pt-2">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                <span className="w-2 h-6 bg-sky-600 rounded-full inline-block shrink-0"></span>
                2. Triển khai đồng bộ 4 hạng mục chỉnh trang cảnh quan xanh – sạch – đẹp
              </h2>
              <p>
                Bám sát <strong>Kế hoạch phối hợp số 48/KHPH-TH&amp;THCS</strong>, lực lượng tham gia đã triển khai nhịp nhàng, hiệu quả toàn bộ các phần việc từ khu vực ngoài hàng rào, vườn hoa phía trước cho đến từng bồn cây, lối đi và sân trường phía trong:
              </p>

              {/* 4 Key Work Items Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {WORK_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-2.5"
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${item.color}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Photo 5: Border guard + student sweeping together */}
              <div className="pt-1">
                <ArticleFigure index={4} onSelect={setSelectedIndex} />
              </div>

              {/* Photo 6 & Photo 7 side-by-side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <ArticleFigure
                  index={5}
                  onSelect={setSelectedIndex}
                  sizes="(max-width: 640px) 100vw, 420px"
                  compactCaption
                />
                <ArticleFigure
                  index={6}
                  onSelect={setSelectedIndex}
                  sizes="(max-width: 640px) 100vw, 420px"
                  compactCaption
                />
              </div>

              <p>
                Đặc biệt, bên cạnh công tác quét dọn và chăm sóc từng gốc hoa, cán bộ, chiến sĩ Đồn Biên phòng Cửa khẩu cảng Vạn Gia còn nhiệt tình hỗ trợ lãnh đạo và các thầy cô nhà trường di chuyển các đôn đá, chậu hoa giấy lớn và sắp xếp lại gọn gàng hệ thống trụ dụng cụ thể thao quanh dãy phòng học. Hình ảnh thầy Hiệu trưởng <strong>Khổng Duy Phong</strong> cùng các cán bộ Biên phòng trực tiếp xắn tay áo khiêng từng đôn chậu cảnh đã tạo nên dấu ấn gương mẫu, gần gũi và đầy trách nhiệm.
              </p>

              {/* Photo 8 & Photo 9 side-by-side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <ArticleFigure
                  index={7}
                  onSelect={setSelectedIndex}
                  sizes="(max-width: 640px) 100vw, 420px"
                  compactCaption
                />
                <ArticleFigure
                  index={8}
                  onSelect={setSelectedIndex}
                  sizes="(max-width: 640px) 100vw, 420px"
                  compactCaption
                />
              </div>
            </div>

            {/* Section 3 */}
            <div className="space-y-5 pt-2">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                <span className="w-2 h-6 bg-amber-500 rounded-full inline-block shrink-0"></span>
                3. Bài học trải nghiệm giàu ý nghĩa về tình yêu quê hương và ý thức bảo vệ môi trường
              </h2>
              <p>
                Chỉ trong một buổi chiều phối hợp tích cực, khuôn viên điểm trường chính Trường TH &amp; THCS Vĩnh Thực đã khoác lên diện mạo khang trang, sạch đẹp, thông thoáng và an toàn hơn, sẵn sàng phục vụ tốt nhất cho các hoạt động dạy và học của thầy trò nhà trường.
              </p>
              <p>
                Ý nghĩa hơn cả, buổi lao động thực tế này chính là một giờ học giáo dục đạo đức và kỹ năng sống trực quan sinh động dành cho các em học sinh lớp <strong>7A1, 7A2</strong>. Khi được trực tiếp làm việc bên cạnh các chú bộ đội Biên phòng và thầy cô giáo, các em không chỉ rèn luyện tinh thần kỷ luật, kỹ năng lao động tập thể và ý thức giữ gìn cảnh quan chung mà còn thêm tự hào, trân trọng những người lính quân hàm xanh đang ngày đêm vững tay súng bảo vệ bình yên vùng biển đảo quê hương.
              </p>
              <p>
                Sau buổi ra quân, nhà trường tiếp tục giao <strong>Đoàn Thanh niên</strong> cùng tập thể hai lớp <strong>7A1, 7A2</strong> duy trì thường xuyên công tác tưới nước, nhổ cỏ và chăm sóc bồn hoa, để môi trường học tập tại Trường TH &amp; THCS Vĩnh Thực luôn giữ vững tiêu chí <strong>&ldquo;Xanh – Sạch – Đẹp – An toàn – Hạnh phúc&rdquo;</strong>.
              </p>

              {/* Closing Group Portrait */}
              <div className="pt-1">
                <ArticleFigure
                  index={0}
                  onSelect={setSelectedIndex}
                  objectPosition="object-[center_58%]"
                />
              </div>

              {/* Gratitude Closing Callout */}
              <div className="rounded-2xl bg-gradient-to-br from-emerald-50 via-white to-sky-50/80 border border-emerald-200/80 p-5 sm:p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-base sm:text-lg">
                  <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
                  <span>
                    Trân trọng cảm ơn sự đồng hành của Đồn Biên phòng Cửa khẩu cảng Vạn Gia!
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Ban Giám hiệu, tập thể sư phạm và học sinh <strong>Trường Tiểu học và Trung học cơ sở Vĩnh Thực</strong> xin trân trọng cảm ơn Đảng ủy, Ban Chỉ huy cùng toàn thể cán bộ, chiến sĩ <strong>Đồn Biên phòng Cửa khẩu cảng Vạn Gia</strong> đã luôn quan tâm, phối hợp chặt chẽ và dành những việc làm hết sức thiết thực cho sự nghiệp giáo dục nơi xã đảo. Kính chúc các đồng chí luôn dồi dào sức khỏe, hoàn thành xuất sắc mọi nhiệm vụ được giao và tiếp tục thắt chặt tình đoàn kết gắn bó quân – dân bền vững!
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
                  Hoạt động phối hợp theo Kế hoạch số 48/KHPH-TH&amp;THCS chiều ngày 11/12/2026
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShareFacebook}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1877F2] text-white text-xs font-semibold hover:bg-blue-600 transition-colors shadow-2xs cursor-pointer"
                  title="Chia sẻ lên Facebook"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Chia sẻ</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    copied
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                  title="Sao chép liên kết"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Đã sao chép!</span>
                    </>
                  ) : (
                    <span>Copy Link</span>
                  )}
                </button>
                <button
                  type="button"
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
            <span className="w-1.5 h-5 bg-emerald-600 rounded-full inline-block"></span>
            TIN TỨC &amp; HOẠT ĐỘNG KHÁC
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/tin-tuc/gap-mat-dong-vien-doi-tuyen-hoc-sinh-gioi-cap-thanh-pho-2026-2027"
              className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-sky-300 hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider inline-flex items-center gap-1">
                  <Trophy className="w-3 h-3" /> CHUYÊN MÔN &amp; HỌC SINH GIỎI
                </span>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors line-clamp-2 mt-1">
                  Trường TH &amp; THCS Vĩnh Thực gặp mặt động viên đội tuyển học sinh giỏi cấp Thành phố năm học 2026–2027
                </h4>
              </div>
              <span className="text-xs text-slate-400 mt-3 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> 08/12/2026
              </span>
            </Link>

            <Link
              href="/tin-tuc/tuyen-truyen-pho-bien-phap-luat-hoc-sinh-xa-dao-vinh-thuc"
              className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-sky-300 hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-sky-700 uppercase tracking-wider inline-flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> AN TOÀN HỌC ĐƯỜNG &amp; PHÁP LUẬT
                </span>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors line-clamp-2 mt-1">
                  Trường TH &amp; THCS Vĩnh Thực phối hợp tuyên truyền, phổ biến pháp luật cho học sinh nơi xã đảo
                </h4>
              </div>
              <span className="text-xs text-slate-400 mt-3 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> 06/11/2026
              </span>
            </Link>
          </div>
        </div>
      </article>

      {/* Lightbox Modal with Prev/Next Navigation */}
      {selectedImage && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh phóng to"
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
                type="button"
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
                type="button"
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
                type="button"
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

      {/* PDF Preview Modal for Plan 48 */}
      {isPdfModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 md:p-6"
          onClick={() => setIsPdfModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Xem toàn văn Kế hoạch phối hợp số 48/KHPH-TH&THCS"
        >
          <div
            className="relative w-full max-w-5xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh] border border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-slate-900 text-white border-b border-slate-800 gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase bg-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded">
                      KẾ HOẠCH PHỐI HỢP
                    </span>
                    <span className="text-xs text-slate-400 hidden sm:inline">
                      Số 48/KHPH-TH&amp;THCS • Ngày 07/12/2026
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white truncate mt-0.5">
                    Tổ chức dọn dẹp vệ sinh, chăm sóc bồn hoa, cây cảnh tại trường chính
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={PLAN_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-700 hover:bg-sky-600 text-white text-xs font-semibold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Mở tab mới / Tải xuống</span>
                  <span className="sm:hidden">Tải về</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsPdfModalOpen(false)}
                  className="p-1.5 sm:p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                  aria-label="Đóng cửa sổ"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 w-full bg-slate-100 p-2 sm:p-3 overflow-hidden">
              <iframe
                src={`${PLAN_PDF_URL}#toolbar=1`}
                className="w-full h-[72vh] sm:h-[80vh] rounded-xl border border-slate-200 shadow-inner bg-white"
                title="Toàn văn Kế hoạch phối hợp số 48/KHPH-TH&THCS"
              />
            </div>

            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 text-center text-[11px] text-slate-500">
              Văn bản ban hành bởi Trường Tiểu học và Trung học cơ sở Vĩnh Thực, xã Vĩnh Thực, tỉnh Quảng Ninh.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
