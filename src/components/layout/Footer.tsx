import { ArrowUp } from 'lucide-react';
import { PROFILE_DATA } from '../../data/profile';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#07080A]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold tracking-wider text-[#F3F4F6] uppercase">
            {PROFILE_DATA.nameDisplay}
          </p>
          <p className="mt-1 text-xs text-[#6B7280]">
            Harris Devan · {PROFILE_DATA.locationPlaceholder}
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-medium tracking-wider text-[#D1D5DB] uppercase transition-colors hover:border-[#E2B86B]/50 hover:text-[#E2B86B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
