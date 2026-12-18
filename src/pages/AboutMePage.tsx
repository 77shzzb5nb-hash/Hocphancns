import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import EditorialImage from '../components/EditorialImage';
import { PROJECTS } from '../data/projects';

const LEARNING_GOALS = [
  {
    index: '01',
    title: 'Nắm vững nền tảng số',
    description:
      'Xếp tệp tin gọn gàng, biết tìm và lọc tài liệu cho chuẩn để học đỡ rối.',
  },
  {
    index: '02',
    title: 'Dùng AI hiệu quả',
    description:
      'Viết Prompt rõ ý, coi AI là công cụ gợi ý chứ không phụ thuộc hoàn toàn.',
  },
  {
    index: '03',
    title: 'Chủ động và trung thực',
    description:
      'Làm việc nhóm online ăn ý hơn, luôn check lại thông tin và giữ trung thực trong bài làm.',
  },
];

const DIRECTIONS = [
  {
    label: 'Lĩnh vực quan tâm',
    placeholder:
      'Minh họa, thiết kế đồ họa và kể chuyện bằng hình ảnh. Quan tâm thêm cách AI hỗ trợ bước phác ý tưởng và bố cục.',
  },
  {
    label: 'Mục tiêu ngắn hạn',
    placeholder:
      'Học tốt các môn hiện tại, luyện vẽ đều và giữ thói quen cất bài, xếp file gọn.',
  },
  {
    label: 'Mục tiêu dài hạn',
    placeholder:
      'Củng cố chuyên ngành vững hơn, làm thêm nhiều sản phẩm thực tế và dùng công nghệ chủ động, có trách nhiệm.',
  },
];

