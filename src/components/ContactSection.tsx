import { motion } from 'framer-motion';
import { MessageCircle, Mail, Instagram, ArrowUpRight } from 'lucide-react';
import { contactInfo } from '@/data/portfolio';

export function ContactSection() {
  return (
    <section id="contact" className="relative bg-black py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center_top,rgba(255,140,0,0.2),transparent_50%)]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-orange-500/15 blur-[150px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-white">
            Let's <span className="text-orange-500">Connect</span>
          </h2>
          <p className="text-gray-300 text-base max-w-xl mx-auto">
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
            className="rounded-2xl p-8 text-center group border border-orange-500/30 bg-black/60 backdrop-blur-sm hover:border-orange-500/60 hover:bg-black/80 transition-all duration-500"
            whileHover={{ y: -8 }}
          >
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6 group-hover:bg-green-500/30 transition-colors border border-green-500/40">
              <MessageCircle className="text-green-500" size={28} />
            </div>
            <h3 className="font-display text-lg font-bold mb-2 flex items-center justify-center gap-2 text-white">
              WhatsApp
              <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            <p className="text-gray-300 text-xs">Chat with us instantly</p>
          </motion.a>

          {/* Email */}
          <motion.a
            href={`mailto:${contactInfo.email}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl p-8 text-center group border border-orange-500/30 bg-black/60 backdrop-blur-sm hover:border-orange-500/60 hover:bg-black/80 transition-all duration-500"
            whileHover={{ y: -8 }}
          >
            <div className="w-16 h-16 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto mb-6 group-hover:bg-orange-500/30 transition-colors border border-orange-500/40">
              <Mail className="text-orange-500" size={28} />
            </div>
            <h3 className="font-display text-lg font-bold mb-2 flex items-center justify-center gap-2 text-white">
              Email
              <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            <p className="text-gray-300 text-xs break-all">{contactInfo.email}</p>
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
            className="rounded-2xl p-8 text-center group border border-orange-500/30 bg-black/60 backdrop-blur-sm hover:border-orange-500/60 hover:bg-black/80 transition-all duration-500"
            whileHover={{ y: -8 }}
          >
            <div className="w-16 h-16 rounded-full bg-pink-500/20 flex items-center justify-center mx-auto mb-6 group-hover:bg-pink-500/30 transition-colors border border-pink-500/40">
              <Instagram className="text-pink-500" size={28} />
            </div>
            <h3 className="font-display text-lg font-bold mb-2 flex items-center justify-center gap-2 text-white">
              Instagram
              <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            <p className="text-gray-300 text-xs">@vibes.holic</p>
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
            className="inline-flex items-center gap-2 rounded-full border border-orange-500 bg-orange-500 px-6 py-3 text-black font-bold hover:bg-orange-600 shadow-lg transition-all"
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
