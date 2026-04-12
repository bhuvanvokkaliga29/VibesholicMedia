import { motion } from 'framer-motion';
import { ArrowDown, Play } from 'lucide-react';

const galleryPhotos = ['/photos/p1.jpg', '/photos/p2.jpg', '/photos/p3.jpg'];
const stats = ['Video Production', 'Photography', 'Social Media'];

export function Hero() {
  const handleScrollToWork = () => {
    document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,140,0,0.25),transparent_40%),radial-gradient(circle_at_80%_18%,rgba(255,165,0,0.2),transparent_35%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black" />

      <motion.div
        className="absolute left-[-10%] top-24 h-72 w-72 rounded-full bg-orange-500/20 blur-[120px]"
        animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-10 right-[-8%] h-80 w-80 rounded-full bg-orange-500/15 blur-[140px]"
        animate={{ opacity: [0.2, 0.4, 0.2], scale: [1.1, 1, 1.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '90px 90px',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 sm:px-6">
        <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              <span className="text-[11px] font-bold uppercase tracking-[0.32em] text-orange-400 sm:text-xs">
                Video Production · Photography · Social Media
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="mt-8 text-balance font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-[3.8rem] lg:leading-[1.1]"
            >
              From Moments To Brands
              <span className="block pt-3 text-orange-500">We Shape Visual Identity</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28 }}
              className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base md:text-lg"
            >
              We transform your brand's essence into cinematic experiences that captivate, inspire, and leave lasting impressions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.4 }}
              className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5"
            >
              <motion.button
                onClick={handleScrollToWork}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-2 rounded-full border border-orange-500 bg-orange-500 px-8 py-3 text-sm font-bold text-white transition-all hover:bg-orange-600 shadow-lg hover:shadow-orange-500/30"
              >
                <Play size={18} fill="currentColor" />
                View Our Work
              </motion.button>

              <motion.button
                onClick={handleScrollToContact}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center rounded-full border border-orange-500/50 bg-orange-500/10 px-8 py-3 text-sm font-bold text-orange-400 transition-all hover:border-orange-500 hover:bg-orange-500/20 backdrop-blur-sm"
              >
                Start a Project
              </motion.button>
            </motion.div>
          </div>
        </div>

      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        onClick={handleScrollToWork}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.32em]">Scroll</span>
          <ArrowDown size={16} />
        </motion.span>
      </motion.button>
    </section>
  );
}