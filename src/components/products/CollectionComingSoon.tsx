import { Sparkles } from 'lucide-react';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { generalEnquiryUrl } from '@/utils/whatsapp';

export default function CollectionComingSoon() {
  return (
    <div className="flex flex-col items-center border border-espresso/10 bg-white/60 px-6 py-16 text-center sm:py-20">
      <Sparkles className="h-8 w-8 text-gold" strokeWidth={1.25} />
      <p className="eyebrow mt-6">New Collection</p>
      <h3 className="mt-3 font-serif text-3xl text-espresso sm:text-4xl">
        Coming Soon
      </h3>
      <p className="mt-4 max-w-md text-sm leading-relaxed font-light text-warmgrey">
        Our new pieces are being curated with love. Message us on WhatsApp to be
        the first to know when they arrive.
      </p>
      <a
        href={generalEnquiryUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-espresso mt-8"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Enquire on WhatsApp
      </a>
    </div>
  );
}
