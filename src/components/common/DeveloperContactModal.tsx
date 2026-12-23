import { useId } from 'react';
import {
  Cloud,
  Code2,
  Mail,
  Server,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Workflow,
} from 'lucide-react';
import Modal from '@/components/common/Modal';
import { useDeveloperPromo } from '@/context/DeveloperPromoContext';

const NAME = 'Aryman Gupta';
const EMAIL = 'arymangupta64@gmail.com';
const SUBJECT = 'New Project Enquiry';
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}`;
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(SUBJECT)}`;

const SERVICES = [
  { label: 'Custom Website Development', icon: Code2 },
  { label: 'E-commerce Development', icon: ShoppingBag },
  { label: 'Mobile App Development', icon: Smartphone },
  { label: 'Custom Software & CRM Solutions', icon: Workflow },
  { label: 'AI Integration & Business Automation', icon: Sparkles },
  { label: 'Backend & API Development', icon: Server },
  { label: 'Cloud Deployment & DevOps', icon: Cloud },
];

export default function DeveloperContactModal() {
  const titleId = useId();
  const { open, closePromo } = useDeveloperPromo();

  return (
    <Modal
      open={open}
      onClose={closePromo}
      labelledBy={titleId}
      className="max-w-sm sm:max-w-2xl"
    >
      <div className="px-4 pb-4 pt-5 sm:px-8 sm:pb-8 sm:pt-8">
        <p className="eyebrow pr-8 text-[10px] sm:text-xs">
          Digital Solutions for Your Business
        </p>
        <h2
          id={titleId}
          className="mt-2 font-serif text-2xl leading-tight text-espresso sm:mt-3 sm:text-4xl"
        >
          Have an Idea? Let’s Build It.
        </h2>
        <p className="mt-1.5 max-w-xl text-xs leading-relaxed font-light text-warmgrey sm:mt-3 sm:text-sm">
          Transform your business with modern websites, scalable applications
          and intelligent software solutions tailored to your needs.
        </p>

        <ul className="mt-3.5 grid grid-cols-2 gap-1.5 sm:mt-6 sm:gap-2.5">
          {SERVICES.map(({ label, icon: Icon }, index) => (
            <li
              key={label}
              className={`flex items-start gap-1.5 border border-espresso/10 bg-white/70 px-2 py-1.5 transition-colors duration-300 hover:border-gold/50 hover:bg-white sm:items-center sm:gap-2 sm:px-3 sm:py-2.5 ${
                index === SERVICES.length - 1 ? 'col-span-2' : ''
              }`}
            >
              <Icon
                className="mt-0.5 h-3 w-3 shrink-0 text-gold sm:mt-0 sm:h-3.5 sm:w-3.5"
                strokeWidth={1.6}
              />
              <span className="text-[10px] leading-snug text-espresso sm:text-xs">
                {label}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-3.5 border border-espresso/10 bg-white px-3 py-2.5 sm:mt-6 sm:px-5 sm:py-4">
          <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3">
            <div>
              <p className="font-accent text-lg tracking-wide text-espresso sm:text-2xl">
                {NAME}
              </p>
              <p className="mt-0.5 text-[11px] font-light tracking-wide text-warmgrey sm:mt-1 sm:text-xs">
                Full Stack Developer | Freelance Software Developer
              </p>
            </div>
            <p className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-espresso sm:gap-2 sm:text-[11px] sm:tracking-[0.14em]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whatsapp/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-whatsapp" />
              </span>
              Available for Projects
            </p>
          </div>

          <a
            href={MAILTO}
            className="mt-2 inline-flex items-center gap-1.5 text-xs text-gold transition-colors duration-300 hover:text-espresso sm:mt-3 sm:gap-2 sm:text-sm"
          >
            <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            {EMAIL}
          </a>
          <p className="mt-1 text-[11px] font-light text-warmgrey sm:mt-2 sm:text-xs">
            Available for freelance projects and business collaborations
          </p>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:gap-3">
          <a
            href={GMAIL_COMPOSE}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-espresso flex-1 whitespace-nowrap px-2.5 py-2.5 text-[10px] sm:px-4 sm:py-3.5 sm:text-xs"
          >
            Discuss Project
          </a>
          <button
            type="button"
            onClick={closePromo}
            className="btn-outline flex-1 whitespace-nowrap px-2.5 py-2.5 text-[10px] sm:px-4 sm:py-3.5 sm:text-xs"
          >
            Continue
          </button>
        </div>
      </div>
    </Modal>
  );
}
