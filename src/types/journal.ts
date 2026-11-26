export type JournalCategorySlug =
  | 'alle'
  | 'lovgivning'
  | 'ecs'
  | 'forskning'
  | 'cannabinoider';

export interface JournalArticleItem {
  id?: string;
  slug: string;
  title: string;
  excerpt: string | null;
  author: string | null;
  hero_image_url: string | null;
  tags: string[];
  category: string | null;
  published_at: string;
  reading_time_minutes?: number | null;
  source_citation?: string | null;
}

export interface JournalCategoryPill {
  id: JournalCategorySlug;
  label: string;
  description: string;
}