export default function AboutMePage() {
  return (
    <div>
      {/* Hero Split */}
      <section className="mx-auto max-w-[1240px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 lg:px-10 lg:pt-16 lg:pb-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-xs font-medium text-[#5E5E59]">
                About Me · Nhập môn Công nghệ số và ứng dụng AI
              </p>

              <h1 className="mt-6 font-serif text-[clamp(2.5rem,5vw,4.35rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#141413]">
                Hồ sơ học tập{' '}
                <span className="italic font-normal text-[#1D4ED8]">cá nhân</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#4E4E4A] sm:text-[17px]">
                Trịnh Ngọc San — lớp K18A, khoa Thiết kế truyền thông thị giác. Portfolio lưu toàn
                bộ quá trình học và 06 bài tập môn Nhập môn Công nghệ số và ứng dụng trí tuệ nhân tạo.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5 pt-4">
              <Link
                to="/projects"
                className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#141413] px-6 py-3 text-sm font-medium text-[#F6F6F3] transition-colors duration-200 hover:bg-[#1D4ED8]"
              >
                <span>Khám phá Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/conclusion"
                className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#141413] pb-0.5 text-sm font-medium text-[#141413] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <span>Xem trang Conclusion</span>
              </Link>
            </div>
          </motion.div>

          {/* Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <figure className="group flex flex-col border border-[#DCDCD6] bg-white p-3 sm:p-4">
              <div className="relative overflow-hidden bg-[#EFEFEA] aspect-[16/11] sm:aspect-[4/3]">
                <EditorialImage
                  src="/assets/aistudio/IMG_2344_4a6793b2.jpeg"
                  alt="Ảnh chân dung cá nhân của Trịnh Ngọc San"
                  aspectClassName="h-full w-full"
                  fallbackLabel="Ảnh chân dung cá nhân · Trịnh Ngọc San"
                  objectPositionClassName="object-[52%_35%]"
                  imgClassName="group-hover:scale-[1.025]"
                />
              </div>

              <figcaption className="flex items-center justify-between px-1 pt-3.5 pb-1 text-xs text-[#6C6C66]">
                <span className="font-medium text-[#141413]">Trịnh Ngọc San</span>
                <span className="font-mono tabular-nums">K18A · INF2501_9</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Full-width Metadata Strip */}
        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-[#DCDCD6] py-6 md:grid-cols-4">
          <div>
            <p className="text-xs text-[#6C6C66]">Sinh viên</p>
            <p className="mt-1.5 text-sm font-medium text-[#141413]">Trịnh Ngọc San</p>
          </div>
          <div>
            <p className="text-xs text-[#6C6C66]">Lớp</p>
            <p className="mt-1.5 text-sm font-medium text-[#141413]">K18A</p>
          </div>
          <div>
            <p className="text-xs text-[#6C6C66]">Lớp tín chỉ</p>
            <p className="mt-1.5 font-mono text-sm font-medium text-[#141413] tabular-nums">
              INF2501_9
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6C6C66]">Khoa</p>
            <p className="mt-1.5 text-sm font-medium text-[#141413]">
              Thiết kế truyền thông thị giác
            </p>
          </div>
        </div>
      </section>

      {/* Giới thiệu bản thân */}
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#6C6C66] tabular-nums">01</p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#141413] sm:text-4xl">
                Giới thiệu bản thân
              </h2>
            </div>

            <div className="space-y-6 lg:col-span-8">
              <div className="border-t border-[#DCDCD6] pt-6">
                <p className="text-base leading-[1.8] text-[#4E4E4A] sm:text-[17px]">
                  Trịnh Ngọc San, sinh ngày 14/08/2008, lớp K18A, khoa Thiết kế truyền thông thị
                  giác (lớp tín chỉ INF2501_9). Portfolio dùng để tổng hợp các bài đã học và làm
                  trong kỳ.
                </p>
              </div>
              <div className="border-t border-[#ECECE7] pt-6">
                <p className="text-base leading-[1.8] text-[#5E5E59]">
                  Sở thích chính là nghe nhạc và vẽ. Hai thói quen giúp xả hơi sau giờ học và giữ
                  được mắt quan sát hình ảnh.
                </p>
              </div>

              <div className="grid gap-6 border-t border-[#ECECE7] pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[#6C6C66]">Ngày sinh</p>
                  <p className="mt-1 text-sm font-medium text-[#141413] tabular-nums">
                    14/08/2008
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6C6C66]">Sở thích</p>
                  <p className="mt-1 text-sm font-medium text-[#141413]">
                    Nghe nhạc và vẽ
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6C6C66]">Khoa</p>
                  <p className="mt-1 text-sm font-medium text-[#141413]">
                    Thiết kế truyền thông thị giác
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6C6C66]">Liên hệ học tập</p>
                  <a
                    href="mailto:Santrinh614@gmail.com"
                    className="mt-1 inline-block text-sm font-medium text-[#141413] underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:underline"
                  >
                    Santrinh614@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Mục tiêu học tập */}
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-t border-[#DCDCD6] pt-12 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs text-[#6C6C66] tabular-nums">02</p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#141413] sm:text-4xl">
                Mục tiêu học tập
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#5E5E59]">
              Các mục tiêu ngắn gọn, thực tế trong học phần.
            </p>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {LEARNING_GOALS.map((goal) => (
              <div
                key={goal.index}
                className="flex flex-col border-t border-[#141413]/20 pt-6"
              >
                <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                  {goal.index}
                </span>
                <h3 className="mt-4 text-lg font-medium tracking-[-0.01em] text-[#141413]">
                  {goal.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-[#5E5E59]">
                  {goal.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Định hướng cá nhân */}
      <section className="border-y border-[#DCDCD6] bg-[#EFEFEA]">
        <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-[#6C6C66] tabular-nums">03</p>
                <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#141413] sm:text-4xl">
                  Định hướng cá nhân
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5E5E59]">
                  Tập trung nắm chắc Thiết kế truyền thông thị giác, kết hợp công cụ số hợp lý.
                </p>
              </div>

              <div className="divide-y divide-[#D4D4CC] lg:col-span-8">
                {DIRECTIONS.map((item) => (
                  <div
                    key={item.label}
                    className="grid gap-3 py-6 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-6"
                  >
                    <h3 className="text-sm font-semibold text-[#141413] sm:col-span-4">
                      {item.label}
                    </h3>
                    <p className="text-sm leading-[1.75] text-[#4E4E4A] sm:col-span-8">
                      {item.placeholder}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Xem trước 06 Dự án + CTA dẫn đến Projects */}
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#6C6C66]">
                Hệ thống bài tập · 06 chương
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#141413] sm:text-4xl">
                Tổng quan các dự án
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 self-start bg-[#141413] px-5 py-2.5 text-sm font-medium text-[#F6F6F3] transition-colors hover:bg-[#1D4ED8] md:self-auto"
            >
              <span>Mở trang Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <Link
                key={project.id}
                to={project.path}
                className="group block border-b border-[#DCDCD6] pb-5 transition-colors hover:border-[#141413]"
              >
                <div className="overflow-hidden">
                  <EditorialImage
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    accentColor={project.accentColor}
                    fallbackLabel={`Project ${project.number} · ${project.chapterLabel}`}
                    aspectClassName="aspect-[4/3]"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span
                    className="font-mono text-xs tabular-nums"
                    style={{ color: project.accentColor }}
                  >
                    Project {project.number} · {project.chapterLabel}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#85857D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#141413]" />
                </div>
                <h3 className="mt-2 text-base font-medium leading-snug text-[#141413]">
                  {project.shortTitle}
                </h3>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
