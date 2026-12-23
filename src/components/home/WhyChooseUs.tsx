import { motion } from 'framer-motion';
import { Gem, HeartHandshake, Sparkles, Layers } from 'lucide-react';

const REASONS = [
  {
    icon: Layers,
    title: 'Carefully Curated Collections',
    text: 'Every piece is handpicked with an eye for fabric, fit and finish — nothing makes it to the studio unless we love it ourselves.',
  },
  {
    icon: Gem,
    title: 'Elegant Designs',
    text: 'Classic Indian craftsmanship meets modern silhouettes, creating outfits that feel timeless yet fresh.',
  },
  {
    icon: Sparkles,
    title: 'Styles for Every Occasion',
    text: 'From festive celebrations and weddings to parties and everyday elegance — there is a HEER piece for every moment.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalised Assistance',
    text: 'Not sure what to pick? Message us on WhatsApp for styling advice, size guidance and personalised recommendations.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-beige py-20 lg:py-28">
      <div className="container-boutique">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '0px' }}
          transition={{ duration: 0.35 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="eyebrow">Why Choose Us</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-espresso sm:text-4xl lg:text-[2.75rem]">
            The HEER Difference
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {REASONS.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '0px' }}
              transition={{ duration: 0.35 }}
              className="group text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-cream text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-white">
                <Icon className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <h3 className="mt-6 font-serif text-xl text-espresso">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed font-light text-warmgrey">
                {text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
