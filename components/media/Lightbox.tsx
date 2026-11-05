"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";

type LightboxProps = {
  images: string[];
  activeIndex: number | null;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  label?: string;
};

export default function Lightbox({
  images,
  activeIndex,
  onClose,
  onPrevious,
  onNext,
  label = "Aircraft photo gallery",
}: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const instructionsId = useId();
  const isOpen = activeIndex !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    // A native modal makes the rest of the document inert, including site navigation.
    dialog.showModal();
    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  if (activeIndex === null) return null;

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-black/95 p-0 text-white backdrop-blur-sm backdrop:bg-transparent open:flex"
      aria-modal="true"
      aria-label={label}
      aria-describedby={instructionsId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          if (event.key === "ArrowLeft") onPrevious();
          else onNext();
        }

        if (event.key === "Tab") {
          event.preventDefault();
          const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>("button");
          const current = Array.from(buttons).findIndex((button) => button === document.activeElement);
          const next = event.shiftKey
            ? (current - 1 + buttons.length) % buttons.length
            : (current + 1) % buttons.length;
          buttons[next].focus();
        }
      }}
      onClick={onClose}
    >
      <div className="relative flex h-full w-full flex-col">
        <div
          className="relative z-50 flex min-h-20 items-center justify-between border-b border-white/10 bg-black/80 px-4 backdrop-blur-md md:px-8"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-xs font-bold uppercase tracking-[0.25em] text-white transition hover:bg-white hover:text-black md:min-h-0"
            aria-label="Close gallery"
          >
            <span aria-hidden="true">←</span>
            Back
          </button>

          <p aria-live="polite" aria-atomic="true" className="text-xs font-bold uppercase tracking-[0.3em] text-white/60">
            {activeIndex + 1} / {images.length}
          </p>

          <button
            type="button"
            onClick={onClose}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-3xl leading-none text-white transition hover:bg-white hover:text-black"
            aria-label="Close gallery"
          >
            ×
          </button>
        </div>

        <div
          className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 md:px-20 md:py-8"
          onClick={onClose}
        >
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onPrevious();
            }}
            className="absolute left-3 top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-3xl text-white transition hover:bg-white hover:text-black md:left-8 md:h-14 md:w-14"
            aria-label="Previous image"
          >
            ‹
          </button>

          <div
            className="relative h-full w-full max-w-7xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={images[activeIndex]}
              alt={`${label}, image ${activeIndex + 1} of ${
                images.length
              }`}
              fill
              priority
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onNext();
            }}
            className="absolute right-3 top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-3xl text-white transition hover:bg-white hover:text-black md:right-8 md:h-14 md:w-14"
            aria-label="Next image"
          >
            ›
          </button>
        </div>

        <div
          className="relative z-50 flex min-h-14 items-center justify-center border-t border-white/10 bg-black/80 px-4"
          onClick={(event) => event.stopPropagation()}
        >
          <p id={instructionsId} className="text-[10px] uppercase tracking-[0.3em] text-white/40">
            Use arrow keys to navigate · Press Escape to close
          </p>
        </div>
      </div>
    </dialog>
  );
}
