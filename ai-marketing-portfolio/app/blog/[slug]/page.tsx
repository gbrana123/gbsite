import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/site/page-intro";
import { Footer } from "@/components/site/footer";
import { getBlogPost, blogPosts } from "@/lib/blog";

const sourceUrl = "https://www.prabithapa.com.np/blog/practical-digital-marketing-plan?fbclid=IwY2xjawWM88xleHRuA2FlbQIxMABwZG9mBWJyaWQRMWVhb1ZBYVprSmN6T1lPdzVzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfbaIzKHmZBcW7Jq8T0P98JELZ-tHg1p0r1IwQ3ZBMyB266b97vhaWLZuypJ4_aem_A8CvlUdi2OpP_uphk8nBYQ";

export function generateStaticParams() { return blogPosts.map((post) => ({ slug: post.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return { title: post.seoTitle ?? post.title, description: post.seoDescription ?? post.description, alternates: { canonical: `/blog/${post.slug}` }, openGraph: { title: post.seoTitle ?? post.title, description: post.seoDescription ?? post.description, type: "article", url: `/blog/${post.slug}`, publishedTime: post.publishedAt, authors: [post.author], images: post.featuredImage ? [post.featuredImage] : undefined } };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  return <main id="main-content"><PageIntro eyebrow="Digital marketing insights" title={post.title}><p>{post.description}</p></PageIntro><article className="section-pad"><div className="site-shell max-w-3xl"><div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-[#dce9e4]"><Image src={post.featuredImage} alt={post.imageAlt} fill priority sizes="(min-width: 768px) 48rem, 100vw" className="object-cover" /></div><div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-primary/15 pb-6 text-sm font-semibold text-[#53636a]"><span>By {post.author}</span><span>{new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(new Date(post.publishedAt))}</span></div><div className="mt-10 space-y-10 text-lg leading-8 text-[#53636a]">{post.sections.map((section, index) => <div key={`${post.slug}-${index}`}><section>{section.heading && (section.level === 3 ? <h3 className="mb-4 font-display text-3xl leading-tight tracking-tight text-primary">{section.heading}</h3> : <h2 className="mb-4 font-display text-4xl leading-tight tracking-tight text-primary">{section.heading}</h2>)}{section.paragraphs?.map((paragraph) => <p key={paragraph} className="mb-4 last:mb-0">{paragraph}</p>)}{section.subsections?.map((subsection) => <div key={subsection.heading} className="mt-7"><h3 className="mb-3 font-display text-2xl leading-tight text-primary">{subsection.heading}</h3>{subsection.paragraphs.map((paragraph) => <p key={paragraph} className="mb-4 last:mb-0">{paragraph}</p>)}</div>)}{section.bullets && <ul className="my-5 space-y-3 pl-6 marker:text-[#0b7c78]">{section.bullets.map((item) => <li key={item} className="pl-2">{item}</li>)}</ul>}{section.table && <div className="my-6 overflow-x-auto rounded-2xl border border-primary/15 bg-white"><table className="w-full min-w-[34rem] text-left text-base"><thead className="bg-[#dce9e4] text-primary"><tr>{section.table.headers.map((header) => <th key={header} className="px-5 py-4 font-bold">{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row) => <tr key={row.join("-")} className="border-t border-primary/10">{row.map((cell) => <td key={cell} className="px-5 py-4 align-top">{cell}</td>)}</tr>)}</tbody></table></div>}</section>{index === 1 && <aside className="mt-12 rounded-[1.5rem] border border-[#0b1f2a] bg-white p-8 sm:p-10"><h2 className="font-display text-4xl font-bold tracking-tight text-[#2f5d3b]">Building a Practical Digital Marketing Plan for Your Business</h2><a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-7 block font-sans text-xl font-bold text-[#8a6500] hover:underline">Read this guide to AI digital marketing agencies in Nepal</a></aside>}</div>)}{post.relatedLinks && <aside className="mt-12 rounded-2xl bg-[#dce9e4] p-6 sm:p-8"><h2 className="font-display text-3xl text-primary">Continue exploring</h2><ul className="mt-4 space-y-2">{post.relatedLinks.map((resource) => <li key={resource.href}><Link href={resource.href} target={resource.external ? "_blank" : undefined} rel={resource.external ? "noopener noreferrer" : undefined} className="font-semibold text-[#0b7c78] underline decoration-[#0b7c78]/40 underline-offset-4 hover:text-primary">{resource.label}</Link></li>)}</ul></aside>}</div></div></article><Footer /></main>;
}
