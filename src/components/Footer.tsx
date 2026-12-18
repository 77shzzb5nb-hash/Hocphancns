import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';

export default function Footer() {
  return (
    <footer className="border-t border-[#DCDCD6] bg-[#EFEFEA]">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-serif text-2xl font-medium tracking-[-0.02em] text-[#141413]"
            >
              Digital Portfolio
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5E5E59]">
              Học phần: Nhập môn Công nghệ số và ứng dụng trí tuệ nhân tạo.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#6C6C66]">
              Trịnh Ngọc San · Lớp K18A · Lớp tín chỉ: INF2501_9
              <br />
              Khoa Thiết kế truyền thông thị giác
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#141413]">
              Điều hướng
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-[#5E5E59] transition-colors hover:text-[#141413]"
                >
                  About Me
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="text-[#5E5E59] transition-colors hover:text-[#141413]"
                >
                  Projects (06 bài tập)
                </Link>
              </li>
              <li>
                <Link
                  to="/conclusion"
                  className="text-[#5E5E59] transition-colors hover:text-[#141413]"
                >
                  Conclusion
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#141413]">
              Các dự án học phần
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <Link
                    to={project.path}
                    className="group inline-flex items-baseline gap-2.5 text-[#5E5E59] transition-colors hover:text-[#141413]"
                  >
                    <span
                      className="font-mono text-xs tabular-nums"
                      style={{ color: project.accentColor }}
                    >
                      {project.number}
                    </span>
                    <span className="transition-colors group-hover:underline">
                      {project.chapterLabel}: {project.shortTitle}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#DCDCD6] pt-6 text-xs text-[#6C6C66] sm:flex-row sm:items-center sm:justify-between">
          <span>
            Portfolio cá nhân · Năm học 2026–2027 / Học kỳ 1
          </span>
          <a
            href="mailto:Santrinh614@gmail.com"
            className="transition-colors hover:text-[#141413] hover:underline"
          >
            Santrinh614@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
