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
  BookOpen,
  Users,
  Target,
  Clock,
  Handshake,
  CheckCircle2,
  X,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Share2,
  Printer,
} from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "/images/gap-mat-doi-tuyen-hsg-2026/01-doi-tuyen-hsg-cap-thanh-pho-quyet-tam-bia.jpg",
    alt: "Ban Giám hiệu, thầy cô giáo bồi dưỡng cùng toàn thể học sinh đội tuyển HSG cấp Thành phố năm học 2026–2027 thể hiện quyết tâm",
    caption:
      "Ban Giám hiệu, các thầy cô giáo bồi dưỡng cùng toàn thể học sinh đội tuyển HSG cấp Thành phố năm học 2026–2027 chụp ảnh lưu niệm, thể hiện tinh thần quyết tâm cao trước thềm kỳ thi.",
  },
  {
    src: "/images/gap-mat-doi-tuyen-hsg-2026/02-toan-canh-buoi-gap-mat-doi-tuyen-hsg.jpg",
    alt: "Toàn cảnh buổi gặp mặt đội tuyển học sinh giỏi cấp Thành phố tại Hội trường Trường TH & THCS Vĩnh Thực chiều ngày 08/12/2026",
    caption:
      "Toàn cảnh buổi gặp mặt tại Hội trường Trường TH & THCS Vĩnh Thực chiều ngày 08/12/2026 với sự tham dự đầy đủ của Ban Giám hiệu, giáo viên ôn luyện, phụ huynh và học sinh đội tuyển.",
  },
  {
    src: "/images/gap-mat-doi-tuyen-hsg-2026/03-hieu-truong-khong-duy-phong-phat-bieu-dong-vien.jpg",
    alt: "Thầy Khổng Duy Phong – Hiệu trưởng Trường TH & THCS Vĩnh Thực phát biểu động viên đội tuyển HSG cấp Thành phố",
    caption:
      "Thầy Khổng Duy Phong – Hiệu trưởng Trường TH & THCS Vĩnh Thực phát biểu động viên, khích lệ tinh thần và giao nhiệm vụ cho thầy trò đội tuyển HSG cấp Thành phố năm học 2026–2027.",
  },
  {
    src: "/images/gap-mat-doi-tuyen-hsg-2026/04-pho-hieu-truong-dinh-cong-thep-trien-khai-ke-hoach.jpg",
    alt: "Thầy Đinh Công Thép – Phó Hiệu trưởng trao đổi, thống nhất chương trình bồi dưỡng và công tác chuẩn bị tham gia kỳ thi",
    caption:
      "Thầy Đinh Công Thép – Phó Hiệu trưởng trao đổi, thống nhất chương trình bồi dưỡng, kế hoạch ôn luyện và công tác chuẩn bị tham gia kỳ thi chọn HSG cấp Thành phố.",
  },
  {
    src: "/images/gap-mat-doi-tuyen-hsg-2026/05-giao-vien-on-luyen-doi-tuyen-chia-se.jpg",
    alt: "Cô giáo trực tiếp ôn luyện đội tuyển chia sẻ định hướng ôn tập và sự phối hợp đồng hành cùng gia đình học sinh",
    caption:
      "Đại diện giáo viên trực tiếp ôn luyện đội tuyển chia sẻ phương pháp bồi dưỡng trọng tâm và sự phối hợp đồng hành chặt chẽ cùng phụ huynh học sinh.",
  },
  {
    src: "/images/gap-mat-doi-tuyen-hsg-2026/06-hoc-sinh-doi-tuyen-hsg-phat-bieu-quyet-tam-1.jpg",
    alt: "Đại diện học sinh đội tuyển HSG phát biểu cảm nghĩ và bày tỏ quyết tâm nỗ lực hết mình",
    caption:
      "Đại diện học sinh đội tuyển HSG bày tỏ niềm vinh dự, cảm ơn sự quan tâm của nhà trường, gia đình và thể hiện quyết tâm nỗ lực hết mình trong kỳ thi sắp tới.",
  },
  {
    src: "/images/gap-mat-doi-tuyen-hsg-2026/07-hoc-sinh-doi-tuyen-hsg-phat-bieu-quyet-tam-2.jpg",
    alt: "Học sinh trong đội tuyển tự tin chia sẻ tinh thần học tập, quyết tâm chinh phục Kỳ thi chọn học sinh giỏi cấp Thành phố",
    caption:
      "Học sinh trong đội tuyển tự tin chia sẻ tinh thần học tập, quyết tâm chinh phục Kỳ thi chọn học sinh giỏi cấp Thành phố năm học 2026–2027.",
  },
  {
    src: "/images/gap-mat-doi-tuyen-hsg-2026/08-chup-anh-luu-niem-thay-tro-doi-tuyen-hsg.jpg",
    alt: "Thầy trò đội tuyển HSG cấp Thành phố Trường TH & THCS Vĩnh Thực chụp ảnh lưu niệm trang trọng khép lại buổi gặp mặt",
    caption:
      "Thầy Khổng Duy Phong – Hiệu trưởng, thầy Đinh Công Thép – Phó Hiệu trưởng cùng các thầy cô giáo bồi dưỡng và toàn thể học sinh đội tuyển HSG chụp ảnh lưu niệm khép lại buổi gặp mặt đầy ý nghĩa.",
  },
];

