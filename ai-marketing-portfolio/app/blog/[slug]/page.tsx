import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/site/page-intro";
import { Footer } from "@/components/site/footer";
import { getBlogPost, blogPosts } from "@/lib/blog";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.seoTitle ?? post.title, description: post.seoDescription ?? post.description, type: "article", url: `/blog/${post.slug}`, publishedTime: post.publishedAt, authors: [post.author], images: post.featuredImage ? [post.featuredImage] : undefined },
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  return <main id="main-content"><PageIntro eyebrow="Digital marketing insights" title={post.title}><p>{post.description}</p></PageIntro><article className="section-pad"><div className="site-shell max-w-3xl"><div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-primary/15 pb-6 text-sm font-semibold text-[#53636a]"><span>By {post.author}</span><span>{new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(new Date(post.publishedAt))}</span></div><div className="mt-10 space-y-10 text-lg leading-8 text-[#53636a]">{post.sections.map((section, index) => <section key={`${post.slug}-${index}`}>{section.heading && <h2 className="mb-4 font-display text-4xl leading-tight tracking-tight text-primary">{section.heading}</h2>}{section.paragraphs.map((paragraph) => <p key={paragraph} className="mb-4 last:mb-0">{paragraph}</p>)}</section>)}</div></div></article><Footer /></main>;
}
