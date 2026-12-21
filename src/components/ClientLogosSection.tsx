import { motion } from 'framer-motion';

// Using clearbit/wikimedia URLs as reliable fallbacks since actual files might be missing from workspace.
const clientLogos = [
  { name: 'Volvo', url: '/logos/logo1.jpg' },
  { name: 'Maruti Suzuki', url: '/logos/logo2.png' },
  { name: 'Mahindra', url: '/logos/logo3.jpg' },
  { name: 'Mahindra SUV', url: '/logos/logo4.jpg' },
  { name: 'Rampur Distillery', url: '/logos/logo5.jpg' }
];

export function ClientLogosSection() {
  // Duplicate logos internally to ensure seamless infinite scroll
  const displayLogos = [...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos];

  return (
    <section className="relative overflow-hidden bg-black py-16 md:py-24 border-t border-b border-orange-500/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,140,0,0.05),transparent_60%)] pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-5 sm:px-6 mb-10 md:mb-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="mx-auto"
        >
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.32em] text-orange-500">
            Trusted By
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Partnering with industry leaders
          </h2>
        </motion.div>
      </div>

      <div className="relative w-full max-w-[100vw] overflow-hidden group">
        {/* Soft gradient fade effects on left and right edges */}
        <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-[15%] bg-gradient-to-r from-black to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-[15%] bg-gradient-to-l from-black to-transparent" />

        <div className="flex w-fit animate-marquee gap-10 sm:gap-16 items-center px-4 md:px-8 hover:[animation-play-state:paused]">
          {displayLogos.map((logo, index) => (
            <div 
              key={`${logo.name}-${index}`} 
              className="relative flex items-center justify-center flex-shrink-0 w-32 sm:w-40 md:w-48 h-20 transition-all duration-500"
            >
              <div className={`flex items-center justify-center w-full h-full ${logo.name === 'Maruti Suzuki' ? 'scale-[1.8]' : ''}`}>
                <img
                  src={logo.url}
                  alt={`${logo.name} logo`}
                  className="max-h-full max-w-full object-contain transition-all duration-500 hover:scale-110"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
