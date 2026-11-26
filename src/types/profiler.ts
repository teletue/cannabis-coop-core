export type ProfileRoleCategory = 'alle' | 'forskning' | 'klinisk' | 'politik' | 'industri';

export interface SocialLinks {
  website?: string;
  youtube?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  twitter?: string;
}

export interface BlåBogProfile {
  id: string;
  name: string;
  slug: string;
  entity_type: 'person' | 'company';
  role_or_title: string | null;
  bio: string | null;
  image_url: string | null;
  website_url: string | null;
  social_links: SocialLinks;
  tags: string[];
  is_featured?: boolean;
  status: string;
  media_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface ProfileCategoryDef {
  id: ProfileRoleCategory;
  label: string;
  description: string;
}
