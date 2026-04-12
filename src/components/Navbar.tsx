import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import logo from '@/assets/logo.png';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Work', href: '#work' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className="container mx-auto px-4 pt-4 sm:px-6">
          <div
            className={`transition-all duration-300 ${
              isScrolled
                ? 'rounded-[1.35rem] border border-orange-500/30 bg-black/80 backdrop-blur-xl shadow-lg'
                : 'rounded-[1.35rem] border border-orange-500/20 bg-black/40 backdrop-blur-md'
            }`}
          >
            <div className="flex h-[72px] items-center justify-between gap-3 px-4 sm:h-[78px] sm:px-6 lg:px-7">
              {/* Left side - Logo */}
              <motion.a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#home');
                }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 flex-shrink-0"
              >
                <img
                  src={logo}
                  alt="Vibesholic Media"
                  className="h-12 w-auto object-contain sm:h-14 md:h-16"
                />
              </motion.a>

              {/* Middle - Navigation links (hidden on mobile) */}
              <div className="hidden items-center gap-7 lg:flex">
                {navLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    whileHover={{ y: -2 }}
                    className="text-sm font-medium text-gray-300 transition-colors duration-300 hover:text-orange-400"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>

              {/* Right side - Let's talk button (hidden on mobile) + Mobile menu */}
              <div className="flex items-center gap-3">
                <motion.a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#contact');
                  }}
                  whileHover={{ scale: 1.03 }}
                  className="hidden rounded-full border border-orange-500 bg-orange-500 px-6 py-2 text-sm font-bold text-black transition-all hover:bg-orange-600 lg:inline-block"
                >
                  Let's Talk
                </motion.a>

                {/* Mobile menu button */}
                <button
                  type="button"
                  aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 transition-colors hover:bg-orange-500/20 lg:hidden"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                >
                  {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed inset-x-0 top-[92px] z-50 px-4 sm:px-6 md:hidden"
            >
              <div className="overflow-hidden rounded-[1.5rem] border border-orange-500/30 bg-black/85 backdrop-blur-xl">
                <div className="flex flex-col p-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className="rounded-lg px-4 py-3 text-base font-medium text-white transition-colors hover:bg-orange-500/10 hover:text-orange-400"
                    >
                      {link.name}
                    </a>
                  ))}

                  <div className="mt-3 grid gap-3 border-t border-orange-500/20 pt-4">
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('#contact');
                      }}
                      className="text-center rounded-full border border-orange-500 bg-orange-500 px-5 py-3 text-sm font-bold text-black hover:bg-orange-600"
                    >
                      Let's Talk
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}