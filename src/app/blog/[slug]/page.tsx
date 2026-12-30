import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CtaSection } from "@/components/sections/cta-section";
import { getBlogPost, getBlogPosts } from "@/lib/blog";
import { siteConfig } from "@/data/site";

type Props = PageProps<"/blog/[slug]">;

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const { default: Content } = await import(`@/content/blog/${slug}.mdx`);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
<<<<<<< Updated upstream
      <article className="container-page max-w-3xl py-14 sm:py-20">
=======
      <RouteViewTransition>
        <article className="container-page max-w-[52rem]! py-16 sm:py-24">
>>>>>>> Stashed changes
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-full text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> All articles
        </Link>

<<<<<<< Updated upstream
        <header className="mt-8">
          <Badge>{post.category}</Badge>
          <h1 className="mt-5 font-heading text-3xl font-extrabold leading-tight tracking-tight text-balance sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {post.excerpt}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
            <span>{post.author}</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="size-3.5" aria-hidden="true" /> {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden="true" /> {post.readingTime}
            </span>
=======
        <Reveal>
          <header className="mt-8">
            <Badge>{post.category}</Badge>
            <h1 className="mt-5 heading-page">
              {post.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              <span>{post.author}</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-3.5" aria-hidden="true" /> {post.formattedDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5" aria-hidden="true" /> {post.readingTime}
              </span>
            </div>
          </header>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 border-t border-border pt-8">
            <Content />
>>>>>>> Stashed changes
          </div>
        </header>

        <div className="mt-10 border-t border-border pt-8">
          <Content />
        </div>
      </article>
      <CtaSection />
    </>
  );
}
