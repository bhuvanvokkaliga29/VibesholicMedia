import { motion } from 'framer-motion';
import { Video, Camera, Film, Calendar, Share2, ArrowUpRight } from 'lucide-react';
import { services } from '@/data/portfolio';

const iconMap: Record<string, React.ElementType> = {
  video: Video,
  camera: Camera,
  film: Film,
  calendar: Calendar,
  share: Share2,
};

export function ServicesSection() {
  return (
    <section id="services" className="relative overflow-hidden bg-black py-24 md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left_top,rgba(255,140,0,0.15),transparent_40%),radial-gradient(circle_at_right_bottom,rgba(255,140,0,0.1),transparent_50%)]" />
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-orange-500/20 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-orange-500/15 blur-[150px]" />

      <div className="container relative z-10 mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.32em] text-orange-500">
            Services
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Production and content support tailored for modern brands
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-300 sm:text-base">
            From shoot planning to delivery, Vibesholic Media helps shape consistent visual
            output across video, photography, reels, events, and social media.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Video;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-orange-500/30 bg-black/60 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/60 hover:bg-black/80 hover:shadow-[0_10px_40px_rgba(255,140,0,0.15)] sm:p-7"
              >
                <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-orange-500/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/40 bg-orange-500/15 text-orange-400">
                    <Icon size={22} />
                  </div>
                  <ArrowUpRight size={18} className="mt-1 text-white/35 transition-all duration-300 group-hover:text-orange-400" />
                </div>

                <div className="relative z-10 mt-6">
                  <h3 className="text-xl font-bold text-white">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-300">{service.description}</p>
                </div>

                <div className="relative z-10 mt-6 border-t border-orange-500/20 pt-5">
                  <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.24em] text-orange-500/70">
                    Includes
                  </p>
                  <ul className="space-y-2.5">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm text-gray-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}