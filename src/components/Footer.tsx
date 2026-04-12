import { motion } from 'framer-motion';
import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { contactInfo } from '@/data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black py-12 border-t border-orange-500/30">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center_top,rgba(255,140,0,0.1),transparent_60%)]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-lg font-bold\"
          >
            <span className="text-orange-500">Vibesholic</span>
            <span className="text-white">Media</span>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <a
              href={contactInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center hover:border-green-500/70 hover:bg-green-500/30 transition-all"
            >
              <MessageCircle size={18} className="text-green-400" />
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="w-10 h-10 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center hover:border-orange-500/70 hover:bg-orange-500/30 transition-all"
            >
              <Mail size={18} className="text-orange-400" />
            </a>
            <a
              href={contactInfo.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-pink-500/20 border border-pink-500/40 flex items-center justify-center hover:border-pink-500/70 hover:bg-pink-500/30 transition-all"
            >
              <Instagram size={18} className="text-pink-400" />
            </a>
          </motion.div>

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm text-gray-400"
          >
            © {currentYear} Vibesholic Media. All rights reserved.
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
