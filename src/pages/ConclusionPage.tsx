import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import Reveal from '../components/Reveal';
import { PROJECTS } from '../data/projects';

const SKILL_SLOTS = [
  {
    index: '01',
    title: 'Xếp tệp tin gọn gàng',
    placeholder:
      'Đặt tên rõ ràng, chia thư mục hợp lý và lưu trên Google Drive để tìm lại nhanh.',
  },
  {
    index: '02',
    title: 'Tìm và lọc thông tin chuẩn hơn',
    placeholder:
      'Chọn từ khóa sát hơn, kiểm tra lại nguồn trước khi dùng thay vì lấy kết quả đầu tiên.',
  },
  {
    index: '03',
    title: 'Viết Prompt và làm nhóm online',
    placeholder:
      'Nêu rõ yêu cầu khi dùng AI để kết quả sát ý hơn. Phối hợp chia việc và trao đổi trực tuyến gọn gàng.',
  },
  {
    index: '04',
    title: 'Dùng AI đúng chỗ trong chuyên ngành',
    placeholder:
      'AI hỗ trợ gợi ý ý tưởng và giảm việc lặp. Phần thẩm mỹ và trách nhiệm bài làm vẫn phải tự giữ.',
  },
];

const SELF_ASSESSMENT_ROWS = [
  {
    criterion: 'Mức độ hoàn thành',
    placeholder:
      'Đã gom và gắn đủ link kết quả cả 06 bài từ Chương 1 đến Chương 6 vào Portfolio.',
  },
  {
    criterion: 'Điểm làm ổn',
    placeholder:
      'Kiên trì làm từng bước, trình bày dễ nhìn và gắn được nội dung bài tập với ngành Thiết kế truyền thông thị giác.',
  },
  {
    criterion: 'Chỗ cần cải thiện',
    placeholder:
      'Cần chia thời gian sớm hơn để tránh dồn việc, viết báo cáo mạch lạc hơn và check kỹ thông tin AI đưa.',
  },
  {
    criterion: 'Hướng dùng tiếp',
    placeholder:
      'Giữ thói quen xếp file gọn, lọc tài liệu chuẩn và viết Prompt rõ cho các môn sau. Công nghệ chỉ giữ vai trò hỗ trợ.',
  },
];

