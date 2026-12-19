import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  Flame,
  HeartHandshake,
  MapPin,
  Star,
} from "lucide-react";
import { RECENT_NEWS } from "@/data/mock-data";
import { hanhTrinh } from "@/data/ve-dia-chi-do";
import { Gallery, Pair, Photo, ShareBar } from "@/components/news/ArticleMedia";
import { DocumentCard } from "./DocumentCard";
import { photos } from "./photos";

const site = "https://ththcsvinhthuc.edu.vn";
const url = `${site}/tin-tuc/${hanhTrinh.slug}`;
const published = "2026-12-17";
const title = hanhTrinh.title;
const description = hanhTrinh.summary;
const cover = {
  url: `${site}/images/ve-dia-chi-do-2026/ve-dia-chi-do-og-1200x630.jpg`,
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
  image: [cover.url, site + hanhTrinh.image],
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
    "news-tuyen-truyen-phap-luat-2026",
  ].includes(item.id),
);
const heading =
  "flex items-center gap-2.5 border-b border-slate-100 pb-2 text-lg font-bold text-balance text-slate-900 sm:text-xl md:text-2xl";

export default function HanhTrinhVeDiaChiDoPage() {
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
            19/12/1946 – 19/12/2026
          </span>
        </div>

        <Gallery photos={photos}>
          <article className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <Photo number={1} />
            <header className="border-b border-slate-100 p-6 sm:p-8 lg:p-10">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold tracking-wide text-red-800">
                  <BookOpen className="size-3.5" /> {hanhTrinh.category}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800">
                  <HeartHandshake className="size-4 shrink-0" /> 80 năm Ngày
                  Toàn quốc kháng chiến
                </span>
              </div>
              <h1 className="text-xl font-extrabold leading-snug tracking-tight text-pretty text-slate-900 sm:text-2xl md:text-3xl lg:text-4xl">
                {title}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600 sm:text-sm">
                <time
                  dateTime={published}
                  className="flex items-center gap-1.5"
                >
                  <Calendar className="size-4 text-sky-700" /> Thứ Năm, ngày{" "}
                  {hanhTrinh.date}
                </time>
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-4 text-red-700" /> Xã Vĩnh Thực, Quảng
                  Ninh
                </span>
                <span className="flex items-center gap-1.5 font-medium text-slate-700">
                  <CheckCircle2 className="size-4 text-emerald-600" /> Ban Biên
                  tập Vĩnh Thực
                </span>
              </div>
            </header>

            <div className="space-y-6 px-6 pt-6 sm:px-8 sm:pt-8 lg:px-10">
              <p className="rounded-2xl border border-red-100 border-l-4 border-l-red-800 bg-red-50/60 p-4 text-sm leading-relaxed font-medium text-slate-700 italic sm:p-6 sm:text-base">
                Ngày 17/12/2026, học sinh Trường Tiểu học và Trung học cơ sở
                Vĩnh Thực cùng đoàn viên, cán bộ, chiến sĩ trên địa bàn xã tham
                gia hành trình “Về địa chỉ đỏ”. Hướng tới kỷ niệm 80 năm Ngày
                Toàn quốc kháng chiến (19/12/1946 – 19/12/2026), các em đã dâng
                hương tưởng nhớ các anh hùng liệt sĩ, chăm sóc khuôn viên nhà
                bia và đến thăm, tặng quà các gia đình trên đảo.
              </p>
              <DocumentCard />
            </div>

            <div className="space-y-9 p-6 text-sm leading-relaxed text-slate-700 sm:p-8 sm:text-base lg:p-10">
              <section className="space-y-5">
                <h2 className={heading}>
                  <span className="h-6 w-2 shrink-0 rounded-full bg-red-800" />
                  1. Dưới dòng chữ “Tổ quốc ghi công”
                </h2>
                <p>
                  Trên khoảng sân trước nhà bia, các em học sinh đeo khăn quàng
                  đỏ đứng thành hàng cùng các anh chị đoàn viên và cán bộ, chiến
                  sĩ. Từng người cầm nén hương, hướng về tấm bia khắc tên những
                  người đã hy sinh vì Tổ quốc.
                </p>
                <Photo number={2} />
                <p>
                  Từ sân, các em lần lượt bước lên những bậc tam cấp, kính cẩn
                  dâng hương. Dưới dòng chữ <strong>“Tổ quốc ghi công”</strong>{" "}
                  là những hàng tên nối tiếp nhau. Mỗi cái tên gợi nhắc về một
                  người con của quê hương và một gia đình đã chịu mất mát trong
                  chiến tranh.
                </p>
                <Pair first={3} />
                <p>
                  Tám mươi năm trước, ngày 19/12/1946, Chủ tịch Hồ Chí Minh ra{" "}
                  <strong>Lời kêu gọi Toàn quốc kháng chiến</strong>. Với học
                  sinh Vĩnh Thực, câu chuyện về những năm tháng giữ nước trở nên
                  gần gũi qua chính những dòng tên được lưu lại trên đảo quê
                  mình.
                </p>
                <Photo number={5} />
              </section>

              <section className="space-y-5">
                <h2 className={heading}>
                  <span className="h-6 w-2 shrink-0 rounded-full bg-sky-700" />
                  2. Cùng chăm sóc nhà bia và những bồn cây
                </h2>
                <p>
                  Hai bên lối lên nhà bia là những bồn cây thấp, vừa tầm tay các
                  em. Ngồi dọc theo thành bồn, các bạn chia nhau từng khoảng
                  nhỏ, cẩn thận nhổ những bụi cỏ mọc xen giữa các khóm hoa.
                </p>
                <Photo number={6} />
                <p>
                  Các cán bộ, chiến sĩ quét dọn từng bậc thềm, lau mặt
                  bia và cùng đoàn viên sắp xếp lễ vật. Bên bồn cây, bạn giữ túi,
                  bạn gom cỏ vừa nhổ để mang đi. Từ mặt bia đến từng gốc cây,
                  mỗi người góp một phần công sức giữ cho nơi tưởng niệm sạch
                  sẽ, trang nghiêm.
                </p>
                <Pair first={7} />
                <Pair first={9} />
                <p>
                  Chăm sóc các công trình ghi công liệt sĩ là một trong những
                  nội dung của hành trình <strong>“Về địa chỉ đỏ”</strong> được
                  Ban Thường vụ Thành đoàn Quảng Ninh triển khai trong Công văn
                  số 806-CV/TĐTN-CTĐTTN ngày 07/12/2026.
                </p>
              </section>

              <section className="space-y-5">
                <h2 className={heading}>
                  <span className="h-6 w-2 shrink-0 rounded-full bg-amber-500" />
                  3. Đến thăm các gia đình trên đảo
                </h2>
                <p>
                  Ở mỗi nhà, các em cùng các anh chị đoàn viên ngồi quanh
                  bàn trà, thăm hỏi và lắng nghe các ông, các bác trò chuyện.
                  Trong một căn nhà, những bức ảnh gia đình treo thành hàng
                  trên bức tường ngay sau lưng chủ nhà.
                </p>
                <Photo number={11} />
                <p>
                  Khi trao quà, các em đứng sát bên các ông, các bác, cùng nâng
                  chiếc túi đỏ để chụp một bức ảnh lưu niệm. Từ nén hương ở nhà
                  bia đến món quà trao tận tay, các em có dịp bày tỏ lòng biết
                  ơn bằng những việc mình có thể làm.
                </p>
                <Photo number={12} />
                <Pair first={13} />
                <p>
                  Với thầy trò Trường TH &amp; THCS Vĩnh Thực, bài học{" "}
                  <strong>“Uống nước nhớ nguồn”</strong> từ chuyến đi bắt đầu ở
                  những nơi rất đỗi quen thuộc trên đảo. Đó là giữ gìn nơi ghi
                  danh các anh hùng liệt sĩ và dành thời gian đến thăm, lắng
                  nghe thế hệ đi trước.
                </p>
                <Photo number={15} />

                <aside className="space-y-2.5 rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-red-50 p-5 sm:p-6">
                  <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 sm:text-lg">
                    <Flame className="size-5 shrink-0 text-red-700" /> Hướng tới
                    tối 19/12/2026
                  </h3>
                  <p>
                    Theo khung chương trình tri ân kèm công văn của Thành đoàn
                    Quảng Ninh, các đơn vị dự kiến phát toàn văn{" "}
                    <em>Lời kêu gọi Toàn quốc kháng chiến</em> của Chủ tịch Hồ
                    Chí Minh lúc <strong>20 giờ 03 phút</strong>. Sau phút mặc
                    niệm, hoạt động thắp nến tri ân tại các phần mộ liệt sĩ hoặc
                    công trình ghi công liệt sĩ dự kiến bắt đầu lúc{" "}
                    <strong>20 giờ 06 phút</strong>.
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