const KEY_AGREEMENTS = [
  {
    icon: Target,
    color: "bg-sky-100 text-sky-700",
    title: "Lộ trình bồi dưỡng trọng tâm",
    desc: "Xây dựng nội dung ôn tập bám sát định hướng đổi mới, rèn luyện tư duy sáng tạo, phương pháp giải quyết vấn đề và kỹ năng làm bài thi hiệu quả.",
  },
  {
    icon: Clock,
    color: "bg-amber-100 text-amber-700",
    title: "Thời gian biểu học tập khoa học",
    desc: "Cân đối hợp lý giữa chương trình học chính khóa và lịch bồi dưỡng mũi nhọn, đảm bảo sức khỏe thể chất và tâm lý thoải mái, tự tin cho học sinh.",
  },
  {
    icon: Handshake,
    color: "bg-emerald-100 text-emerald-700",
    title: "Phối hợp Nhà trường – Gia đình",
    desc: "Tăng cường trao đổi thường xuyên giữa thầy cô ôn luyện và phụ huynh, tạo mọi điều kiện thuận lợi nhất về tinh thần, thời gian và hậu cần cho các em.",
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

export default function GapMatDoiTuyenHSGContent() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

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
            <span>Giáo dục mũi nhọn 2026–2027</span>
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
              className="object-cover object-[center_72%] group-hover:scale-102 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white text-xs sm:text-sm drop-shadow-md">
              <span className="bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/20 inline-flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                <span>
                  Gặp mặt động viên đội tuyển học sinh giỏi cấp Thành phố năm học 2026–2027
                </span>
              </span>
            </div>
          </div>

          {/* Article Header */}
          <div className="p-6 sm:p-8 lg:p-10 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold uppercase tracking-wider border border-sky-200">
                <BookOpen className="w-3.5 h-3.5" />
                CHUYÊN MÔN &amp; HỌC SINH GIỎI
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold border border-amber-200">
                <Users className="w-3.5 h-3.5" />
                Đội tuyển HSG THCS cấp Thành phố
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-snug tracking-tight">
              Trường TH &amp; THCS Vĩnh Thực gặp mặt động viên đội tuyển học sinh giỏi cấp Thành phố năm học 2026–2027
            </h1>

            {/* Meta info row */}
            <div className="mt-5 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs sm:text-sm text-slate-500 border-t border-slate-100 pt-4">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-sky-600" />
                <span>Chiều Thứ Ba, ngày 08/12/2026</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-amber-600" />
                <span>Hội trường – Trường TH &amp; THCS Vĩnh Thực</span>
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
            <div className="rounded-2xl bg-sky-50/80 border border-sky-100 p-4 sm:p-6 text-slate-700 text-sm sm:text-base leading-relaxed font-medium italic border-l-4 border-l-sky-600">
              Chiều ngày 08/12/2026, tại Hội trường Trường TH &amp; THCS Vĩnh Thực, Ban Giám hiệu nhà trường đã tổ chức buổi gặp mặt thân mật nhằm động viên tinh thần và thống nhất chương trình bồi dưỡng cho đội tuyển học sinh giỏi (HSG) cấp THCS tham dự Kỳ thi chọn học sinh giỏi cấp Thành phố năm học 2026–2027. Buổi gặp mặt có sự tham dự đông đủ của Ban Giám hiệu, đội ngũ giáo viên trực tiếp ôn luyện, quý phụ huynh cùng các em học sinh ưu tú của đội tuyển.
            </div>
          </div>

          {/* Article Body */}
          <div className="p-6 sm:p-8 lg:p-10 space-y-9 text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
            {/* Section 1 */}
            <div className="space-y-4">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                <span className="w-2 h-6 bg-sky-600 rounded-full inline-block shrink-0"></span>
                1. Gắn kết Nhà trường – Thầy cô – Gia đình tiếp sức cho đội tuyển
              </h2>
              <p>
                Căn cứ <strong>Quyết định số 3792/QĐ-UBND</strong> ngày 13/8/2026 của UBND Thành phố Quảng Ninh về việc ban hành kế hoạch thời gian năm học 2026–2027 và kế hoạch nâng cao chất lượng giáo dục mũi nhọn của nhà trường, đúng <strong>13 giờ 45 phút ngày 08/12/2026</strong> (Thứ Ba), Trường TH &amp; THCS Vĩnh Thực đã long trọng tổ chức chương trình <strong>Gặp mặt đội tuyển HSG cấp Thành phố năm học 2026–2027</strong>.
              </p>
              <p>
                Tham dự buổi gặp mặt có thầy <strong>Khổng Duy Phong</strong> – Hiệu trưởng nhà trường, thầy <strong>Đinh Công Thép</strong> – Phó Hiệu trưởng, các thầy cô giáo trực tiếp đảm nhận công tác ôn luyện đội tuyển, đông đảo quý phụ huynh học sinh và các em học sinh ưu tú đại diện cho Trường TH &amp; THCS Vĩnh Thực tham dự kỳ thi cấp Thành phố.
              </p>

              {/* Photo 2: Full hall overview */}
              <div className="pt-1">
                <ArticleFigure index={1} onSelect={setSelectedIndex} />
              </div>
            </div>

            {/* Section 2 */}
            <div className="space-y-5 pt-2">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                <span className="w-2 h-6 bg-amber-500 rounded-full inline-block shrink-0"></span>
                2. Thống nhất lộ trình bồi dưỡng khoa học, tạo tâm thế tự tin trước kỳ thi
              </h2>
              <p>
                Phát biểu tại buổi gặp mặt, thầy <strong>Khổng Duy Phong – Hiệu trưởng nhà trường</strong> đã ghi nhận, biểu dương tinh thần trách nhiệm, tâm huyết của đội ngũ giáo viên bồi dưỡng cũng như sự nỗ lực bền bỉ của các em học sinh xã đảo. Thầy nhấn mạnh rằng Kỳ thi chọn học sinh giỏi cấp Thành phố không chỉ là cơ hội để các em khẳng định năng lực, bản lĩnh trí tuệ của bản thân mà còn góp phần tô thắm truyền thống hiếu học của Trường TH &amp; THCS Vĩnh Thực.
              </p>

              {/* Photo 3: Principal Khổng Duy Phong */}
              <ArticleFigure index={2} onSelect={setSelectedIndex} />

              <p>
                Tiếp nối chương trình, thầy <strong>Đinh Công Thép – Phó Hiệu trưởng</strong> cùng đại diện <strong>giáo viên trực tiếp ôn luyện đội tuyển</strong> đã trao đổi cởi mở, thống nhất với quý phụ huynh và các em học sinh ba trọng tâm cốt lõi cho giai đoạn ôn luyện và dự thi:
              </p>

              {/* 3 Key Agreements Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
                {KEY_AGREEMENTS.map((item) => {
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

              {/* Photo 4 & Photo 5 side-by-side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <ArticleFigure
                  index={3}
                  onSelect={setSelectedIndex}
                  sizes="(max-width: 640px) 100vw, 420px"
                  compactCaption
                />
                <ArticleFigure
                  index={4}
                  onSelect={setSelectedIndex}
                  sizes="(max-width: 640px) 100vw, 420px"
                  compactCaption
                />
              </div>
            </div>

            {/* Section 3 */}
            <div className="space-y-5 pt-2">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                <span className="w-2 h-6 bg-emerald-600 rounded-full inline-block shrink-0"></span>
                3. Khí thế quyết tâm của những &ldquo;chiến binh trí tuệ&rdquo; nơi xã đảo
              </h2>
              <p>
                Trong không khí thân mật và tràn đầy niềm tin, đại diện các em học sinh trong đội tuyển đã mạnh dạn phát biểu cảm nghĩ, bày tỏ lòng biết ơn sâu sắc trước sự quan tâm của Ban Giám hiệu, sự dìu dắt tận tâm của các thầy cô giáo ôn luyện và sự chăm lo, động viên của cha mẹ. Các em khẳng định quyết tâm tập trung ôn tập nghiêm túc, giữ vững sự bình tĩnh, tự tin để đạt kết quả cao nhất.
              </p>

              {/* Photo 6 & Photo 7 side-by-side: Students speaking */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

              {/* Photo 8: Formal closing group portrait */}
              <div className="pt-2">
                <ArticleFigure
                  index={7}
                  onSelect={setSelectedIndex}
                  objectPosition="object-[center_65%]"
                />
              </div>

              {/* Inspirational Closing Banner */}
              <div className="rounded-2xl bg-gradient-to-br from-sky-50 via-white to-amber-50/70 border border-sky-200/80 p-5 sm:p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-base sm:text-lg">
                  <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
                  <span>
                    Chúc đội tuyển HSG Trường TH &amp; THCS Vĩnh Thực tự tin tỏa sáng!
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Với sự quan tâm sát sao của Ban Giám hiệu, tâm huyết của đội ngũ giáo viên trực tiếp ôn luyện, sự đồng hành bền chặt của quý phụ huynh cùng ý chí vươn lên không ngừng của các em học sinh, tin tưởng rằng <strong>đội tuyển học sinh giỏi Trường TH &amp; THCS Vĩnh Thực</strong> sẽ bình tĩnh, tự tin vượt vũ môn và gặt hái thật nhiều thành tích rực rỡ tại <strong>Kỳ thi chọn học sinh giỏi cấp Thành phố năm học 2026–2027</strong>!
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
                  Gặp mặt đội tuyển HSG cấp Thành phố chiều ngày 08/12/2026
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
              href="/tin-tuc/tong-ket-hoat-dong-chao-mung-ngay-nha-giao-viet-nam-20-11-2026"
              className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-sky-300 hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-rose-700 uppercase tracking-wider inline-flex items-center gap-1">
                  <Award className="w-3 h-3" /> TỔNG KẾT THI ĐUA 20/11
                </span>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors line-clamp-2 mt-1">
                  Tổng kết chuỗi hoạt động thi đua chào mừng kỷ niệm 44 năm Ngày Nhà giáo Việt Nam 20/11 (1982 – 2026)
                </h4>
              </div>
              <span className="text-xs text-slate-400 mt-3 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> 30/11/2026
              </span>
            </Link>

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
