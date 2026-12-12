import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Figma, Layers, LayoutGrid } from 'lucide-react';
import { UIUX_PROJECTS, type UiUxProject } from '../../data/projects';
import { isConfiguredUrl } from '../../utils/links';
import { ProjectImage } from '../ui/ProjectImage';
import { SectionShell } from '../ui/SectionShell';

function WireframeBlueprint({ title }: { title: string }) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#080B10] p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-dashed border-white/15 pb-3">
        <div className="h-3 w-28 rounded border border-dashed border-[#E2B86B]/45 bg-[#E2B86B]/10" />
        <div className="flex gap-2">
          <div className="h-3 w-12 rounded border border-dashed border-white/20" />
          <div className="h-3 w-12 rounded border border-dashed border-white/20" />
        </div>
      </div>

      <div className="my-4 grid flex-1 grid-cols-12 gap-3">
        <div className="col-span-4 flex flex-col gap-2 rounded-xl border border-dashed border-white/15 p-3">
          <div className="h-2.5 w-3/4 rounded bg-white/10" />
          <div className="h-2 w-full rounded bg-white/[0.06]" />
          <div className="h-2 w-5/6 rounded bg-white/[0.06]" />
          <div className="mt-auto h-7 w-full rounded-lg border border-dashed border-[#E2B86B]/40" />
        </div>
        <div className="col-span-8 flex flex-col gap-3 rounded-xl border border-dashed border-white/15 p-3">
          <div className="h-20 w-full rounded-lg border border-dashed border-white/15 bg-white/[0.02]" />
          <div className="grid grid-cols-2 gap-2.5">
            <div className="h-14 rounded-lg border border-dashed border-white/12" />
            <div className="h-14 rounded-lg border border-dashed border-white/12" />
          </div>
        </div>
      </div>

      <p className="font-mono text-[10px] tracking-[0.16em] text-[#6B7280] uppercase">
        Wireframe Schematic — {title}
      </p>
    </div>
  );
}

function UiUxStudyCard({ project, index }: { project: UiUxProject; index: number }) {
  const [viewMode, setViewMode] = useState<'preview' | 'wireframe'>('preview');
  const hasPrototype = isConfiguredUrl(project.prototypeUrl);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-3xl border border-white/10 bg-[#0D1016]/90 shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
    >
      <div className="grid lg:grid-cols-12">
        {/* Visual Preview / Wireframe Switcher */}
        <div className="flex flex-col border-b border-white/[0.08] bg-[#080A0F] lg:col-span-6 lg:border-r lg:border-b-0">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3">
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#9CA3AF] uppercase">
              {project.type}
            </span>

            <div
              role="tablist"
              aria-label={`View mode for ${project.title}`}
              className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-0.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'preview'}
                onClick={() => setViewMode('preview')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                  viewMode === 'preview'
                    ? 'bg-[#E2B86B] text-[#07080A] font-medium'
                    : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                <Layers className="h-3 w-3" />
                <span>Interface</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'wireframe'}
                onClick={() => setViewMode('wireframe')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                  viewMode === 'wireframe'
                    ? 'bg-[#E2B86B] text-[#07080A] font-medium'
                    : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                <LayoutGrid className="h-3 w-3" />
                <span>Wireframe</span>
              </button>
            </div>
          </div>

          <div className="relative aspect-[16/10] w-full flex-1">
            {viewMode === 'preview' ? (
              <ProjectImage
                src={project.previewImage}
                alt={`${project.title} UI preview`}
                className="h-full w-full object-cover"
                fallbackLabel="UI Interface Preview"
                fallbackHint="Add UI screen in public/images/projects/uiux/ and update src/data/projects.ts"
              />
            ) : (
              <WireframeBlueprint title={project.title} />
            )}
          </div>
        </div>

        {/* Process, Tools, Description & Prototype Link */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#F3F4F6]">{project.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
              {project.description}
            </p>

            {/* Design Process Steps */}
            <div className="mt-6">
              <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#6B7280] uppercase">
                Design Process
              </p>
              <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {project.processSteps.map((step, sIdx) => (
                  <li
                    key={`${project.id}-step-${sIdx}`}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3"
                  >
                    <span className="font-mono text-[10px] text-[#E2B86B]">
                      {String(sIdx + 1).padStart(2, '0')}
                    </span>
                    <p className="mt-1 text-xs font-medium text-[#E5E7EB]">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Tools */}
            <div className="mt-6">
              <p className="mb-2.5 font-mono text-[10px] tracking-[0.2em] text-[#6B7280] uppercase">
                Tools
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool, tIdx) => (
                  <span
                    key={`${project.id}-tool-${tIdx}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-[#D1D5DB]"
                  >
                    <Figma className="h-3 w-3 text-[#E2B86B]" />
                    <span>{tool}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 border-t border-white/[0.06] pt-5">
            {hasPrototype ? (
              <a
                href={project.prototypeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#E2B86B] px-5 py-2.5 text-xs font-semibold text-[#07080A] transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
              >
                <span>Open Interactive Prototype</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center rounded-full border border-dashed border-white/15 bg-white/[0.02] px-4 py-2 font-mono text-[11px] text-[#6B7280]">
                Prototype Link: Add Figma/Prototype URL in src/data/projects.ts
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function UiUxSection() {
  return (
    <SectionShell
      id="uiux-design"
      kicker="06 / Product Design"
      title="UI/UX Design"
      subtitle="[PLACEHOLDER: User flows, structural wireframes, visual systems, and interactive prototypes.]"
    >
      <div className="space-y-8">
        {UIUX_PROJECTS.map((project, idx) => (
          <UiUxStudyCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </SectionShell>
  );
}
