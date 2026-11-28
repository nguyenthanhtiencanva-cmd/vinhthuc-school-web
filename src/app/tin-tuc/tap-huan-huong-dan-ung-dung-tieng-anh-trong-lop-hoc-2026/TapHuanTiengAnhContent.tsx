"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Sparkles,
  BookOpen,
  Languages,
  Users,
  CheckCircle2,
  X,
  Maximize2,
  Share2,
  Printer,
  Award,
  MessageSquare,
} from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  aspect?: "wide169" | "portrait";
}

const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "/images/tap-huan-tieng-anh-2026/khai-mac-tap-huan-ung-dung-tieng-anh.jpg",
    alt: "Đại diện Ban Giám hiệu Trường TH & THCS Vĩnh Thực phát biểu khai mạc buổi tập huấn",
    caption:
      "Đại diện Ban Giám hiệu Trường TH & THCS Vĩnh Thực phát biểu khai mạc và quán triệt mục tiêu buổi tập huấn \"Hướng dẫn ứng dụng Tiếng Anh trong lớp học\" ngày 27/11/2026.",
    aspect: "wide169",
  },
  {
    src: "/images/tap-huan-tieng-anh-2026/toan-canh-hoi-truong-tap-huan-tieng-anh.jpg",
    alt: "Toàn cảnh hội trường Trường TH & THCS Vĩnh Thực trong buổi tập huấn chuyên môn",
    caption:
      "Toàn cảnh hội trường Trường TH & THCS Vĩnh Thực với đông đủ cán bộ, giáo viên các bộ môn tham dự buổi tập huấn chuyên môn.",
    aspect: "wide169",
  },
  {
    src: "/images/tap-huan-tieng-anh-2026/co-dinh-thi-my-huong-dan-ung-dung-tieng-anh.jpg",
    alt: "Cô giáo Đinh Thị Mỳ – Nhóm trưởng nhóm Tiếng Anh trực tiếp hướng dẫn tập huấn",
    caption:
      "Cô giáo Đinh Thị Mỳ – Nhóm trưởng nhóm Tiếng Anh trực tiếp triển khai 5 nội dung ứng dụng mẫu câu giao tiếp Tiếng Anh trong lớp học cho giáo viên các môn học.",
    aspect: "wide169",
  },
  {
    src: "/images/tap-huan-tieng-anh-2026/giao-vien-thuc-hanh-tap-huan-tieng-anh.jpg",
    alt: "Các thầy cô giáo mang theo máy tính cá nhân chăm chú ghi chép và thực hành tại hội trường",
    caption:
      "Các thầy cô giáo mang theo máy tính cá nhân, chăm chú lắng nghe, ghi chép và chủ động thực hành nội dung tập huấn ngay tại hội trường.",
    aspect: "wide169",
  },
  {
    src: "/images/tap-huan-tieng-anh-2026/thuc-hanh-chao-hoi-khoi-dong-tieng-anh.jpg",
    alt: "Ban Giám hiệu và giáo viên trao đổi thực hành phần Chào hỏi và khởi động bằng Tiếng Anh",
    caption:
      "Ban Giám hiệu cùng đội ngũ giáo viên trao đổi sôi nổi, thực hành trực tiếp phần \"1. Chào hỏi và khởi động\" qua các mẫu câu Tiếng Anh thông dụng.",
    aspect: "portrait",
  },
];

const TRAINING_TOPICS = [
  {
    step: "01",
    title: "Chào hỏi và khởi động",
    desc: "Ứng dụng các câu chào thân thiện, tạo bầu không khí tích cực ngay đầu giờ học (như: \"Good morning, class!\", \"Good afternoon, class!\", \"How are you today?\"...).",
  },
  {
    step: "02",
    title: "Ổn định lớp và giao nhiệm vụ",
    desc: "Sử dụng các khẩu lệnh ngắn gọn, rõ ràng giúp giáo viên điều hành nề nếp lớp học, phân công thảo luận nhóm và hướng dẫn học sinh làm bài.",
  },
  {
    step: "03",
    title: "Mời học sinh trả lời",
    desc: "Đa dạng hóa cách tương tác, gọi học sinh phát biểu, trình bày ý kiến trước lớp bằng mẫu câu Tiếng Anh đơn giản, dễ hiểu.",
  },
  {
    step: "04",
    title: "Khen ngợi và khuyến khích",
    desc: "Trao gửi những lời động viên kịp thời bằng Tiếng Anh nhằm khích lệ tinh thần học tập, giúp học sinh tự tin mạnh dạn hơn khi phát biểu.",
  },
  {
    step: "05",
    title: "Kết thúc tiết học",
    desc: "Các mẫu câu nhận xét tiết học, dặn dò bài về nhà và chào tạm biệt gần gũi, giàu cảm xúc sư phạm.",
  },
];

interface ArticleFigureProps {
  image: GalleryImage;
  onSelect: (img: GalleryImage) => void;
  sizes?: string;
  objectPosition?: string;
  compactCaption?: boolean;
}

