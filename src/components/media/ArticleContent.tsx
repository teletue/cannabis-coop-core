import type { ReactNode } from 'react';

interface ArticleContentProps {
  body: string;
}

function renderInlineMarkdown(text: string): ReactNode[] {
  // Supports [label](url) links and **bold** spans safely without dangerouslySetInnerHTML
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+|\/[^)]+)\)$/);
    if (linkMatch) {
      const isExternal = linkMatch[2].startsWith('http');
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="text-[#2D3748] underline underline-offset-4 hover:text-[#6B8E6B] transition-colors"
        >
          {linkMatch[1]}
        </a>
      );
    }

    const boldMatch = part.match(/^\*\*([^*]+)\*\*$/);
    if (boldMatch) {
      return (
        <strong key={idx} className="font-semibold text-[#2D3748]">
          {boldMatch[1]}
        </strong>
      );
    }

    return part;
  });
}

export default function ArticleContent({ body }: ArticleContentProps) {
  const blocks = body.split(/\n{2,}/);

  return (
    <article className="prose prose-lg max-w-3xl mx-auto">
      <div className="text-[#4A5568] leading-relaxed space-y-6">
        {blocks.map((block, index) => {
          const trimmed = block.trim();
          if (!trimmed) return null;

          if (trimmed === '---') {
            return <hr key={index} className="my-8 border-[#E2E8F0]" />;
          }

          if (trimmed.startsWith('### ')) {
            return (
              <h3
                key={index}
                className="text-xl font-medium text-[#2D3748] mt-8 mb-3 tracking-tight"
              >
                {renderInlineMarkdown(trimmed.replace(/^###\s+/, ''))}
              </h3>
            );
          }

          if (trimmed.startsWith('## ')) {
            return (
              <h2
                key={index}
                className="text-2xl font-light text-[#2D3748] mt-12 mb-4 tracking-tight"
              >
                {renderInlineMarkdown(trimmed.replace(/^##\s+/, ''))}
              </h2>
            );
          }

          if (trimmed.startsWith('> ')) {
            const quote = trimmed
              .split('\n')
              .map((line) => line.replace(/^>\s?/, ''))
              .join(' ');
            return (
              <blockquote
                key={index}
                className="my-6 pl-5 border-l-4 border-[#9CAF88] bg-[#F7F5F0] py-4 pr-4 italic text-[#2D3748] leading-relaxed"
              >
                {renderInlineMarkdown(quote)}
              </blockquote>
            );
          }

          if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
            const items = trimmed
              .split('\n')
              .map((item) => item.replace(/^[-*]\s+/, '').trim())
              .filter(Boolean);
            return (
              <ul key={index} className="space-y-2 my-6">
                {items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-3">
                    <span className="text-[#9CAF88] mt-1.5">•</span>
                    <span>{renderInlineMarkdown(item)}</span>
                  </li>
                ))}
              </ul>
            );
          }

          return (
            <p key={index} className="text-lg leading-8">
              {renderInlineMarkdown(trimmed)}
            </p>
          );
        })}
      </div>
    </article>
  );
}
