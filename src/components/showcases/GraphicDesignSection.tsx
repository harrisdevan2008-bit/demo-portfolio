import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand, Palette, X } from 'lucide-react';
import { GRAPHIC_PROJECTS, type GraphicProject } from '../../data/projects';
import { ProjectImage } from '../ui/ProjectImage';
import { SectionShell } from '../ui/SectionShell';

type FilterCategory = 'All' | GraphicProject['category'];
const CATEGORIES: FilterCategory[] = ['All', 'Posters', 'Branding', 'Social Media', 'Other'];

export function GraphicDesignSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GraphicProject | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GRAPHIC_PROJECTS;
    return GRAPHIC_PROJECTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxItem) {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <SectionShell
      id="graphic-design"
      kicker="07 / Visual Identity"
      title="Graphic Design"
      subtitle="[PLACEHOLDER: Posters, brand identities, social media campaigns, and graphic compositions.]"
    >
      {/* Category Filters */}
      <div
        role="tablist"
        aria-label="Filter graphic design works"
        className="mb-8 flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B] ${
                isActive
                  ? 'border-[#E2B86B] bg-[#E2B86B] text-[#07080A] font-semibold'
                  : 'border-white/12 bg-white/[0.03] text-[#9CA3AF] hover:border-white/25 hover:text-[#F3F4F6]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/12 bg-[#0D1016]/60 p-10 text-center">
          <p className="font-mono text-xs tracking-wider text-[#9CA3AF] uppercase">
            No items in {selectedCategory} yet — add entries in src/data/projects.ts.
          </p>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0D1016]/90 shadow-[0_20px_60px_rgba(0,0,0,0.55)] transition-colors hover:border-white/22"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Inspect ${item.title}`}
                  className="relative block aspect-[4/5] w-full overflow-hidden border-b border-white/[0.08] bg-[#080A0F] text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#E2B86B]"
                >
                  <ProjectImage
                    src={item.image}
                    alt={`${item.title} graphic artwork`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackNode={
                      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#141822] via-[#0B0E14] to-[#07080B] p-6">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full border border-[#E2B86B]/30 bg-[#E2B86B]/10 px-3 py-1 font-mono text-[10px] tracking-wider text-[#E2B86B] uppercase">
                            {item.category}
                          </span>
                          <Palette className="h-4 w-4 text-[#6B7280]" />
                        </div>

                        <div className="my-auto py-8 text-center">
                          <p className="font-display text-lg font-semibold text-[#F3F4F6]">
                            {item.title}
                          </p>
                          <p className="mt-2 font-mono text-[11px] text-[#6B7280]">
                            Drop artwork in public/images/projects/graphics/
                          </p>
                        </div>

                        <div className="h-px w-full bg-white/[0.08]" />
                      </div>
                    }
                  />

                  <span className="pointer-events-none absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#E2B86B] uppercase">
                      {item.category}
                    </span>
                    <span className="font-mono text-[10px] text-[#6B7280]">{item.year}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#F3F4F6]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#9CA3AF]">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.2 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0D1016] p-5 shadow-2xl sm:p-7"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#E2B86B] uppercase">
                    {lightboxItem.category} · {lightboxItem.year}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#F3F4F6]">
                    {lightboxItem.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close artwork preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#D1D5DB] hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="aspect-[4/5] max-h-[60vh] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07080A]">
                <ProjectImage
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="h-full w-full object-contain"
                  fallbackLabel={lightboxItem.title}
                  fallbackHint="Add artwork in public/images/projects/graphics/"
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF]">
                {lightboxItem.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
