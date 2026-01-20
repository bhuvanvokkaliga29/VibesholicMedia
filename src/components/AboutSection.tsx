import { motion } from 'framer-motion';
import { processSteps } from '@/data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />
      
      {/* Decorative Line */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-4">
            About <span className="blue-gradient-text">Us</span>
          </h2>
        </motion.div>

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="font-display text-3xl md:text-4xl font-bold leading-tight">
              We are <span className="blue-gradient-text">Vibesholic Media</span> — 
              where creativity meets strategy
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We're a creative production studio specializing in crafting visual narratives 
              that resonate with audiences. From cinematic brand films to scroll-stopping 
              social content, we bring your vision to life with precision and passion.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our team combines artistic vision with strategic thinking to deliver content 
              that not only looks stunning but drives real results for your brand.
            </p>

          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass-card p-8 relative overflow-hidden">
              {/* Decorative Background */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
              
              <h4 className="font-display text-2xl font-bold mb-8 relative z-10">What We Manage</h4>
              
              <ul className="space-y-4 relative z-10">
                {[
                  'Complete video production pipelines',
                  'Social media content strategy',
                  'Brand visual identity',
                  'Event documentation & coverage',
                  'Influencer & creator content',
                  'Paid advertising creatives'
                ].map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Our <span className="blue-gradient-text">Process</span>
          </h3>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A proven approach that delivers results every time
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 text-center relative group"
            >
              {/* Step Number */}
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <span className="font-display text-xl font-bold text-primary">
                  {step.step}
                </span>
              </div>
              
              <h4 className="font-display text-lg font-bold mb-2">{step.title}</h4>
              <p className="text-sm text-muted-foreground">{step.description}</p>

              {/* Connector Line (hidden on mobile and last item) */}
              {index < processSteps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-px bg-border" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
