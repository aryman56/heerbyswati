import { Heart } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="bg-espresso text-cream">
      <p className="container-boutique py-2.5 text-center text-[10px] font-light uppercase leading-relaxed tracking-[0.12em] sm:text-xs sm:tracking-[0.14em]">
        Welcome to HEER STUDIO BY SWATI — Fashion Made With Love
        <Heart className="ml-1.5 inline h-3 w-3 -translate-y-px fill-gold text-gold" aria-hidden />
      </p>
    </div>
  );
}
