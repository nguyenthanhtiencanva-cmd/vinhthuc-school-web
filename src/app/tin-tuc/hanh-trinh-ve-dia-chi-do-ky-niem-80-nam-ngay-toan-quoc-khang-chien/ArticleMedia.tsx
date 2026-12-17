"use client";

import Image from "next/image";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Images,
  Link2,
  Maximize2,
  Printer,
  Share2,
  X,
} from "lucide-react";
import { photos } from "./photos";

const pdf =
  "/documents/cong-van-806-ky-niem-80-nam-ngay-toan-quoc-khang-chien.pdf";
const PhotoContext = createContext<(index: number) => void>(() => {});

function Modal({
  title,
  onDismiss,
  children,
}: {
  title: string;
  onDismiss: () => void;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current!;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      className="m-auto w-full max-w-5xl max-h-[96dvh] bg-transparent text-white backdrop:bg-slate-950/90 backdrop:backdrop-blur-sm"
      onCancel={onDismiss}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
    >
      {children}
    </dialog>
  );
}

const control =
  "rounded-full border border-white/20 bg-black/60 hover:bg-black/80 text-white p-2.5 cursor-pointer";

function Lightbox({
  index,
  select,
  close,
}: {
  index: number;
  select: (index: number) => void;
  close: () => void;
}) {
  const photo = photos[index];
  const previous = () => select((index + photos.length - 1) % photos.length);
  const next = () => select((index + 1) % photos.length);
  return (
    <Modal title="Xem ảnh phóng to" onDismiss={close}>
      <div
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") previous();
          if (event.key === "ArrowRight") next();
        }}
      >
        <div className="mb-2 flex items-center justify-between px-1">
          <span
            className="rounded-full bg-white/10 px-3 py-1 text-sm"
            aria-live="polite"
          >
            Ảnh {index + 1} / {photos.length}
          </span>
          <button
            type="button"
            className={control}
            aria-label="Đóng"
            onClick={close}
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="relative h-[min(72dvh,76vw)] w-full overflow-hidden rounded-2xl bg-black">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-contain"
            loading="eager"
          />
          <button
            type="button"
            className={`${control} absolute left-2 top-1/2 -translate-y-1/2`}
            aria-label="Ảnh trước"
            onClick={previous}
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            className={`${control} absolute right-2 top-1/2 -translate-y-1/2`}
            aria-label="Ảnh tiếp theo"
            onClick={next}
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
        <p className="mx-auto mt-3 max-w-2xl rounded-xl bg-slate-900/90 px-4 py-2 text-center text-sm leading-relaxed text-slate-100">
          {photo.caption}
        </p>
      </div>
    </Modal>
  );
}

export function Gallery({ children }: { children: ReactNode }) {
  const [index, select] = useState<number | null>(null);
  return (
    <PhotoContext.Provider value={select}>
      {children}
      {index !== null && (
        <Lightbox index={index} select={select} close={() => select(null)} />
      )}
    </PhotoContext.Provider>
  );
}

export function Photo({
  number,
  compact = false,
}: {
  number: number;
  compact?: boolean;
}) {
  const show = useContext(PhotoContext);
  const photo = photos[number - 1];
  const cover = number === 1;
  return (
    <figure className="space-y-2.5 break-inside-avoid">
      <button
        type="button"
        aria-label={`Xem ảnh lớn ${number}. ${photo.alt}`}
        className={`relative group block w-full overflow-hidden bg-slate-100 cursor-zoom-in ${cover ? "aspect-[16/10]" : "rounded-2xl border border-slate-200 shadow-xs"}`}
        onClick={() => show(number - 1)}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          width={1920}
          height={photo.height}
          preload={cover}
          sizes={
            compact
              ? "(max-width: 639px) 100vw, 376px"
              : "(max-width: 896px) 100vw, 832px"
          }
          className={`w-full transition-transform duration-300 motion-safe:group-hover:scale-102 ${cover ? "h-full object-cover object-[center_68%]" : "h-auto"}`}
        />
        {cover ? (
          <span className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-slate-950/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm sm:text-sm print:hidden">
            <Images className="size-4 text-amber-300" /> {photos.length} ảnh
          </span>
        ) : (
          <span className="absolute inset-0 flex items-center justify-center bg-black/15 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <span className="flex items-center gap-1.5 rounded-full bg-slate-900/80 px-3 py-1.5 text-xs text-white">
              <Maximize2 className="size-3.5" /> Xem ảnh lớn
            </span>
          </span>
        )}
      </button>
      {!cover && (
        <figcaption
          className={`px-2 text-center text-xs italic leading-relaxed text-slate-600 ${compact ? "" : "sm:text-sm"}`}
        >
          {photo.caption}
        </figcaption>
      )}
    </figure>
  );
}

