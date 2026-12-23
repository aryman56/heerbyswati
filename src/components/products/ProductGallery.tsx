import { useEffect, useState } from 'react';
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

  useEffect(() => {
    if (!activeImageSrc) return;
    const index = images.indexOf(activeImageSrc);
    if (index !== -1) {
      setActiveIndex(index);
    }
  }, [activeImageSrc, images]);
  const activeItem = media[activeIndex];
  const poster = images[0];

  const goPrev = () =>
    setActiveIndex((i) => (i - 1 + media.length) % media.length);
  const goNext = () => setActiveIndex((i) => (i + 1) % media.length);

  return (
    <div className="flex flex-col gap-4">
      {/* Main media */}
      <div className="group relative aspect-[3/4] overflow-hidden bg-beige shadow-soft">
        {media.map((item, i) =>
          item.type === 'image' ? (
            <img
              key={`img-${item.src}`}
              src={item.src}
              alt={`${productName} — view ${i + 1}`}
              loading={i === 0 ? 'eager' : 'lazy'}
              className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
                i === activeIndex ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            />
          ) : i === activeIndex ? (
            <video
              key={`vid-${item.src}`}
              src={item.src}
              poster={poster}
              controls
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full bg-espresso object-cover"
            />
          ) : null,
        )}

        {media.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous media"
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-espresso opacity-0 shadow transition-all duration-300 hover:bg-cream group-hover:opacity-100"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next media"
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-espresso opacity-0 shadow transition-all duration-300 hover:bg-cream group-hover:opacity-100"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            {activeItem?.type !== 'video' && (
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                {media.map((_, i) => (
                  <span
                    key={i}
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
        <div className="flex flex-wrap gap-3">
          {media.map((item, i) => (
            <motion.button
              key={`${item.type}-${item.src}`}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={
                item.type === 'video'
                  ? `Play video ${i - images.length + 1}`
                  : `Show image ${i + 1}`
              }
              whileTap={{ scale: 0.95 }}
              className={`relative aspect-[3/4] w-20 overflow-hidden border-2 bg-espresso transition-colors duration-300 ${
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
