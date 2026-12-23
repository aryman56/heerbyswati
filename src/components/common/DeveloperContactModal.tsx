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
      className="max-w-2xl"
    >
      <div className="px-5 pb-7 pt-8 sm:px-8 sm:pb-8">
        <p className="eyebrow pr-8">Digital Solutions for Your Business</p>
        <h2
          id={titleId}
          className="mt-3 font-serif text-[1.85rem] leading-tight text-espresso sm:text-4xl"
        >
          Have an Idea? Let’s Build It.
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed font-light text-warmgrey">
          Transform your business with modern websites, scalable applications
          and intelligent software solutions tailored to your needs.
        </p>

        <ul className="mt-6 grid grid-cols-2 gap-2.5">
          {SERVICES.map(({ label, icon: Icon }, index) => (
            <li
              key={label}
              className={`flex items-start gap-2 border border-espresso/10 bg-white/70 px-2.5 py-2.5 transition-colors duration-300 hover:border-gold/50 hover:bg-white sm:items-center sm:px-3 ${
                index === SERVICES.length - 1 ? 'col-span-2' : ''
              }`}
            >
              <Icon
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold sm:mt-0"
                strokeWidth={1.6}
              />
              <span className="text-[11px] leading-snug text-espresso sm:text-xs">
                {label}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-6 border border-espresso/10 bg-white px-4 py-4 sm:px-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-accent text-2xl tracking-wide text-espresso">
                {NAME}
              </p>
              <p className="mt-1 text-xs font-light tracking-wide text-warmgrey">
                Full Stack Developer | Freelance Software Developer
              </p>
            </div>
            <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-espresso">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whatsapp/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-whatsapp" />
              </span>
              Available for Projects
            </p>
          </div>

          <a
            href={MAILTO}
            className="mt-3 inline-flex items-center gap-2 text-sm text-gold transition-colors duration-300 hover:text-espresso"
          >
            <Mail className="h-4 w-4" />
            {EMAIL}
          </a>
          <p className="mt-2 text-xs font-light text-warmgrey">
            Available for freelance projects and business collaborations
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={GMAIL_COMPOSE}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-espresso flex-1 whitespace-nowrap px-4"
          >
            Discuss Your Project
          </a>
          <button
            type="button"
            onClick={closePromo}
            className="btn-outline flex-1 whitespace-nowrap px-4"
          >
            Continue Browsing
          </button>
        </div>
      </div>
    </Modal>
  );
}
