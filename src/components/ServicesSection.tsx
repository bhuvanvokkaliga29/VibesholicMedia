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
    <section id="services" className="py-32 relative bg-gradient-to-b from-background via-card/30 to-background">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 blur-[150px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/5 blur-[120px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-4">
            Our <span className="blue-gradient-text">Services</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive creative solutions to elevate your brand's visual presence
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Video;
            
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="service-card"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Icon className="text-primary" size={24} />
                </div>

                {/* Title */}
                <h3 className="font-display text-2xl font-bold mb-3 flex items-center gap-2">
                  {service.title}
                  <ArrowUpRight 
                    size={20} 
                    className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" 
                  />
                </h3>

                {/* Description */}
                <p className="text-muted-foreground mb-6">{service.description}</p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
