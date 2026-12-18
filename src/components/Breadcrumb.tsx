import { Fragment } from 'react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  accentColor?: string;
}

export default function Breadcrumb({ items, accentColor }: BreadcrumbProps) {
  return (
    <nav aria-label="Đường dẫn trang" className="text-xs text-[#6C6C66]">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <Fragment key={`${item.label}-${idx}`}>
              {idx > 0 && (
                <li aria-hidden="true" className="text-[#B3B3AB]">
                  /
                </li>
              )}
              <li>
                {item.to && !isLast ? (
                  <Link
                    to={item.to}
                    className="transition-colors hover:text-[#141413] hover:underline"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className="font-medium"
                    style={isLast && accentColor ? { color: accentColor } : { color: '#141413' }}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