export function Pair({ first }: { first: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Photo number={first} compact />
      <Photo number={first + 1} compact />
    </div>
  );
}

export function DocumentCard() {
  const [visible, setVisible] = useState(false);
  const title = "Công văn số 806-CV/TĐTN-CTĐTTN";
  return (
    <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 md:flex-row md:items-center">
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-red-800 p-3 text-white shadow-sm">
          <FileText className="size-5" />
        </div>
        <div>
          <p className="text-[11px] font-bold tracking-wider text-red-800 uppercase">
            {title}
          </p>
          <p className="mt-1 text-sm font-bold text-slate-900">
            Triển khai các nhiệm vụ trọng tâm kỷ niệm 80 năm Ngày Toàn quốc
            kháng chiến
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Thành đoàn Quảng Ninh · 07/12/2026 · PDF, 3 trang
          </p>
        </div>
      </div>
      <div className="flex w-full shrink-0 gap-2 sm:w-auto print:hidden">
        <button
          type="button"
          onClick={() => setVisible(true)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-sky-700 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-sky-800 cursor-pointer sm:flex-initial"
        >
          <Eye className="size-4" /> Xem PDF
        </button>
        <a
          href={pdf}
          download
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 sm:flex-initial"
        >
          <Download className="size-4 text-sky-700" /> Tải về
        </a>
      </div>
      {visible && (
        <Modal title={title} onDismiss={() => setVisible(false)}>
          <div className="overflow-hidden rounded-2xl bg-slate-900">
            <div className="flex items-center gap-3 px-4 py-3 text-xs sm:text-sm">
              <p className="mr-auto font-semibold">{title}</p>
              <a
                href={pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-sky-700 px-3 py-2 hover:bg-sky-600"
              >
                <ExternalLink className="size-4" /> Mở tab mới
              </a>
              <button
                type="button"
                aria-label="Đóng cửa sổ"
                className="cursor-pointer p-1"
                onClick={() => setVisible(false)}
              >
                <X className="size-5" />
              </button>
            </div>
            <iframe
              src={pdf}
              title={title}
              className="block h-[76dvh] w-full bg-white"
            />
          </div>
        </Modal>
      )}
    </div>
  );
}

export function ShareBar() {
  const [status, setStatus] = useState("");
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("Đã sao chép");
    } catch {
      setStatus("Không thể sao chép");
    }
    setTimeout(() => setStatus(""), 2500);
  }

  return (
    <div className="flex flex-wrap gap-2 text-xs font-semibold print:hidden">
      <button
        type="button"
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#1877F2] px-3 py-2 text-white hover:bg-blue-700"
        onClick={() =>
          window.open(
            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`,
            "_blank",
            "noopener,noreferrer",
          )
        }
      >
        <Share2 className="size-4" /> Chia sẻ
      </button>
      <button
        type="button"
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 hover:bg-slate-200"
        onClick={copyLink}
        aria-live="polite"
      >
        {status === "Đã sao chép" ? (
          <Check className="size-4" />
        ) : (
          <Link2 className="size-4" />
        )}
        {status || "Sao chép liên kết"}
      </button>
      <button
        type="button"
        aria-label="In bài viết"
        title="In bài viết"
        className="rounded-xl bg-slate-100 p-2 hover:bg-slate-200 cursor-pointer"
        onClick={() => window.print()}
      >
        <Printer className="size-4" />
      </button>
    </div>
  );
}
