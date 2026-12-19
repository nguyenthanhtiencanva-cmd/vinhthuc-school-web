"use client";

import { useState } from "react";
import { Download, ExternalLink, Eye, FileText, X } from "lucide-react";
import { Modal } from "@/components/news/ArticleMedia";

const pdf =
  "/documents/cong-van-806-ky-niem-80-nam-ngay-toan-quoc-khang-chien.pdf";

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
