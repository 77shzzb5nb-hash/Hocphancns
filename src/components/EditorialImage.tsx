import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  accentColor?: string;
  fallbackLabel?: string;
  className?: string;
  imgClassName?: string;
  objectPositionClassName?: string;
}

export default function EditorialImage({
  src,
  alt,
  aspectClassName = 'aspect-[4/3]',
  accentColor = '#141413',
  fallbackLabel,
  className = '',
  imgClassName = '',
  objectPositionClassName = 'object-center',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#ECECE7] ${aspectClassName} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${objectPositionClassName} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
          style={{
            background: `linear-gradient(145deg, #F1F1EC 0%, #E5E5DE 100%)`,
          }}
        >
          <span
            className="flex h-11 w-11 items-center justify-center border border-[#D4D4CC] bg-white/80"
            style={{ color: accentColor }}
          >
            <ImageIcon className="h-5 w-5" strokeWidth={1.5} />
          </span>
          <p className="max-w-xs text-xs leading-relaxed text-[#5E5E59]">
            {fallbackLabel ?? 'Khu vực hình ảnh minh họa'}
          </p>
        </div>
      )}
    </div>
  );
}