export default function ConclusionPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-5 pt-8 pb-20 sm:px-8 sm:pt-10 lg:px-10 lg:pb-28">
      <Breadcrumb
        items={[
          { label: 'About Me', to: '/' },
          { label: 'Conclusion' },
        ]}
      />

      <motion.header
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 border-b border-[#DCDCD6] pb-12"
      >
        <p className="text-xs font-medium text-[#6C6C66]">
          Conclusion · Phần kết của Portfolio
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#141413]">
          Tổng kết hành trình học tập
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-[1.75] text-[#5E5E59]">
          Nhìn lại quá trình học môn Nhập môn Công nghệ số và AI qua 06 bài tập: những phần làm ổn,
          chỗ cần sửa và các thói quen giữ lại cho các học kỳ sau.
        </p>
      </motion.header>

      {/* 01. Tổng kết hành trình học tập */}
      <section className="py-14 lg:py-20">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#6C6C66] tabular-nums">01</p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#141413]">
                Tổng kết hành trình học tập
              </h2>
            </div>
            <div className="lg:col-span-8">
              <div className="border border-[#DCDCD6] bg-white p-7 sm:p-9">
                <p className="text-base leading-[1.85] text-[#3F3F3C]">
                  Ban đầu môn Nhập môn Công nghệ số và ứng dụng trí tuệ nhân tạo trông như chỉ gói
                  gọn trong vài thao tác máy tính và cách dùng AI cơ bản. Khi đi lần lượt từ xếp tệp
                  tin, tìm tài liệu, viết Prompt, làm nhóm online đến tìm hiểu AI trong ngành Thiết
                  kế truyền thông thị giác, các phần nối với nhau khá rõ ràng.
                </p>
                <p className="mt-4 text-base leading-[1.85] text-[#4E4E4A]">
                  Thay đổi rõ nhất là thói quen làm việc đỡ ẩu hơn trước: lưu bài ngăn nắp, nêu yêu
                  cầu rõ và tự kiểm tra lại thông tin trước khi dùng. Khối lượng từng bài vừa phải
                  nhưng đủ để tạo nếp làm việc lâu dài.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 02. Kiến thức và kỹ năng đạt được */}
      <section className="border-t border-[#DCDCD6] py-14 lg:py-20">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#6C6C66] tabular-nums">02</p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#141413]">
                Kiến thức và kỹ năng đạt được
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5E5E59]">
                Những điểm thực tế rút ra sau 06 bài tập.
              </p>
            </div>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-8">
              {SKILL_SLOTS.map((item) => (
                <div
                  key={item.index}
                  className="border-t border-[#141413]/20 pt-5"
                >
                  <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="mt-3 text-base font-medium text-[#141413]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.75] text-[#5E5E59]">
                    {item.placeholder}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 03. Trải nghiệm cá nhân */}
      <section className="border-t border-[#DCDCD6] py-14 lg:py-20">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#6C6C66] tabular-nums">03</p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#141413]">
                Trải nghiệm cá nhân
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
              <div className="border border-[#DCDCD6] bg-[#EFEFEA] p-7">
                <h3 className="text-sm font-semibold text-[#141413]">
                  Phần tâm đắc nhất
                </h3>
                <p className="mt-3 text-sm leading-[1.8] text-[#4E4E4A]">
                  Nổi bật nhất là bài tập Chương 5 với báo cáo và video về AI trong ngành Thiết kế
                  truyền thông thị giác, vì sát trực tiếp với chuyên ngành.
                </p>
              </div>
              <div className="border border-[#DCDCD6] bg-[#EFEFEA] p-7">
                <h3 className="text-sm font-semibold text-[#141413]">
                  Khó khăn và cách xử lý
                </h3>
                <p className="mt-3 text-sm leading-[1.8] text-[#4E4E4A]">
                  Vướng nhiều nhất ở bước nghĩ ý tưởng Prompt, xếp báo cáo, dựng video và gom link
                  cho gọn. Cách gỡ là chia nhỏ việc, sửa dần từng phần và trao đổi trong nhóm.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 04. Tự đánh giá */}
      <section className="border-t border-[#DCDCD6] py-14 lg:py-20">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#6C6C66] tabular-nums">04</p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#141413]">
                Tự đánh giá
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5E5E59]">
                Nhìn lại ngắn gọn phần đã làm ổn và phần cần tập thêm.
              </p>
            </div>
            <div className="divide-y divide-[#DCDCD6] border-y border-[#DCDCD6] lg:col-span-8">
              {SELF_ASSESSMENT_ROWS.map((row) => (
                <div
                  key={row.criterion}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <h3 className="text-sm font-medium text-[#141413] sm:col-span-4">
                    {row.criterion}
                  </h3>
                  <p className="text-sm leading-[1.7] text-[#5E5E59] sm:col-span-8">
                    {row.placeholder}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Liên kết đến 06 trang bài tập */}
      <section className="border-t border-[#DCDCD6] py-14 lg:py-20">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs text-[#6C6C66] tabular-nums">05</p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#141413]">
                Xem lại 06 trang bài tập
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141413] hover:text-[#1D4ED8]"
            >
              <span>Tổng quan Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 divide-y divide-[#DCDCD6] border-y border-[#DCDCD6]">
            {PROJECTS.map((project) => (
              <Link
                key={project.id}
                to={project.path}
                className="group flex flex-col justify-between gap-3 py-5 transition-colors hover:bg-[#EFEFEA]/60 sm:flex-row sm:items-center sm:px-3"
              >
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span
                    className="font-mono text-sm font-medium tabular-nums"
                    style={{ color: project.accentColor }}
                  >
                    {project.number}
                  </span>
                  <div>
                    <span className="text-xs text-[#6C6C66]">
                      Project {project.number} · {project.chapterLabel}
                    </span>
                    <h3 className="mt-0.5 text-base font-medium text-[#141413] transition-colors group-hover:opacity-80">
                      {project.title}
                    </h3>
                  </div>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0"
                  style={{ color: project.accentColor }}
                >
                  <span>Mở bài tập</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Bottom navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DCDCD6] pt-8">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#5E5E59] transition-colors hover:text-[#141413]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Quay lại About Me</span>
        </Link>
        <Link
          to="/projects"
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#DCDCD6] bg-white px-5 py-2.5 text-sm font-medium text-[#141413] transition-colors hover:border-[#141413]"
        >
          <span>Quay lại Projects</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
