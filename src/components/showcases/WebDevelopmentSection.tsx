import { motion } from 'framer-motion';
import { ExternalLink, Github, Globe, Lock } from 'lucide-react';
import { WEB_PROJECTS } from '../../data/projects';
import { isConfiguredUrl } from '../../utils/links';
import { ProjectImage } from '../ui/ProjectImage';
import { SectionShell } from '../ui/SectionShell';

export function WebDevelopmentSection() {
  return (
    <SectionShell
      id="web-development"
      kicker="04 / Web Engineering"
      title="Web Development"
      subtitle="[PLACEHOLDER: Interactive web platforms and editorial frontends framed inside desktop browser viewports.]"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {WEB_PROJECTS.map((project, idx) => {
          const hasLive = isConfiguredUrl(project.liveDemoUrl);
          const hasGithub = isConfiguredUrl(project.githubUrl);

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0D1016]/90 shadow-[0_24px_70px_rgba(0,0,0,0.65)] transition-colors hover:border-white/20"
            >
              {/* Browser Window Mockup Frame */}
              <div className="border-b border-white/[0.08] bg-[#0A0C11] px-4 py-3">
                <div className="flex items-center gap-3">
                  {/* Window Controls */}
                  <div aria-hidden="true" className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15 group-hover:bg-[#EF4444]/75 transition-colors" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15 group-hover:bg-[#E2B86B]/80 transition-colors" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15 group-hover:bg-[#10B981]/75 transition-colors" />
                  </div>

                  {/* Address Bar */}
                  <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/[0.07] bg-[#131722] px-3 py-1">
                    <Lock className="h-3 w-3 shrink-0 text-[#6B7280]" />
                    <span className="truncate font-mono text-[11px] text-[#9CA3AF]">
                      {project.domainLabel}
                    </span>
                  </div>

                  <Globe className="hidden h-3.5 w-3.5 shrink-0 text-[#6B7280] sm:block" />
                </div>
              </div>

              {/* Browser Viewport */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#080A0F]">
                <ProjectImage
                  src={project.previewImage}
                  alt={`${project.title} website preview`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  fallbackLabel="Browser Viewport Preview"
                  fallbackHint="Add screenshot in public/images/projects/websites/ and update src/data/projects.ts"
                />
              </div>

              {/* Project Metadata */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F3F4F6] sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech, tIdx) => (
                      <span
                        key={`${project.id}-tech-${tIdx}`}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#D1D5DB]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.06] pt-5">
                  {hasLive ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E2B86B] px-4 py-2 text-xs font-semibold text-[#07080A] transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/15 bg-white/[0.02] px-3.5 py-1.5 font-mono text-[11px] text-[#6B7280]">
                      Live Demo: Add URL in projects.ts
                    </span>
                  )}

                  {hasGithub ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#F3F4F6] transition-colors hover:border-white/30 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/15 bg-white/[0.02] px-3.5 py-1.5 font-mono text-[11px] text-[#6B7280]">
                      <Github className="h-3 w-3" />
                      <span>GitHub: Add URL in projects.ts</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </SectionShell>
  );
}
