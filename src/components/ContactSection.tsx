import { motion } from 'framer-motion';
import { MessageCircle, Mail, Instagram, ArrowUpRight } from 'lucide-react';
import { contactInfo } from '@/data/portfolio';

export function ContactSection() {
  return (
    <section id="contact" className="py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-card/50 via-background to-background" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 blur-[150px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-4">
            Let's <span className="blue-gradient-text">Connect</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Ready to create something amazing? Reach out and let's bring your vision to life.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* WhatsApp */}
          <motion.a
            href={contactInfo.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8 text-center group hover:border-green-500/30 transition-all duration-500"
            whileHover={{ y: -8 }}
          >
            <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-green-500/20 transition-colors">
              <MessageCircle className="text-green-500" size={28} />
            </div>
            <h3 className="font-display text-xl font-bold mb-2 flex items-center justify-center gap-2">
              WhatsApp
              <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            <p className="text-muted-foreground text-sm">Chat with us instantly</p>
          </motion.a>

          {/* Email */}
          <motion.a
            href={`mailto:${contactInfo.email}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 text-center group hover:border-primary/30 transition-all duration-500"
            whileHover={{ y: -8 }}
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
              <Mail className="text-primary" size={28} />
            </div>
            <h3 className="font-display text-xl font-bold mb-2 flex items-center justify-center gap-2">
              Email
              <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            <p className="text-muted-foreground text-sm break-all">{contactInfo.email}</p>
          </motion.a>

          {/* Instagram */}
          <motion.a
            href={contactInfo.instagram}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-card p-8 text-center group hover:border-pink-500/30 transition-all duration-500"
            whileHover={{ y: -8 }}
          >
            <div className="w-16 h-16 rounded-full bg-pink-500/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-pink-500/20 transition-colors">
              <Instagram className="text-pink-500" size={28} />
            </div>
            <h3 className="font-display text-xl font-bold mb-2 flex items-center justify-center gap-2">
              Instagram
              <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            <p className="text-muted-foreground text-sm">@vibes.holic</p>
          </motion.a>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <motion.a
            href={contactInfo.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle size={20} />
            Start a Conversation
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
