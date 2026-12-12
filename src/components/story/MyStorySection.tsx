import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { STORY_DATA } from '../../data/story';
import { SectionShell } from '../ui/SectionShell';

export function MyStorySection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeChapterId, setActiveChapterId] = useState<string>(STORY_DATA[0]?.id ?? 'intro');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 60%'],
  });

  const progressHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const scrollToChapter = (chapterId: string) => {
    const el = document.getElementById(`story-chapter-${chapterId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <SectionShell
      id="my-story"
      kicker="08 / Narrative"
      title="My Story"
      subtitle="[PLACEHOLDER: Introduction, education, background, skills, interests, journey, and goals.]"
    >
      <div ref={containerRef} className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Sticky Chapter Rail */}
        <aside className="lg:sticky lg:top-28 lg:col-span-4">
          <div className="relative rounded-3xl border border-white/10 bg-[#0D1016]/85 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#E2B86B] uppercase">
              Story Chapters
            </p>

            <div className="relative mt-5 pl-5">
              {/* Background Track */}
              <div
                aria-hidden="true"
                className="absolute top-1 bottom-1 left-1.5 w-px bg-white/10"
              />
              {/* Animated Scroll Progress Spine */}
              <motion.div
                aria-hidden="true"
                style={{ height: progressHeight }}
                className="absolute top-1 left-1.5 w-px bg-gradient-to-b from-[#E2B86B] to-[#E2B86B]/30"
              />

              <ul className="space-y-3">
                {STORY_DATA.map((chapter) => {
                  const isActive = activeChapterId === chapter.id;
                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        onClick={() => scrollToChapter(chapter.id)}
                        className={`group flex w-full flex-col rounded-xl px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B] ${
                          isActive
                            ? 'bg-[#E2B86B]/12 text-[#F3F4F6]'
                            : 'text-[#9CA3AF] hover:bg-white/[0.04] hover:text-white'
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] tracking-wider uppercase ${
                            isActive ? 'text-[#E2B86B]' : 'text-[#6B7280]'
                          }`}
                        >
                          {chapter.kicker}
                        </span>
                        <span className="mt-0.5 font-display text-sm font-semibold">
                          {chapter.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </aside>

        {/* Right Scrolling Story Chapters */}
        <div className="space-y-8 lg:col-span-8">
          {STORY_DATA.map((chapter, idx) => (
            <motion.article
              key={chapter.id}
              id={`story-chapter-${chapter.id}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.45 }}
              onViewportEnter={() => setActiveChapterId(chapter.id)}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-white/10 bg-[#0D1016]/90 p-7 shadow-[0_24px_70px_rgba(0,0,0,0.6)] sm:p-9"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs tracking-[0.2em] text-[#E2B86B] uppercase">
                  {chapter.kicker}
                </span>
                <span className="font-mono text-xs text-[#6B7280]">
                  {String(idx + 1).padStart(2, '0')} / {String(STORY_DATA.length).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-[#F3F4F6] sm:text-3xl">
                {chapter.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#9CA3AF] sm:text-[17px]">
                {chapter.content}
              </p>

              {chapter.highlights && chapter.highlights.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                  {chapter.highlights.map((highlight, hIdx) => (
                    <span
                      key={`${chapter.id}-hl-${hIdx}`}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-[#D1D5DB]"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
