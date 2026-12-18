import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect } from "react";
import { imgSrc } from "@/lib/img";

export function Lightbox({
  images,
  index,
  onClose,
  onIndex,
  alt,
}: {
  images: string[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
  alt: string;
}) {
  useEffect(() => {
    if (index == null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % images.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + images.length) % images.length);
    };
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [index, images.length, onClose, onIndex]);
  if (index == null) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-[220] flex items-center justify-center bg-navy/95 p-4 backdrop-blur animate-in fade-in duration-300"
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>
      {images.length > 1 && (
        <>
          <button
            onClick={() => onIndex((index - 1 + images.length) % images.length)}
            aria-label="Previous"
            className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={() => onIndex((index + 1) % images.length)}
            aria-label="Next"
            className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}
      <img
        key={index}
        src={imgSrc(images[index], 1600)}
        alt={alt}
        className="max-h-[85vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl animate-in zoom-in-95 duration-300"
      />
      <p className="absolute bottom-6 text-sm text-white/60">
        {index + 1} / {images.length}
      </p>
    </div>
  );
}
