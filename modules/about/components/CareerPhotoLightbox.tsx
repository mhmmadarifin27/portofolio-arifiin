"use client";

import Image from "next/image";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { HiOutlineXMark as CloseIcon } from "react-icons/hi2";

import { CareerDocItem } from "@/common/types/careers";

interface CareerPhotoLightboxProps {
  activeDoc: CareerDocItem | null;
  isId: boolean;
  onClose: () => void;
}

const CareerPhotoLightbox = ({
  activeDoc,
  isId,
  onClose,
}: CareerPhotoLightboxProps) => {
  useEffect(() => {
    if (!activeDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDoc, onClose]);

  if (!activeDoc || typeof document === "undefined") return null;

  const caption =
    isId && activeDoc.caption_id ? activeDoc.caption_id : activeDoc.caption;

  return createPortal(
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-w-3xl flex-col items-center gap-3"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={isId ? "Tutup foto" : "Close photo"}
          className="absolute -right-2 -top-11 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-primary hover:text-neutral-950"
        >
          <CloseIcon size={20} />
        </button>
        <Image
          src={activeDoc.src}
          alt={caption}
          width={900}
          height={700}
          unoptimized
          className="max-h-[78vh] w-auto rounded-xl border border-white/15 object-contain shadow-2xl"
        />
        <p className="text-center text-xs text-neutral-200 sm:text-sm">
          {caption}
        </p>
      </div>
    </div>,
    document.body,
  );
};

export default CareerPhotoLightbox;
