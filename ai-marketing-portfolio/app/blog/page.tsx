import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageIntro } from "@/components/site/page-intro";
import { Footer } from "@/components/site/footer";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Digital Marketing Insights",
  description: "Practical AI and digital marketing insights for small and medium businesses in Nepal and beyond.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Digital Marketing Insights | Digital GB", description: "Practical AI and digital marketing insights for small and medium businesses in Nepal and beyond.", url: "/blog" },
};

export default function BlogPage() {
  return <main id="main-content">
    <PageIntro eyebrow="The blog" title="Ideas you can put to work."><p>Practical guidance on AI, digital marketing, and sustainable growth for small and medium businesses.</p></PageIntro>
    <section className="section-pad"><div className="site-shell">
      {blogPosts.length === 0 ? <div className="rounded-[2rem] border border-primary/15 bg-white px-6 py-16 text-center shadow-[0_24px_70px_rgb(11_31_42/8%)] sm:px-10"><p className="eyebrow text-[#0b7c78]">Coming soon</p><h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">Fresh insights are on the way.</h2><p className="mx-auto mt-5 max-w-2xl text-lg text-[#53636a]">There are no published articles yet. Check back soon for practical ideas to help your business attract customers and grow.</p><Link href="/contact" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#f07c47] px-6 font-bold text-[#0b1f2a] transition hover:bg-[#ff9562]">Talk about your growth plan</Link></div> : <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">{blogPosts.map((post) => <article key={post.slug} className="overflow-hidden rounded-[1.5rem] border border-primary/10 bg-white shadow-[0_18px_55px_rgb(11_31_42/8%)]"><Link href={`/blog/${post.slug}`} className="block"><div className="relative aspect-[16/10] bg-[#dce9e4]"><Image src={post.featuredImage} alt={post.imageAlt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" /></div><div className="p-6"><p className="text-sm font-semibold text-[#0b7c78]">{new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(post.publishedAt))}</p><h2 className="mt-3 font-display text-3xl leading-tight tracking-tight">{post.title}</h2><p className="mt-4 text-[#53636a]">{post.description}</p><span className="mt-6 inline-flex font-bold text-[#0b7c78]">Read article</span></div></Link></article>)}</div>}
    </div></section>
    <Footer />
  </main>;
}
