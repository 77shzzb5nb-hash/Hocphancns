import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import EditorialImage from '../components/EditorialImage';
import Reveal from '../components/Reveal';
import { PROJECTS } from '../data/projects';

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-5 pt-8 pb-20 sm:px-8 sm:pt-10 lg:px-10 lg:pb-28">
      <Breadcrumb
        items={[
          { label: 'About Me', to: '/' },
          { label: 'Projects' },
        ]}
      />

      <motion.header
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 grid gap-6 border-b border-[#DCDCD6] pb-12 lg:grid-cols-12 lg:items-end"
      >
        <div className="lg:col-span-7">
          <p className="text-xs font-medium text-[#6C6C66]">
            Projects · 06 bài tập thực hành
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#141413]">
            Danh mục dự án học phần
          </h1>
        </div>
        <div className="lg:col-span-5">
          <p className="max-w-md text-sm leading-[1.75] text-[#5E5E59] lg:ml-auto">
            Tổng hợp đủ 06 bài tập môn Nhập môn Công nghệ số và ứng dụng trí tuệ nhân tạo, kèm link
            kết quả ở từng trang chi tiết.
          </p>
        </div>
      </motion.header>

      {/* Gallery Grid of 06 Projects */}
      <section aria-label="Danh sách 06 dự án" className="mt-14">
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={(index % 3) * 0.06}>
              <article className="group flex h-full flex-col justify-between border border-[#DCDCD6] bg-white transition-colors duration-200 hover:border-[#141413]/40">
                <div>
                  <Link to={project.path} className="block overflow-hidden">
                    <EditorialImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      accentColor={project.accentColor}
                      fallbackLabel={`Project ${project.number} · ${project.chapterLabel}`}
                      aspectClassName="aspect-[4/3]"
                      imgClassName="group-hover:scale-[1.035]"
                    />
                  </Link>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className="font-mono font-medium tabular-nums"
                        style={{ color: project.accentColor }}
                      >
                        Project {project.number}
                      </span>
                      <span className="text-[#6C6C66]">{project.chapterLabel}</span>
                    </div>

                    <h2 className="mt-3 font-serif text-[22px] font-medium leading-[1.3] tracking-[-0.015em] text-[#141413]">
                      <Link
                        to={project.path}
                        className="transition-colors hover:opacity-75"
                      >
                        {project.title}
                      </Link>
                    </h2>

                    <p className="mt-3 text-sm leading-[1.7] text-[#5E5E59]">
                      {project.cardSummaryPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#ECECE7] px-6 py-4">
                  <span className="text-xs text-[#6C6C66]">
                    {project.resultLink || project.resultLinks?.length
                      ? 'Đã gắn kết quả'
                      : 'Đang cập nhật'}
                  </span>
                  <Link
                    to={project.path}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium transition-colors hover:opacity-75"
                    style={{ color: project.accentColor }}
                  >
                    <span>Xem chi tiết</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Next section bridge */}
      <Reveal className="mt-20">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-[#DCDCD6] pt-10 md:flex-row md:items-center">
          <div>
            <p className="text-xs text-[#6C6C66]">Bước tiếp theo trong Portfolio</p>
            <h2 className="mt-1 font-serif text-2xl font-medium tracking-[-0.015em] text-[#141413]">
              Chuyển đến trang Conclusion
            </h2>
          </div>
          <Link
            to="/conclusion"
            className="inline-flex min-h-[46px] items-center gap-2 bg-[#141413] px-6 py-3 text-sm font-medium text-[#F6F6F3] transition-colors hover:bg-[#1D4ED8]"
          >
            <span>Xem tổng kết</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
