import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Image as ImageIcon, Instagram, ArrowUpRight } from 'lucide-react';
import {
  videoWorks,
  reelWorks,
  photoWorks,
  getYouTubeThumbnail,
  getYouTubeEmbed,
  getInstagramEmbed,
  extractInstagramReelId,
  VideoWork,
  ReelWork,
  PhotoWork,
} from '@/data/portfolio';

type Category = 'brand' | 'events' | 'cinematic' | 'reels' | 'photos';

const categories: { key: Category; label: string }[] = [
  { key: 'events', label: 'Events' },
  { key: 'brand', label: 'Brand' },
  { key: 'cinematic', label: 'Cinematic' },
  { key: 'reels', label: 'Reels' },
  { key: 'photos', label: 'Photos' },
];

export function WorkSection() {
  const [activeCategory, setActiveCategory] = useState<Category>('events');
  const [modalVideo, setModalVideo] = useState<VideoWork | null>(null);
  const [modalReel, setModalReel] = useState<ReelWork | null>(null);
  const [modalPhoto, setModalPhoto] = useState<PhotoWork | null>(null);

  const filteredVideos =
    ['brand', 'events', 'cinematic'].includes(activeCategory)
      ? videoWorks.filter((work) => work.category === activeCategory)
      : [];

  const filteredReels = activeCategory === 'reels' ? reelWorks : [];
  const filteredPhotos = activeCategory === 'photos' ? photoWorks : [];

  const allItems = useMemo(
    () => [...filteredVideos, ...filteredReels, ...filteredPhotos],
    [filteredPhotos, filteredReels, filteredVideos]
  );

  return (
    <section id="work" className="relative overflow-hidden bg-black py-24 md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(255,140,0,0.15),transparent_45%)]" />
      <div className="absolute left-1/2 top-20 h-64 w-64 -translate-x-1/2 rounded-full bg-orange-500/20 blur-[140px]" />

      <div className="container relative z-10 mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-12 max-w-3xl text-center md:mb-14"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.32em] text-orange-500">
            Featured Portfolio
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Visual work built for attention and recall
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-300 sm:text-base">
            Explore Vibesholic Media projects across brand films, event highlights, cinematic edits,
            reels, and photography using our live portfolio links and local visuals.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mb-10 flex flex-wrap justify-center gap-3 md:mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setActiveCategory(category.key)}
              className={`rounded-full border px-6 py-2 text-sm font-bold transition-all duration-300 ${
                activeCategory === category.key
                  ? 'border-orange-500 bg-orange-500 text-black shadow-[0_10px_30px_rgba(255,140,0,0.3)]'
                  : 'border-white/20 bg-white/[0.05] text-white/70 hover:border-orange-500/50 hover:text-white/90 hover:bg-white/[0.08]'
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>



        <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-7">
          <AnimatePresence mode="popLayout">
            {allItems.map((item, index) => (
              <motion.div
                key={
                  'youtube' in item ? item.youtube : 'instagram' in item ? item.instagram : item.image
                }
                layout
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 18 }}
                transition={{ duration: 0.28, delay: index * 0.03 }}
                className={`group relative overflow-hidden rounded-2xl border border-orange-500/30 bg-black/80 backdrop-blur-sm cursor-pointer transition-all duration-500 hover:border-orange-500/60 hover:shadow-[0_10px_40px_rgba(255,140,0,0.2)] ${
                  'instagram' in item ? 'aspect-[4/5] sm:aspect-[9/16]' : 'aspect-video'
                }`}
                onClick={() => {
                  if ('youtube' in item) setModalVideo(item);
                  else if ('instagram' in item) setModalReel(item);
                  else setModalPhoto(item);
                }}
              >
                {'youtube' in item && (
                  <>
                    <img
                      src={getYouTubeThumbnail(item.youtube)}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </>
                )}

                {'instagram' in item && (
                  <>
                    <div className="absolute inset-0 bg-black">
                      <iframe
                        src={`https://www.instagram.com/reel/${extractInstagramReelId(item.instagram)}/embed`}
                        title={item.title}
                        className="h-full w-full scale-[1.03] pointer-events-none"
                      />
                    </div>
                  </>
                )}

                {'image' in item && (
                  <>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </>
                )}

                <div className="h-0 w-0">
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {modalVideo && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 px-4 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalVideo(null)}
          >
            <button
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-orange-500/50 bg-orange-500/20 text-orange-400 hover:bg-orange-500/30"
              onClick={() => setModalVideo(null)}
            >
              <X size={20} />
            </button>

            <motion.div
              className="w-full max-w-5xl"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-4">
                <h3 className="text-lg font-bold text-white">{modalVideo.title}</h3>
                <p className="text-sm text-gray-300">{modalVideo.caption}</p>
              </div>
              <div className="relative w-full overflow-hidden rounded-2xl border border-orange-500/30 bg-black" style={{ paddingTop: '56.25%' }}>
                <iframe
                  src={getYouTubeEmbed(modalVideo.youtube)}
                  title={modalVideo.title}
                  className="absolute left-0 top-0 h-full w-full"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modalReel && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalReel(null)}
          >
            <button
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white"
              onClick={() => setModalReel(null)}
            >
              <X size={20} />
            </button>

            <motion.div
              className="w-full max-w-[380px]"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-4 text-center">
                <h3 className="text-lg font-semibold text-white">{modalReel.title}</h3>
                <p className="text-sm text-white/60">{modalReel.caption}</p>
              </div>
              <iframe
                src={getInstagramEmbed(modalReel.instagram)}
                title={modalReel.title}
                className="h-[70vh] min-h-[540px] w-full rounded-2xl border border-white/10 bg-black"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modalPhoto && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalPhoto(null)}
          >
            <button
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white"
              onClick={() => setModalPhoto(null)}
            >
              <X size={20} />
            </button>

            <motion.div
              className="w-full max-w-5xl"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white">{modalPhoto.title}</h3>
                <p className="text-sm text-white/60">{modalPhoto.caption}</p>
              </div>
              <img
                src={modalPhoto.image}
                alt={modalPhoto.title}
                className="max-h-[80vh] w-full rounded-2xl border border-white/10 object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}