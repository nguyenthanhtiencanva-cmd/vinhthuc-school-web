import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  MessageCircle,
  GraduationCap,
  MapPin,
  Star,
} from "lucide-react";
import { RECENT_NEWS } from "@/data/mock-data";
import { noiChuyen } from "@/data/noi-chuyen-22-12";
import { Gallery, Pair, Photo, ShareBar } from "@/components/news/ArticleMedia";
import { photos } from "./photos";

const site = "https://ththcsvinhthuc.edu.vn";
const url = `${site}/tin-tuc/${noiChuyen.slug}`;
const published = "2026-12-19";
const title = noiChuyen.title;
const description = noiChuyen.summary;
const cover = {
  url: `${site}/images/noi-chuyen-truyen-thong-22-12-2026/01-toan-canh-og-1200x630.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: photos[0].alt,
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "article",
    siteName: "Trường TH & THCS Vĩnh Thực",
    locale: "vi_VN",
    title,
    description,
    url,
    publishedTime: published,
    images: [{ ...cover, secureUrl: cover.url }],
  },
  twitter: { card: "summary_large_image", title, description, images: [cover] },
};

const article = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: title,
  description,
  image: [cover.url, site + noiChuyen.image],
  datePublished: published,
  dateModified: published,
  mainEntityOfPage: { "@type": "WebPage", "@id": url },
  author: {
    "@type": "Organization",
    name: "Ban Biên tập Trường TH & THCS Vĩnh Thực",
  },
  publisher: {
    "@type": "EducationalOrganization",
    name: "Trường Tiểu học và Trung học cơ sở Vĩnh Thực",
    logo: { "@type": "ImageObject", url: `${site}/brand/logo.jpeg` },
  },
};

const related = RECENT_NEWS.filter((item) =>
  [
    "news-ve-sinh-moi-truong-bien-phong-2026",
    "news-ve-dia-chi-do-2026",
  ].includes(item.id),
);
const heading =
  "flex items-center gap-2.5 border-b border-slate-100 pb-2 text-lg font-bold text-balance text-slate-900 sm:text-xl md:text-2xl";

export default function NoiChuyenTruyenThongPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-8 sm:py-12 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(article).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/#tin-tuc"
            className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700 hover:text-sky-900 sm:text-sm"
          >
            <ArrowLeft className="size-4" /> Quay lại Tin tức &amp; Hoạt động
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-red-800">
            <Star className="size-3.5 fill-amber-400 text-amber-500" />{" "}
            22/12/1944 – 22/12/2026
          </span>
        </div>

        <Gallery photos={photos}>
          <article className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <Photo number={1} fullCover />
            <header className="border-b border-slate-100 p-6 sm:p-8 lg:p-10">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold tracking-wide text-red-800">
                  <BookOpen className="size-3.5" /> {noiChuyen.category}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800">
                  <GraduationCap className="size-4 shrink-0" /> Khối 8 · Lớp 8A1
                  và 8A2
                </span>
              </div>
              <h1 className="text-xl font-extrabold leading-snug tracking-tight text-pretty text-slate-900 sm:text-2xl md:text-3xl lg:text-4xl">
                {title}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600 sm:text-sm">
                <time
                  dateTime="2026-12-18"
                  className="flex items-center gap-1.5"
                >
                  <Calendar className="size-4 text-sky-700" /> Sáng thứ Sáu,
                  ngày {noiChuyen.date}
                </time>
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-4 text-red-700" /> Hội trường Trường
                  TH &amp; THCS Vĩnh Thực
                </span>
                <span className="flex items-center gap-1.5 font-medium text-slate-700">
                  <CheckCircle2 className="size-4 text-emerald-600" /> Ban Biên
                  tập Vĩnh Thực
                </span>
              </div>
            </header>

            <div className="space-y-6 px-6 pt-6 sm:px-8 sm:pt-8 lg:px-10">
              <p className="rounded-2xl border border-red-100 border-l-4 border-l-red-800 bg-red-50/60 p-4 text-sm leading-relaxed font-medium text-slate-700 italic sm:p-6 sm:text-base">
                Khi câu hỏi thứ sáu hiện lên màn hình, nhiều cánh tay cùng giơ
                cao từ hàng ghế đầu đến cuối hội trường. Đó là một trong
                những khoảnh khắc sôi nổi của buổi nói chuyện truyền thống 22/12
                diễn ra sáng 18/12/2026 tại Trường Tiểu học và Trung học cơ sở
                Vĩnh Thực, với sự tham dự của Ban Giám hiệu, giáo viên và học
                sinh hai lớp 8A1, 8A2.
              </p>
            </div>
            <div className="space-y-9 p-6 text-sm leading-relaxed text-slate-700 sm:p-8 sm:text-base lg:p-10">
              <section className="space-y-5">
                <h2 className={heading}>
                  <span className="h-6 w-2 shrink-0 rounded-full bg-red-800" />
                  1. Hai ngày kỷ niệm trong tháng 12
                </h2>
                <p>
                  Hướng tới kỷ niệm{" "}
                  <strong>
                    82 năm Ngày thành lập Quân đội nhân dân Việt Nam
                  </strong>{" "}
                  (22/12/1944 – 22/12/2026) và{" "}
                  <strong>80 năm Ngày Toàn quốc kháng chiến</strong> (19/12/1946
                  – 19/12/2026), Trường TH &amp; THCS Vĩnh Thực phối hợp với
                  Đoàn Thanh niên và Ban Chỉ huy Quân sự xã Vĩnh Thực tổ chức
                  hội nghị tuyên truyền, giáo dục truyền thống cách mạng cho thế
                  hệ trẻ.
                </p>
                <Photo number={2} />
                <p>
                  Tại hội trường, thầy cô và các em cùng ôn lại truyền thống của
                  Quân đội nhân dân Việt Nam. Từ ngày thành lập Quân đội đến
                  những ngày đầu toàn quốc kháng chiến, câu chuyện xuyên suốt
                  buổi gặp gỡ là quyết tâm bảo vệ nền độc lập và khát vọng được
                  sống trong hòa bình của dân tộc ta.
                </p>
                <Photo number={3} />
              </section>
              <section className="space-y-5">
                <h2 className={heading}>
                  <span className="h-6 w-2 shrink-0 rounded-full bg-sky-700" />
                  2. Từ những bức ảnh tư liệu đến câu hỏi thứ sáu
                </h2>
                <p>
                  Trong phần trình bày{" "}
                  <strong>“Khát vọng hòa bình của dân tộc”</strong>, những hình
                  ảnh tư liệu đưa các em trở lại năm 1946. Ngày 06/3, Việt Nam
                  và Pháp ký Hiệp định Sơ bộ. Hơn sáu tháng sau, ngày 14/9,
                  Chủ tịch Hồ Chí Minh ký Tạm ước Việt – Pháp.
                </p>
                <Photo number={4} />
                <p>
                  Đến phần giao lưu, câu hỏi số 6 gợi lại chính những tư liệu
                  ấy. Trước ngày Toàn quốc kháng chiến, Chính phủ ta đã lựa chọn
                  con đường nào để giải quyết xung đột?
                </p>
                <Photo number={5} />
                <p>
                  Từ hai mốc thời gian trên, các em có thể tìm thấy câu trả lời.
                  Việt Nam đã chủ động đàm phán, tìm cách giải quyết bất đồng
                  bằng biện pháp hòa bình. Đặt hai sự kiện ấy bên cạnh ngày
                  19/12/1946, các em hiểu thêm về những nỗ lực gìn giữ hòa bình
                  trước khi cả nước bước vào cuộc kháng chiến.
                </p>
                <Pair first={6} />
              </section>
              <section className="space-y-5">
                <h2 className={heading}>
                  <span className="h-6 w-2 shrink-0 rounded-full bg-amber-500" />
                  3. Học sinh 8A1 và 8A2 cùng trao đổi
                </h2>
                <p>
                  Người phụ trách phần giao lưu đi giữa hai dãy bàn, đưa micro
                  đến từng bạn xung phong. Khi một bạn đứng lên phát biểu, các
                  bạn ngồi phía trước cũng quay lại lắng nghe.
                </p>
                <Pair first={8} />
                <p>
                  Cầm micro ngay tại chỗ ngồi, các em có dịp thử diễn đạt bằng
                  lời của mình những điều vừa nghe, vừa xem trên màn hình. Từ
                  hàng ghế sát cửa sổ đến những dãy bàn cuối hội trường, các bạn
                  tiếp tục giơ tay đón câu hỏi tiếp theo.
                </p>
                <Pair first={10} />
                <p>
                  Với học sinh Vĩnh Thực, hình ảnh người chiến sĩ cũng rất đỗi
                  gần gũi. Chỉ một tuần trước, ngày 11/12, các cán bộ, chiến sĩ
                  Đồn Biên phòng Cửa khẩu cảng Vạn Gia đã cùng thầy trò nhà
                  trường quét sân, chăm sóc từng bồn hoa. Ngay trên sân trường
                  mình, các em được thấy tình cảm gắn bó giữa bộ đội và người
                  dân nơi xã đảo.
                </p>
                <Photo number={12} />
                <aside className="space-y-2.5 rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-red-50 p-5 sm:p-6">
                  <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 sm:text-lg">
                    <MessageCircle className="size-5 shrink-0 text-red-700" />{" "}
                    Lời tri ân nhân ngày 22/12
                  </h3>
                  <p>
                    Thầy và trò Trường TH &amp; THCS Vĩnh Thực trân trọng cảm ơn
                    Đoàn Thanh niên và Ban Chỉ huy Quân sự xã Vĩnh Thực đã đồng
                    hành cùng nhà trường. Kính chúc các cán bộ, chiến sĩ luôn
                    mạnh khỏe, hoàn thành tốt nhiệm vụ, giữ vững bình yên cho
                    quê hương biển đảo.
                  </p>
                </aside>
              </section>
              <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
                <p className="text-xs font-bold text-slate-800 sm:text-sm">
                  BAN BIÊN TẬP TRƯỜNG TH &amp; THCS VĨNH THỰC
                </p>
                <ShareBar />
              </footer>
            </div>
          </article>
        </Gallery>

        <aside className="mt-10 sm:mt-12 print:hidden">
          <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-slate-900 sm:text-lg">
            <span className="h-5 w-1.5 rounded-full bg-red-800" /> TIN TỨC &amp;
            HOẠT ĐỘNG KHÁC
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/tin-tuc/${item.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-sky-300 hover:shadow-md"
              >
                <span className="text-[11px] font-bold tracking-wider text-sky-700">
                  {item.category}
                </span>
                <h3 className="mt-1 line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-sky-700">
                  {item.title}
                </h3>
                <span className="mt-3 flex items-center gap-1 text-xs text-slate-500">
                  <Calendar className="size-3" /> {item.date}
                </span>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
