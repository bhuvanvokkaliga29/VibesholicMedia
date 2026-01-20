import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Image as ImageIcon, Instagram } from 'lucide-react';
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
  PhotoWork 
} from '@/data/portfolio';

type Category = 'brand' | 'events' | 'cinematic' | 'reels' | 'photos';

const categories: { key: Category; label: string }[] = [
  { key: 'brand', label: 'Brand' },
  { key: 'events', label: 'Events' },
  { key: 'cinematic', label: 'Cinematic' },
  { key: 'reels', label: 'Reels' },
  { key: 'photos', label: 'Photos' },
];

export function WorkSection() {

  const [activeCategory, setActiveCategory] = useState<Category>('brand');

  const [modalVideo, setModalVideo] = useState<VideoWork | null>(null);
  const [modalReel, setModalReel] = useState<ReelWork | null>(null);
  const [modalPhoto, setModalPhoto] = useState<PhotoWork | null>(null);

  const filteredVideos =
    ['brand', 'events', 'cinematic'].includes(activeCategory)
      ? videoWorks.filter(w => w.category === activeCategory)
      : [];

  const filteredReels = activeCategory === 'reels' ? reelWorks : [];
  const filteredPhotos = activeCategory === 'photos' ? photoWorks : [];

  const allItems = [...filteredVideos, ...filteredReels, ...filteredPhotos];

  return (
    <section id="work" className="py-32 relative font-['Urbanist']">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[150px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">

        <motion.div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Our <span className="blue-gradient-text">Work</span>
          </h2>
        </motion.div>

        {/* FILTER BUTTONS */}
        <motion.div className="flex flex-wrap justify-center gap-3 mb-12">

          {categories.map(cat => (

            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}

              className={`
                px-5 py-2 rounded-full border transition-all
                ${
                  activeCategory === cat.key
                    ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                    : 'border-white/20 text-white/70 hover:border-white/40'
                }
              `}
            >
              {cat.label}
            </button>

          ))}

        </motion.div>

        {/* GRID */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          <AnimatePresence mode="popLayout">

            {allItems.map((item) => (

              <motion.div
                key={
                  'youtube' in item
                    ? item.youtube
                    : 'instagram' in item
                    ? item.instagram
                    : item.image
                }

                layout
                className={`
                  work-card overflow-hidden rounded-2xl cursor-pointer group
                  ${'instagram' in item ? 'aspect-[9/16]' : 'aspect-video'}
                `}

                onClick={() => {
                  if ('youtube' in item) setModalVideo(item);
                  else if ('instagram' in item) setModalReel(item);
                  else setModalPhoto(item);
                }}
              >

                {/* ===== YOUTUBE ===== */}
                {'youtube' in item && (
                  <div className="relative w-full h-full">

                    <img
                      src={getYouTubeThumbnail(item.youtube)}
                      className="w-full h-full object-cover group-hover:scale-105 transition"
                    />

                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <Play className="text-white w-12 h-12" />
                    </div>

                  </div>
                )}

                {/* ===== INSTAGRAM REAL PREVIEW ===== */}
                {'instagram' in item && (

                  <div className="relative w-full h-full bg-black">

                    <iframe
                      src={`https://www.instagram.com/reel/${extractInstagramReelId(
                        item.instagram
                      )}/embed`}
                      className="w-full h-full pointer-events-none scale-[1.02]"
                    />

                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition flex items-center justify-center">

                      <div className="opacity-0 group-hover:opacity-100 transition flex flex-col items-center">

                        <Instagram className="text-white w-10 h-10 mb-2" />
                        <span className="text-white text-sm">View Reel</span>

                      </div>

                    </div>

                  </div>

                )}

                {/* ===== PHOTO ===== */}
                {'image' in item && (
                  <img
                    src={item.image}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                )}

              </motion.div>

            ))}

          </AnimatePresence>

        </motion.div>

      </div>

      {/* ===== YOUTUBE MODAL ===== */}
      <AnimatePresence>
        {modalVideo && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
            onClick={() => setModalVideo(null)}
          >
            <button className="absolute top-5 right-5 text-white">
              <X size={32} />
            </button>

            <motion.div className="w-[90%] max-w-4xl" onClick={e => e.stopPropagation()}>
              <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
                <iframe
                  src={getYouTubeEmbed(modalVideo.youtube)}
                  className="absolute top-0 left-0 w-full h-full rounded-xl"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== INSTAGRAM MODAL ===== */}
      <AnimatePresence>
        {modalReel && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
            onClick={() => setModalReel(null)}
          >

            <button className="absolute top-5 right-5 text-white">
              <X size={32} />
            </button>

            <motion.div className="w-[380px]" onClick={e => e.stopPropagation()}>
              <iframe
                src={getInstagramEmbed(modalReel.instagram)}
                className="w-full h-[700px] rounded-xl"
              />
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== PHOTO MODAL ===== */}
      <AnimatePresence>
        {modalPhoto && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
            onClick={() => setModalPhoto(null)}
          >

            <button className="absolute top-5 right-5 text-white">
              <X size={32} />
            </button>

            <motion.img
              src={modalPhoto.image}
              className="max-w-[90%] max-h-[90%] rounded-xl"
            />

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}










