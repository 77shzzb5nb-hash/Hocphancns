import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Film,
  Folder,
  Grid,
  Image as ImageIcon,
  LayoutTemplate,
} from 'lucide-react';
import Breadcrumb from './Breadcrumb';
import EditorialImage from './EditorialImage';
import Reveal from './Reveal';
import { ProjectItem, getProjectByIndex } from '../data/projects';

interface ProjectDetailLayoutProps {
  project: ProjectItem;
  index: number;
  hideHeroImage?: boolean;
  hideObjective?: boolean;
  hideProcess?: boolean;
  hideAttachments?: boolean;
  hideTools?: boolean;
}

function getAttachmentIcon(typeLabel: string) {
  if (typeLabel === 'Video') return Film;
  if (typeLabel === 'Tài liệu') return FileText;
  return ImageIcon;
}

function formatSectionIndex(num: number): string {
  return String(num).padStart(2, '0');
}

export default function ProjectDetailLayout({
  project,
  index,
  hideHeroImage = false,
  hideObjective = false,
  hideProcess = false,
  hideAttachments = false,
  hideTools = false,
}: ProjectDetailLayoutProps) {
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const prevProject = getProjectByIndex(index - 1);
  const nextProject = getProjectByIndex(index + 1);
  const isLastProject = index === 5;
  const resultLinks =
    project.resultLinks ?? (project.resultLink ? [project.resultLink] : []);

  let sectionCounter = 0;
  const objectiveNumber = !hideObjective ? formatSectionIndex(++sectionCounter) : null;
  const processNumber = !hideProcess ? formatSectionIndex(++sectionCounter) : null;
  const showcaseNumber = formatSectionIndex(++sectionCounter);
  const attachmentsNumber = !hideAttachments ? formatSectionIndex(++sectionCounter) : null;
  const toolsNumber = !hideTools ? formatSectionIndex(++sectionCounter) : null;

  const handleCopyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      window.setTimeout(() => {
        setCopiedUrl((current) => (current === url ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted environments
    }
  };

  return (
    <article className="pb-20 lg:pb-28">
      {/* Subtle chapter accent line at top of content */}
      <div
        className="h-[2px] w-full"
        style={{ backgroundColor: project.accentColor }}
      />

      <div className="mx-auto max-w-[1240px] px-5 pt-8 sm:px-8 sm:pt-10 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumb
            accentColor={project.accentColor}
            items={[
              { label: 'About Me', to: '/' },
              { label: 'Projects', to: '/projects' },
              { label: `Project ${project.number}` },
            ]}
          />

          <Link
            to="/projects"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#5E5E59] transition-colors hover:text-[#141413]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Quay lại Projects</span>
          </Link>
        </div>

        {/* 1. Khu vực tiêu đề và hình ảnh đại diện */}
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8"
        >
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium">
              <span
                className="font-mono tabular-nums"
                style={{ color: project.accentColor }}
              >
                Project {project.number}
              </span>
              <span aria-hidden="true" className="text-[#C2C2BA]">
                ·
              </span>
              <span className="text-[#5E5E59]">{project.chapterLabel}</span>
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.1rem,4.2vw,3.5rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#141413]">
              {project.title}
            </h1>
          </div>

          {!hideHeroImage && (
            <>
              <div className="mt-10 overflow-hidden border border-[#DCDCD6] bg-white">
                <EditorialImage
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  accentColor={project.accentColor}
                  fallbackLabel={`Hình ảnh đại diện · Project ${project.number}`}
                  aspectClassName="aspect-[16/9]"
                />
              </div>
              <p className="mt-3 text-xs text-[#6C6C66]">
                Ảnh minh họa đại diện cho {project.chapterLabel}. Có thể thay thế bằng hình ảnh sản phẩm thực tế.
              </p>
            </>
          )}
        </motion.header>

        {/* 2. Khu vực mục tiêu bài tập */}
        {!hideObjective && (
          <section className="mt-16 border-t border-[#DCDCD6] pt-14 lg:mt-20 lg:pt-16">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-4">
                  <p
                    className="font-mono text-xs tabular-nums"
                    style={{ color: project.accentColor }}
                  >
                    {objectiveNumber}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#141413]">
                    Mục tiêu bài tập
                  </h2>
                </div>

                <div className="lg:col-span-8">
                  <div
                    className="border border-[#DCDCD6] p-7 sm:p-9"
                    style={{ backgroundColor: project.accentSoftBg }}
                  >
                    <p className="text-base leading-[1.85] text-[#2A2A27]">
                      {project.objectivePlaceholder}
                    </p>
                    <div className="mt-6 grid gap-3 border-t border-[#DCDCD6]/80 pt-5 text-sm text-[#5E5E59] sm:grid-cols-2">
                      <p>[Yêu cầu trọng tâm 01]</p>
                      <p>[Yêu cầu trọng tâm 02]</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        )}

        {/* 3. Khu vực quá trình thực hiện */}
        {!hideProcess && (
          <section className="mt-16 border-t border-[#DCDCD6] pt-14 lg:mt-20 lg:pt-16">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-4">
                  <p
                    className="font-mono text-xs tabular-nums"
                    style={{ color: project.accentColor }}
                  >
                    {processNumber}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#141413]">
                    Quá trình thực hiện
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E5E59]">
                    Phân chia các bước thực hiện để người xem dễ theo dõi tư duy và tiến độ làm bài.
                  </p>
                </div>

                <div className="divide-y divide-[#DCDCD6] border-y border-[#DCDCD6] lg:col-span-8">
                  {project.processSteps.map((step) => (
                    <div
                      key={step.index}
                      className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                    >
                      <div className="flex items-baseline gap-3 sm:col-span-5">
                        <span
                          className="font-mono text-xs font-medium tabular-nums"
                          style={{ color: project.accentColor }}
                        >
                          {step.index}
                        </span>
                        <h3 className="text-base font-medium text-[#141413]">
                          {step.label}
                        </h3>
                      </div>
                      <p className="text-sm leading-[1.75] text-[#5E5E59] sm:col-span-7">
                        {step.placeholder}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>
        )}

        {/* 4. Khu vực trưng bày sản phẩm */}
        <section className="mt-16 border-t border-[#DCDCD6] pt-14 lg:mt-20 lg:pt-16">
          <Reveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p
                  className="font-mono text-xs tabular-nums"
                  style={{ color: project.accentColor }}
                >
                  {showcaseNumber}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#141413]">
                  Trưng bày sản phẩm
                </h2>
              </div>
              <span className="text-xs text-[#6C6C66]">
                {resultLinks.length > 0
                  ? resultLinks.length > 1
                    ? `${String(resultLinks.length).padStart(2, '0')} liên kết kết quả bài tập`
                    : 'Tài liệu kết quả bài tập'
                  : 'Khung trình bày kết quả chính'}
              </span>
            </div>

            {resultLinks.length > 0 ? (
              <div className="mt-8 space-y-6">
                {resultLinks.map((item) => {
                  const isFolder =
                    item.kind === 'folder' || item.url.includes('/folders/');
                  const isVideo =
                    item.kind === 'video' || Boolean(item.embedUrl);
                  const isCopied = copiedUrl === item.url;

                  return (
                    <div
                      key={item.url}
                      className="overflow-hidden border border-[#DCDCD6] bg-white"
                    >
                      {item.embedUrl && (
                        <div className="relative aspect-video w-full border-b border-[#DCDCD6] bg-[#141413]">
                          <iframe
                            src={item.embedUrl}
                            title={item.title ?? project.title}
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                          />
                        </div>
                      )}

                      <div className="p-7 sm:p-10">
                        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                          <div className="flex items-start gap-5">
                            <span
                              className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#DCDCD6]"
                              style={{
                                color: project.accentColor,
                                backgroundColor: project.accentSoftBg,
                              }}
                            >
                              {isVideo ? (
                                <Film className="h-6 w-6" strokeWidth={1.5} />
                              ) : isFolder ? (
                                <Folder className="h-6 w-6" strokeWidth={1.5} />
                              ) : (
                                <FileText className="h-6 w-6" strokeWidth={1.5} />
                              )}
                            </span>

                            <div className="min-w-0">
                              <p className="font-mono text-xs text-[#6C6C66]">
                                {item.sourceLabel}
                              </p>
                              <h3 className="mt-2 font-serif text-2xl font-medium leading-snug tracking-[-0.015em] text-[#141413]">
                                {item.title ?? project.title}
                              </h3>
                              <p className="mt-3 max-w-2xl text-sm leading-[1.8] text-[#5E5E59]">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 shrink-0 lg:flex-col lg:items-stretch">
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[46px] items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-opacity hover:opacity-90"
                              style={{ backgroundColor: project.accentColor }}
                            >
                              <span>{item.label}</span>
                              <ExternalLink className="h-4 w-4" />
                            </a>

                            <button
                              type="button"
                              onClick={() => handleCopyLink(item.url)}
                              className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#DCDCD6] bg-[#F6F6F3] px-5 py-2.5 text-sm font-medium text-[#141413] whitespace-nowrap transition-colors hover:border-[#141413] hover:bg-white"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="h-4 w-4 text-[#0F766E]" />
                                  <span>Đã sao chép</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-4 w-4 text-[#5E5E59]" />
                                  <span>Sao chép liên kết</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>

                        <div className="mt-8 border-t border-[#ECECE7] pt-5">
                          <p className="text-xs text-[#6C6C66]">
                            {isVideo ? 'Đường dẫn video' : 'Đường dẫn tài liệu'}
                          </p>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1.5 block break-all font-mono text-xs text-[#4E4E4A] underline-offset-4 transition-colors hover:text-[#141413] hover:underline"
                          >
                            {item.url}
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-8 flex min-h-[300px] flex-col items-center justify-center border border-dashed border-[#BFC0B6] bg-white p-8 text-center sm:min-h-[360px] sm:p-14">
                <span
                  className="flex h-14 w-14 items-center justify-center border border-[#DCDCD6]"
                  style={{
                    color: project.accentColor,
                    backgroundColor: project.accentSoftBg,
                  }}
                >
                  <LayoutTemplate className="h-6 w-6" strokeWidth={1.4} />
                </span>
                <h3 className="mt-6 text-lg font-medium text-[#141413]">
                  Không gian trưng bày sản phẩm · Project {project.number}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-[1.8] text-[#5E5E59]">
                  {project.showcasePlaceholder}
                </p>
                <p className="mt-5 font-mono text-xs text-[#6C6C66]">
                  Gợi ý định dạng: Ảnh chụp màn hình · Slide · Poster · Đường dẫn nhúng
                </p>
              </div>
            )}
          </Reveal>
        </section>

        {/* 5. Khu vực hình ảnh, video hoặc tài liệu đính kèm */}
        {!hideAttachments && (
          <section className="mt-16 border-t border-[#DCDCD6] pt-14 lg:mt-20 lg:pt-16">
            <Reveal>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p
                    className="font-mono text-xs tabular-nums"
                    style={{ color: project.accentColor }}
                  >
                    {attachmentsNumber}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#141413]">
                    Hình ảnh, video và tài liệu đính kèm
                  </h2>
                </div>
                <span className="text-xs text-[#6C6C66]">
                  03 ô nội dung đính kèm mẫu
                </span>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {project.attachments.map((attachment) => {
                  const Icon = getAttachmentIcon(attachment.typeLabel);
                  return (
                    <div
                      key={attachment.typeLabel}
                      className="flex flex-col justify-between border border-[#DCDCD6] bg-white p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#6C6C66]">
                          <span>{attachment.typeLabel}</span>
                          <span className="font-mono tabular-nums">
                            {attachment.ratioHint}
                          </span>
                        </div>

                        <div className="mt-5 flex aspect-[16/10] flex-col items-center justify-center gap-2 border border-dashed border-[#CECEC6] bg-[#F6F6F3] px-4 text-center">
                          <Icon
                            className="h-6 w-6"
                            strokeWidth={1.4}
                            style={{ color: project.accentColor }}
                          />
                          <span className="text-xs text-[#6C6C66]">
                            Khu vực thêm {attachment.typeLabel.toLowerCase()}
                          </span>
                        </div>

                        <h3 className="mt-5 text-sm font-medium text-[#141413]">
                          {attachment.titlePlaceholder}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#5E5E59]">
                          {attachment.descriptionPlaceholder}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </section>
        )}

        {/* 6. Khu vực công cụ sử dụng */}
        {!hideTools && (
          <section className="mt-16 border-t border-[#DCDCD6] pt-14 lg:mt-20 lg:pt-16">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-4">
                  <p
                    className="font-mono text-xs tabular-nums"
                    style={{ color: project.accentColor }}
                  >
                    {toolsNumber}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#141413]">
                    Công cụ sử dụng
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E5E59]">
                    Danh sách để điền các nền tảng, phần mềm hoặc công cụ AI đã hỗ trợ quá trình thực hiện bài tập.
                  </p>
                </div>

                <div className="divide-y divide-[#DCDCD6] border-y border-[#DCDCD6] lg:col-span-8">
                  {project.toolsPlaceholder.map((tool) => (
                    <div
                      key={tool.slot}
                      className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                    >
                      <span className="text-xs text-[#6C6C66] sm:col-span-3">
                        {tool.slot}
                      </span>
                      <span className="text-sm font-medium text-[#141413] sm:col-span-5">
                        {tool.namePlaceholder}
                      </span>
                      <span className="text-xs text-[#5E5E59] sm:col-span-4 sm:text-right">
                        {tool.rolePlaceholder}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>
        )}

        {/* 7. Điều hướng Previous Project / Back to Projects / Next Project */}
        <nav
          aria-label="Điều hướng giữa các bài tập"
          className="mt-20 border-t border-[#DCDCD6] pt-10"
        >
          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <Link
              to={prevProject.path}
              className="group flex flex-col gap-1 border border-[#DCDCD6] bg-white p-5 transition-colors hover:border-[#141413] md:col-span-5"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[#6C6C66]">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
                <span>Previous Project</span>
              </span>
              <span className="mt-1 text-sm font-medium text-[#141413]">
                Project {prevProject.number}: {prevProject.shortTitle}
              </span>
            </Link>

            <div className="flex justify-center md:col-span-2">
              <Link
                to="/projects"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#DCDCD6] bg-[#EFEFEA] px-4 py-2.5 text-xs font-medium text-[#141413] whitespace-nowrap transition-colors hover:border-[#141413] hover:bg-white md:w-auto"
              >
                <Grid className="h-3.5 w-3.5" />
                <span>Projects</span>
              </Link>
            </div>

            <Link
              to={nextProject.path}
              className="group flex flex-col items-end gap-1 border border-[#DCDCD6] bg-white p-5 text-right transition-colors hover:border-[#141413] md:col-span-5"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[#6C6C66]">
                <span>Next Project</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1 text-sm font-medium text-[#141413]">
                Project {nextProject.number}: {nextProject.shortTitle}
              </span>
            </Link>
          </div>

          {isLastProject && (
            <div className="mt-8 flex flex-col items-start justify-between gap-4 border border-[#DCDCD6] bg-[#EFEFEA] px-6 py-5 sm:flex-row sm:items-center">
              <p className="text-sm text-[#4E4E4A]">
                Đây là bài tập cuối cùng (Project 06). Phần tổng kết nằm ở trang Conclusion.
              </p>
              <Link
                to="/conclusion"
                className="inline-flex min-h-[42px] items-center gap-2 bg-[#141413] px-5 py-2 text-sm font-medium text-[#F6F6F3] whitespace-nowrap shrink-0 transition-colors hover:bg-[#155E75]"
              >
                <span>Đi tới Conclusion</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </nav>
      </div>
    </article>
  );
}
