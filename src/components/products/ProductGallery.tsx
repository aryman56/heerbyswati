import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

interface ProductGalleryProps {
  images: string[];
  videos?: string[];
  activeImageSrc?: string;
  productName: string;
}

type MediaItem =
  | { type: 'image'; src: string }
  | { type: 'video'; src: string };

export default function ProductGallery({
  images,
  videos = [],
  activeImageSrc,
  productName,
}: ProductGalleryProps) {
  const media: MediaItem[] = [
    ...images.map((src): MediaItem => ({ type: 'image', src })),
    ...videos.map((src): MediaItem => ({ type: 'video', src })),
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollToIndex = useCallback((index: number) => {
    const el = sliderRef.current;
    setActiveIndex(index);
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (!activeImageSrc) return;
    const index = images.indexOf(activeImageSrc);
    if (index !== -1) {
      scrollToIndex(index);
    }
  }, [activeImageSrc, images, scrollToIndex]);

  const handleScroll = () => {
    const el = sliderRef.current;
    if (!el || el.clientWidth === 0) return;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    if (index !== activeIndex && index >= 0 && index < media.length) {
      setActiveIndex(index);
    }
  };

  const activeItem = media[activeIndex];
  const poster = images[0];

  const goPrev = () =>
    scrollToIndex((activeIndex - 1 + media.length) % media.length);
  const goNext = () => scrollToIndex((activeIndex + 1) % media.length);

  return (
    <div className="flex w-full min-w-0 flex-col gap-4">
      {/* Main swipeable slider */}
      <div className="group relative aspect-[3/4] w-full overflow-hidden bg-beige shadow-soft">
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex h-full w-full snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {media.map((item, i) => (
            <div
              key={`${item.type}-${item.src}`}
              className="relative h-full w-full shrink-0 snap-center"
            >
              {item.type === 'image' ? (
                <img
                  src={item.src}
                  alt={`${productName} — view ${i + 1}`}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  draggable={false}
                  className="h-full w-full select-none object-cover object-top"
                />
              ) : (
                <video
                  src={item.src}
                  poster={poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full bg-espresso object-cover"
                />
              )}
            </div>
          ))}
        </div>

        {media.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous media"
              className="absolute left-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-espresso opacity-0 shadow transition-all duration-300 hover:bg-cream group-hover:opacity-100 sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next media"
              className="absolute right-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-espresso opacity-0 shadow transition-all duration-300 hover:bg-cream group-hover:opacity-100 sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            {activeItem?.type !== 'video' && (
              <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
                {media.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => scrollToIndex(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === activeIndex ? 'w-5 bg-gold' : 'w-1.5 bg-cream/80'
                    }`}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Thumbnails */}
      {media.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {media.map((item, i) => (
            <motion.button
              key={`${item.type}-${item.src}`}
              type="button"
              onClick={() => scrollToIndex(i)}
              aria-label={
                item.type === 'video'
                  ? `Play video ${i - images.length + 1}`
                  : `Show image ${i + 1}`
              }
              whileTap={{ scale: 0.95 }}
              className={`relative aspect-[3/4] w-20 shrink-0 overflow-hidden border-2 bg-espresso transition-colors duration-300 ${
                i === activeIndex
                  ? 'border-gold'
                  : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              {item.type === 'image' ? (
                <img
                  src={item.src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <>
                  {poster && (
                    <img
                      src={poster}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover object-top opacity-60"
                    />
                  )}
                  <span className="absolute inset-0 flex items-center justify-center bg-espresso/30 text-cream">
                    <Play className="h-5 w-5 fill-cream" />
                  </span>
                </>
              )}
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}
