import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clapperboard, Film, Play, X } from 'lucide-react';
import { VIDEO_PROJECTS, type VideoProject } from '../../data/projects';
import { isConfiguredEmbedId } from '../../utils/links';
import { SectionShell } from '../ui/SectionShell';

function getEmbedUrl(provider: VideoProject['provider'], embedId: string): string {
  if (provider === 'youtube') {
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(embedId)}?autoplay=1&rel=0`;
  }
  return `https://player.vimeo.com/video/${encodeURIComponent(embedId)}?autoplay=1`;
}

function VideoCard({ video, featured = false }: { video: VideoProject; featured?: boolean }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const validId = isConfiguredEmbedId(video.embedId);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`overflow-hidden rounded-3xl border border-white/10 bg-[#0D1016]/90 shadow-[0_24px_70px_rgba(0,0,0,0.65)] ${
        featured ? 'col-span-full' : ''
      }`}
    >
      {/* 16:9 Video Frame (Iframe mounts ONLY when clicked) */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-white/[0.08] bg-[#07090D]">
        {!isLoaded ? (
          <button
            type="button"
            onClick={() => setIsLoaded(true)}
            aria-label={`Load and play ${video.title}`}
            className="group relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#121722] via-[#0B0E14] to-[#06070A] p-6 text-center focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#E2B86B]"
          >
            {/* Subtle letterbox cinema lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-black/45"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-black/45"
            />

            {/* Top Left / Right Cinema Badges */}
            <div className="absolute top-8 left-5 flex items-center gap-2 sm:left-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-black/60 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#E2B86B] uppercase backdrop-blur-md">
                {featured ? <Film className="h-3 w-3" /> : <Clapperboard className="h-3 w-3" />}
                <span>{featured ? 'Featured Showreel' : video.provider}</span>
              </span>
            </div>

            <div className="absolute top-8 right-5 sm:right-7">
              <span className="rounded-full border border-white/12 bg-black/60 px-3 py-1 font-mono text-[10px] tracking-wider text-[#9CA3AF]">
                {video.duration}
              </span>
            </div>

            {/* Center Play Button */}
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#E2B86B]/45 bg-[#E2B86B]/15 text-[#E2B86B] shadow-[0_0_40px_rgba(226,184,107,0.2)] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#E2B86B] group-hover:text-[#07080A] sm:h-20 sm:w-20">
              <Play className="ml-1 h-7 w-7 fill-current" />
            </span>

            <p className="mt-5 font-mono text-[11px] tracking-[0.18em] text-[#D1D5DB] uppercase">
              Click to Load {video.provider === 'youtube' ? 'YouTube' : 'Vimeo'} Player
            </p>
          </button>
        ) : validId ? (
          <div className="relative h-full w-full">
            <iframe
              src={getEmbedUrl(video.provider, video.embedId)}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
            <button
              type="button"
              onClick={() => setIsLoaded(false)}
              aria-label={`Unload ${video.title} player`}
              className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition-colors hover:bg-black"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#090B10] p-6 text-center">
            <p className="font-display text-lg font-semibold text-[#F3F4F6]">
              Embed ID Not Configured Yet
            </p>
            <p className="mt-2 max-w-md text-sm text-[#9CA3AF]">
              Replace <code className="font-mono text-[#E2B86B]">{video.embedId}</code> in{' '}
              <code className="font-mono text-[#D1D5DB]">src/data/projects.ts</code> with a real{' '}
              {video.provider === 'youtube' ? 'YouTube' : 'Vimeo'} video ID to stream it here.
            </p>
            <button
              type="button"
              onClick={() => setIsLoaded(false)}
              className="mt-5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-[#D1D5DB] hover:border-white/30"
            >
              Reset Poster
            </button>
          </div>
        )}
      </div>

      {/* Video Details */}
      <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-7">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#E2B86B] uppercase">
              {video.role}
            </span>
            <span aria-hidden="true" className="text-[#4B5563]">
              •
            </span>
            <span className="font-mono text-[11px] text-[#9CA3AF] uppercase">
              {video.provider}
            </span>
          </div>

          <h3 className="mt-2 font-display text-xl font-bold text-[#F3F4F6] sm:text-2xl">
            {video.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">{video.description}</p>
        </div>

        {!isLoaded && (
          <button
            type="button"
            onClick={() => setIsLoaded(true)}
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#F3F4F6] transition-colors hover:border-[#E2B86B]/50 hover:text-[#E2B86B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Play Video</span>
          </button>
        )}
      </div>
    </motion.article>
  );
}

export function VideoSection() {
  const showreel = VIDEO_PROJECTS.find((v) => v.isShowreel) ?? VIDEO_PROJECTS[0];
  const otherVideos = VIDEO_PROJECTS.filter((v) => v.id !== showreel?.id);

  return (
    <SectionShell
      id="video"
      kicker="05 / Motion & Edit"
      title="Video"
      subtitle="[PLACEHOLDER: Featured showreel and curated video edits. Players remain dormant until clicked for smooth performance.]"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {showreel && <VideoCard video={showreel} featured />}
        {otherVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </SectionShell>
  );
}
