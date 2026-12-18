import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { PROJECTS } from '../data/projects';

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isAboutActive = location.pathname === '/' || location.pathname === '/about';
  const isProjectsActive = location.pathname.startsWith('/projects');
  const isConclusionActive = location.pathname === '/conclusion';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#DCDCD6] bg-[#F6F6F3]/95 backdrop-blur-md'
          : 'border-b border-transparent bg-[#F6F6F3]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single concise wordmark */}
        <Link
          to="/"
          className="font-serif text-xl font-medium tracking-[-0.02em] text-[#141413] whitespace-nowrap shrink-0 transition-opacity hover:opacity-75"
        >
          Digital Portfolio
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-8 md:flex"
        >
          <Link
            to="/"
            className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              isAboutActive
                ? 'text-[#141413]'
                : 'text-[#5E5E59] hover:text-[#141413]'
            }`}
          >
            About Me
            {isAboutActive && (
              <span className="absolute right-0 -bottom-0.5 left-0 h-px bg-[#141413]" />
            )}
          </Link>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/projects"
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isProjectsActive
                    ? 'text-[#141413]'
                    : 'text-[#5E5E59] hover:text-[#141413]'
                }`}
              >
                Projects
                {isProjectsActive && (
                  <span className="absolute right-0 -bottom-0.5 left-0 h-px bg-[#141413]" />
                )}
              </Link>
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                aria-label="Mở danh sách 06 bài tập"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex h-7 w-7 items-center justify-center text-[#5E5E59] transition-colors hover:text-[#141413]"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  role="menu"
                  className="absolute top-full left-1/2 mt-3 w-[360px] -translate-x-1/2 border border-[#DCDCD6] bg-white p-2 shadow-[0_18px_40px_rgba(20,20,19,0.08)]"
                >
                  <div className="flex items-center justify-between border-b border-[#ECECE7] px-3 py-2 text-xs text-[#6C6C66]">
                    <span>Danh mục 06 bài tập</span>
                    <Link
                      to="/projects"
                      className="font-medium text-[#141413] hover:underline"
                    >
                      Xem tất cả
                    </Link>
                  </div>
                  <div className="py-1">
                    {PROJECTS.map((project) => {
                      const active = location.pathname === project.path;
                      return (
                        <Link
                          key={project.id}
                          to={project.path}
                          role="menuitem"
                          className={`group flex items-start gap-3 px-3 py-2.5 transition-colors ${
                            active
                              ? 'bg-[#F6F6F3] text-[#141413]'
                              : 'text-[#3F3F3C] hover:bg-[#F6F6F3] hover:text-[#141413]'
                          }`}
                        >
                          <span
                            className="mt-0.5 font-mono text-xs tabular-nums transition-colors"
                            style={{ color: project.accentColor }}
                          >
                            {project.number}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium leading-snug">
                              {project.chapterLabel}: {project.shortTitle}
                            </span>
                          </span>
                          <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9B9B94] opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/conclusion"
            className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              isConclusionActive
                ? 'text-[#141413]'
                : 'text-[#5E5E59] hover:text-[#141413]'
            }`}
          >
            Conclusion
            {isConclusionActive && (
              <span className="absolute right-0 -bottom-0.5 left-0 h-px bg-[#141413]" />
            )}
          </Link>
        </nav>

        {/* Zone 3: Single primary action (desktop) & menu trigger (mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/projects"
            className="hidden items-center gap-1.5 bg-[#141413] px-4 py-2 text-xs font-medium text-[#F6F6F3] whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8] md:inline-flex"
          >
            <span>Xem Projects</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center border border-[#DCDCD6] bg-white text-[#141413] transition-colors hover:bg-[#EFEFEA] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Điều hướng trên di động"
            className="border-b border-[#DCDCD6] bg-white md:hidden"
          >
            <div className="mx-auto max-h-[calc(100vh-4rem)] overflow-y-auto px-5 py-6">
              <div className="flex flex-col divide-y divide-[#ECECE7]">
                <Link
                  to="/"
                  className={`flex min-h-[48px] items-center justify-between text-base font-medium ${
                    isAboutActive ? 'text-[#141413]' : 'text-[#5E5E59]'
                  }`}
                >
                  <span>About Me</span>
                  {isAboutActive && (
                    <span className="text-xs font-normal text-[#6C6C66]">Trang hiện tại</span>
                  )}
                </Link>

                <div className="py-2">
                  <div className="flex min-h-[44px] items-center justify-between">
                    <Link
                      to="/projects"
                      className={`text-base font-medium ${
                        isProjectsActive ? 'text-[#141413]' : 'text-[#5E5E59]'
                      }`}
                    >
                      Projects
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileProjectsOpen((prev) => !prev)}
                      aria-expanded={mobileProjectsOpen}
                      className="flex h-10 w-10 items-center justify-center text-[#5E5E59]"
                      aria-label="Ẩn hoặc hiện danh sách 06 bài tập"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileProjectsOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {mobileProjectsOpen && (
                    <div className="mt-1 mb-2 flex flex-col gap-0.5 border-t border-[#F0F0EC] pt-2 pl-2">
                      {PROJECTS.map((project) => {
                        const active = location.pathname === project.path;
                        return (
                          <Link
                            key={project.id}
                            to={project.path}
                            className={`flex min-h-[44px] items-center gap-3 px-2 py-2 text-sm transition-colors ${
                              active
                                ? 'bg-[#F6F6F3] font-medium text-[#141413]'
                                : 'text-[#5E5E59] hover:bg-[#F6F6F3] hover:text-[#141413]'
                            }`}
                          >
                            <span
                              className="font-mono text-xs tabular-nums"
                              style={{ color: project.accentColor }}
                            >
                              {project.number}
                            </span>
                            <span className="leading-snug">
                              {project.chapterLabel}: {project.shortTitle}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                <Link
                  to="/conclusion"
                  className={`flex min-h-[48px] items-center justify-between text-base font-medium ${
                    isConclusionActive ? 'text-[#141413]' : 'text-[#5E5E59]'
                  }`}
                >
                  <span>Conclusion</span>
                  {isConclusionActive && (
                    <span className="text-xs font-normal text-[#6C6C66]">Trang hiện tại</span>
                  )}
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
