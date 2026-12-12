export type BlogSection = { heading?: string; paragraphs: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  author: string;
  featuredImage: string;
  seoTitle?: string;
  seoDescription?: string;
  sections: BlogSection[];
};

// Add future articles here. Each published entry automatically appears on /blog,
// gets its own SEO metadata, and is included in the generated sitemap.
export const blogPosts: BlogPost[] = [];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
