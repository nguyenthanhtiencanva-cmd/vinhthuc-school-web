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
  Images,
  Link2,
  Maximize2,
  Printer,
  Share2,
  X,
} from "lucide-react";

interface ArticlePhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

const PhotoContext = createContext<{
  photos: ArticlePhoto[];
  show: (index: number) => void;
} | null>(null);

function useGallery() {
  const gallery = useContext(PhotoContext);
  if (!gallery) throw new Error("Photo requires a Gallery");
  return gallery;
}

export function Modal({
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
  const { photos } = useGallery();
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

export function Gallery({
  photos,
  children,
}: {
  photos: ArticlePhoto[];
  children: ReactNode;
}) {
  const [index, select] = useState<number | null>(null);
  return (
    <PhotoContext.Provider value={{ photos, show: select }}>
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
  fullCover = false,
}: {
  number: number;
  compact?: boolean;
  fullCover?: boolean;
}) {
  const { photos, show } = useGallery();
  const photo = photos[number - 1];
  const cover = number === 1;
  return (
    <figure className="space-y-2.5 break-inside-avoid">
      <button
        type="button"
        aria-label={`Xem ảnh lớn ${number}. ${photo.alt}`}
        className={`relative group block w-full overflow-hidden bg-slate-100 cursor-zoom-in ${cover ? (fullCover ? "" : "aspect-[16/10]") : "rounded-2xl border border-slate-200 shadow-xs"}`}
        onClick={() => show(number - 1)}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          preload={cover}
          sizes={
            compact
              ? "(max-width: 639px) 100vw, 376px"
              : "(max-width: 896px) 100vw, 832px"
          }
          className={`w-full transition-transform duration-300 motion-safe:group-hover:scale-102 ${cover && !fullCover ? "h-full object-cover object-[center_68%]" : "h-auto"}`}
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
