import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { ArticleCover } from "@/components/heroes/covers";
import { Badge } from "@/components/ui/badge";
<<<<<<< Updated upstream
=======
import { ReadingProgress } from "@/components/shared/reading-progress";
>>>>>>> Stashed changes
import { RouteViewTransition } from "@/components/shared/route-view-transition";
import { CtaSection } from "@/components/sections/cta-section";
import { Reveal } from "@/components/shared/motion-primitives";
import { getBlogPost, getBlogPosts } from "@/lib/blog";
import { siteConfig } from "@/data/site";

type Props = PageProps<"/blog/[slug]">;

// Every page here is built ahead of time, so there is nothing to stream in.
export const instant = false;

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
    openGraph: {
      type: "article",
      title: `${post.title} | TechVenura`,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
    },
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
<<<<<<< Updated upstream
      <RouteViewTransition>
        <article className="container-page max-w-3xl py-14 sm:py-20">
=======
      <ReadingProgress />
      <RouteViewTransition>
        <section className="relative -mt-16 overflow-hidden border-b border-border bg-muted pt-16">
          <div aria-hidden="true" className="aurora" />
          <div className="container-page relative grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-12">
            <div className="rise lg:col-span-7">
>>>>>>> Stashed changes
        <Link
          href="/blog"
          transitionTypes={["nav-back"]}
          className="inline-flex items-center gap-2 rounded-full text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> All Articles
        </Link>
<<<<<<< Updated upstream

        <Reveal>
=======
>>>>>>> Stashed changes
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
                <Calendar className="size-3.5" aria-hidden="true" /> {post.formattedDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5" aria-hidden="true" /> {post.readingTime}
              </span>
            </div>
          </header>
<<<<<<< Updated upstream
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 border-t border-border pt-8">
            <Content />
          </div>
        </Reveal>
      </article>
      <CtaSection />
=======
            </div>
            <div className="lg:col-span-5"><ArticleCover category={post.category} /></div>
          </div>
        </section>
        <article className="container-page max-w-[52rem]! py-12 sm:py-16">
        <Reveal delay={0.1}>
          <div>
            <Content />
          </div>
        </Reveal>
        </article>
      <CtaSection
        title="Want this for your own product?"
        text="Tell us where you are today and we'll suggest a sensible next step."
      />
>>>>>>> Stashed changes
      </RouteViewTransition>
    </>
  );
}