function ArticleFigure({
  image,
  onSelect,
  sizes = "(max-width: 896px) 100vw, 896px",
  objectPosition = "object-center",
  compactCaption = false,
}: ArticleFigureProps) {
  const aspectClass =
    image.aspect === "portrait" ? "aspect-[3/4]" : "aspect-video";

  return (
    <figure className="space-y-2.5">
      <div
        className={`relative ${aspectClass} w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 group cursor-pointer shadow-xs`}
        onClick={() => onSelect(image)}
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
        className={`text-center ${compactCaption ? "text-xs" : "text-xs sm:text-sm"} text-slate-500 italic px-2`}
      >
        {image.caption}
      </figcaption>
    </figure>
  );
}

export default function TapHuanTiengAnhContent() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleShareFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Đã sao chép liên kết bài viết vào bộ nhớ tạm!");
  };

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
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Sinh hoạt chuyên môn 2026–2027</span>
          </span>
        </div>

        {/* Main Article Container */}
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
          {/* Cover Hero Banner */}
          <div
            className="relative aspect-video w-full bg-slate-900 overflow-hidden group cursor-pointer"
            onClick={() => setSelectedImage(GALLERY_IMAGES[0])}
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
                <Languages className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Tập huấn Hướng dẫn ứng dụng Tiếng Anh trong lớp học dành cho giáo viên các môn học</span>
              </span>
            </div>
          </div>

          {/* Article Header */}
          <div className="p-6 sm:p-8 lg:p-10 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold uppercase tracking-wider border border-sky-200">
                <BookOpen className="w-3.5 h-3.5" />
                CHUYÊN MÔN &amp; ĐỔI MỚI GIÁO DỤC
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-200">
                <Users className="w-3.5 h-3.5" />
                Nhóm Tiếng Anh – Cô giáo Đinh Thị Mỳ
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-snug tracking-tight">
              Trường TH &amp; THCS Vĩnh Thực tổ chức tập huấn &ldquo;Hướng dẫn ứng dụng Tiếng Anh trong lớp học&rdquo; dành cho giáo viên các môn học
            </h1>

            {/* Meta info row */}
            <div className="mt-5 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs sm:text-sm text-slate-500 border-t border-slate-100 pt-4">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-sky-600" />
                <span>Ngày 27/11/2026</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-amber-600" />
                <span>Hội trường Trường TH &amp; THCS Vĩnh Thực</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <Award className="h-4 w-4 text-emerald-600" />
                <span>Ban Biên tập Vĩnh Thực</span>
              </span>
            </div>
          </div>

          {/* Sapo Box */}
          <div className="px-6 sm:px-8 lg:px-10 pt-6 sm:pt-8">
            <div className="rounded-2xl bg-sky-50/80 border border-sky-100 p-4 sm:p-6 text-slate-700 text-sm sm:text-base leading-relaxed font-medium italic border-l-4 border-l-sky-600">
              Ngày 27/11/2026, Trường TH &amp; THCS Vĩnh Thực đã tổ chức buổi tập huấn chuyên môn &ldquo;Hướng dẫn ứng dụng Tiếng Anh trong lớp học&rdquo; dành cho toàn thể giáo viên các môn học, do nhóm Tiếng Anh (cô giáo Đinh Thị Mỳ – Nhóm trưởng) chuẩn bị nội dung và trực tiếp hướng dẫn, nhằm từng bước xây dựng môi trường giao tiếp Tiếng Anh tự nhiên, năng động ngay tại xã đảo.
            </div>
          </div>

          {/* Article Body */}
          <div className="p-6 sm:p-8 lg:p-10 space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
            <p>
              Thực hiện kế hoạch nhiệm vụ năm học 2026–2027 và hưởng ứng chủ trương nâng cao năng lực ngoại ngữ, từng bước xây dựng môi trường giao tiếp Tiếng Anh thân thiện trong nhà trường, ngày <strong>27/11/2026</strong>, <strong>Trường TH &amp; THCS Vĩnh Thực</strong> đã tổ chức buổi tập huấn chuyên đề: <strong>&ldquo;Hướng dẫn ứng dụng Tiếng Anh trong lớp học – Dành cho giáo viên các môn học&rdquo;</strong>.
            </p>
            <p>
              Tham dự buổi tập huấn có Ban Giám hiệu cùng toàn thể cán bộ, giáo viên các tổ chuyên môn trong nhà trường. Theo sự phân công của Ban Giám hiệu, <strong>nhóm Tiếng Anh nhà trường do cô giáo Đinh Thị Mỳ – Nhóm trưởng</strong> làm nòng cốt đã chủ động xây dựng tài liệu, thiết kế bài giảng trực quan và trực tiếp báo cáo, hướng dẫn tập huấn.
            </p>

            {/* Photo 2: Toàn cảnh hội trường */}
            <ArticleFigure image={GALLERY_IMAGES[1]} onSelect={setSelectedImage} />

            {/* Section 1: 5 nhóm tình huống sư phạm */}
            <div className="space-y-4 pt-2">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                <span className="w-2 h-6 bg-sky-600 rounded-full inline-block"></span>
                1. Thiết thực, gần gũi với 5 nhóm tình huống sư phạm cốt lõi
              </h2>
              <p>
                Để giúp giáo viên ở tất cả các bộ môn (không chỉ riêng môn Tiếng Anh) đều có thể tự tin áp dụng ngay vào mỗi tiết dạy, cô giáo <strong>Đinh Thị Mỳ</strong> cùng nhóm Tiếng Anh đã chắt lọc, hệ thống hóa nội dung tập huấn xoay quanh <strong>5 tình huống giao tiếp quen thuộc nhất trong một tiết học</strong>:
              </p>

              {/* 5 Topics Structured Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {TRAINING_TOPICS.map((topic) => (
                  <div
                    key={topic.step}
                    className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5 hover:border-sky-300 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-sky-700 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                        {topic.step}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900">
                        {topic.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-9">
                      {topic.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Photo 3: Cô giáo Đinh Thị Mỳ trình bày */}
              <div className="pt-2">
                <ArticleFigure image={GALLERY_IMAGES[2]} onSelect={setSelectedImage} />
              </div>
            </div>

            {/* Section 2: Tinh thần học tập & thực hành */}
            <div className="space-y-4 pt-4">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                <span className="w-2 h-6 bg-indigo-600 rounded-full inline-block"></span>
                2. Không khí học tập cởi mở – Thực hành ngay tại hội trường
              </h2>
              <p>
                Điểm nhấn nổi bật của buổi tập huấn là tinh thần học hỏi nghiêm túc, cởi mở và giàu tính tương tác. Không chỉ dừng lại ở lý thuyết, các thầy cô giáo ở mọi tổ bộ môn đều chuẩn bị đầy đủ máy tính cá nhân, tài liệu ghi chép và cùng nhau luyện phát âm, trao đổi các tình huống ứng dụng linh hoạt phù hợp với đặc thù cả hai cấp học Tiểu học và THCS.
              </p>

              {/* Photo 4: Giáo viên mang máy tính thực hành */}
              <ArticleFigure image={GALLERY_IMAGES[3]} onSelect={setSelectedImage} />
            </div>

            {/* Section 3: Ý nghĩa + Paired Portrait Photo 5 */}
            <div className="space-y-5 pt-4">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                <span className="w-2 h-6 bg-emerald-600 rounded-full inline-block"></span>
                3. Tạo bước chuyển tích cực cho môi trường ngoại ngữ nơi xã đảo
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-4">
                  <p>
                    Buổi tập huấn ngày 27/11/2026 đã mang lại nhiều kiến thức và công cụ sư phạm thiết thực, giúp mỗi giáo viên Trường TH &amp; THCS Vĩnh Thực thêm tự tin lồng ghép các câu giao tiếp Tiếng Anh cơ bản vào hoạt động dạy học hằng ngày.
                  </p>
                  <div className="rounded-2xl bg-emerald-50/75 border border-emerald-200/80 p-4 sm:p-5 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                      <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Xây dựng môi trường giao tiếp Tiếng Anh tự nhiên</span>
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-950/85 leading-relaxed">
                      Học sinh xã đảo Vĩnh Thực không chỉ tiếp xúc với Tiếng Anh trong tiết học ngoại ngữ mà còn được &ldquo;tắm mình&rdquo; trong môi trường giao tiếp tự nhiên ở nhiều môn học khác nhau – góp phần khơi dậy niềm yêu thích ngoại ngữ, mở rộng cánh cửa hội nhập cho các thế hệ học trò nơi biển đảo tiền tiêu.
                    </p>
                  </div>
                </div>
                <div className="md:col-span-5">
                  <ArticleFigure
                    image={GALLERY_IMAGES[4]}
                    onSelect={setSelectedImage}
                    sizes="(max-width: 768px) 100vw, 340px"
                    objectPosition="object-[center_62%]"
                    compactCaption
                  />
                </div>
              </div>
            </div>

            {/* Signature & Share Bar */}
            <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
              <div>
                <p className="font-bold text-slate-800">BAN BIÊN TẬP TRƯỜNG TH &amp; THCS VĨNH THỰC</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Sinh hoạt chuyên môn ngày 27/11/2026 • Nhóm Tiếng Anh nhà trường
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

            <Link
              href="/tin-tuc/doi-bong-da-nu-truong-th-thcs-vinh-thuc-gianh-chuc-vo-dich-2026"
              className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-sky-300 hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider">
                  VĂN HÓA – THỂ THAO 20/11
                </span>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors line-clamp-2 mt-1">
                  Đội bóng đá nữ Trường TH &amp; THCS Vĩnh Thực xuất sắc giành chức Vô địch Giải Bóng đá nữ năm 2026
                </h4>
              </div>
              <span className="text-xs text-slate-400 mt-3 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> 17/11/2026
              </span>
            </Link>
          </div>
        </div>
      </article>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 sm:right-2 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Đóng"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="relative w-full h-[72vh] sm:h-[78vh] rounded-2xl overflow-hidden border border-white/20 bg-black">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-contain"
                priority
              />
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
