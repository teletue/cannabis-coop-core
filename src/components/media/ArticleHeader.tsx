import Image from 'next/image';
import { resolveImageUrl } from '@/lib/storage';

interface ArticleHeaderProps {
  title: string;
  author: string;
  heroImageUrl: string;
  publishedAt: string;
}

export default function ArticleHeader({
  title,
  author,
  heroImageUrl,
  publishedAt,
}: ArticleHeaderProps) {
  const formattedDate = new Date(publishedAt).toLocaleDateString('da-DK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const resolvedImageUrl = resolveImageUrl(heroImageUrl);

  return (
    <header className="mb-12">
      {/* Hero Image */}
      <div className="relative w-full aspect-[21/9] mb-8 overflow-hidden bg-[#E2E8F0]">
        {resolvedImageUrl ? (
          <Image
            src={resolvedImageUrl}
            alt={title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 896px) 100vw, 896px"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs uppercase tracking-[0.25em] text-[#6B8E6B]">
              weeds.dk Nyheder
            </span>
          </div>
        )}
      </div>

      {/* Title & Meta */}
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-[#2D3748] leading-tight mb-6 tracking-tight">
          {title}
        </h1>

        <div className="flex items-center justify-center gap-4 text-sm text-[#718096]">
          <span>Af {author}</span>
          <span className="text-[#E2E8F0]">|</span>
          <time dateTime={publishedAt}>{formattedDate}</time>
        </div>
      </div>
    </header>
  );
}
