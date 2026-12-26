"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiChevronLeft, FiChevronRight, FiX, FiMaximize2 } from "react-icons/fi";

export default function Carousel({ images, name }) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  // placeholder slides until real screenshots are added
  const slides = images.length > 0 ? images : [null, null, null];

  const prev = () => setIndex((index - 1 + slides.length) % slides.length);
  const next = () => setIndex((index + 1) % slides.length);

  // swipe support for phones
  const touchStartX = useRef(null);
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > 40) prev();
    if (diff < -40) next();
    touchStartX.current = null;
  };

  // keyboard controls while zoomed in
  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e) => {
      if (e.key === "Escape") setZoomed(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <div
        className="group relative aspect-video overflow-hidden rounded-xl bg-pink-50"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex h-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((src, i) =>
            src ? (
              <img
                key={i}
                src={src}
                alt={`${name} screenshot ${i + 1}`}
                className="w-full h-full shrink-0 object-cover"
              />
            ) : (
              <div key={i} className="w-full h-full shrink-0 flex items-center justify-center text-sm text-pink-300">
                screenshot {i + 1} goes here
              </div>
            )
          )}
        </div>

        {slides[index] && (
          <button
            onClick={() => setZoomed(true)}
            className="absolute top-3 right-3 rounded-full bg-white/80 p-1.5 hover:bg-white transition-colors"
            aria-label="Zoom in"
          >
            <FiMaximize2 size={16} />
          </button>
        )}

        {slides.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-1.5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity"
              aria-label="Previous screenshot"
            >
              <FiChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-1.5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity"
              aria-label="Next screenshot"
            >
              <FiChevronRight size={18} />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-gray-700/70" : "w-1.5 bg-gray-700/25"}`}
                  aria-label={`Go to screenshot ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {zoomed && slides[index] && createPortal(
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/80"
          onClick={() => setZoomed(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <img
              src={slides[index]}
              alt={`${name} screenshot ${index + 1}`}
              className="max-h-[75vh] max-w-[75vw] rounded-lg object-contain"
            />

            <button
              onClick={() => setZoomed(false)}
              className="absolute -top-12 right-0 rounded-full bg-white/90 p-2"
              aria-label="Close"
            >
              <FiX size={20} />
            </button>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}