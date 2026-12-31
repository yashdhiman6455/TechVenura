import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
<<<<<<< Updated upstream
=======
import { BlogCovers } from "@/components/heroes/covers";
>>>>>>> Stashed changes
import { RouteViewTransition } from "@/components/shared/route-view-transition";
import { BlogList } from "@/components/sections/blog-list";
import { CtaSection } from "@/components/sections/cta-section";
import { getBlogCategories, getBlogPosts } from "@/lib/blog";

const blogTitle = "Practical Software, Design & AI Guides | TechVenura";
const blogDescription =
  "Straightforward articles from TechVenura on website speed, clear product design and practical AI automation for growing businesses.";

export const metadata: Metadata = {
  title: { absolute: blogTitle },
  description: blogDescription,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: blogTitle,
    description: blogDescription,
    url: "/blog",
  },
};

export default function BlogPage() {
  const posts = getBlogPosts();
  const categories = getBlogCategories();

  return (
    <RouteViewTransition>
      <PageHeader
<<<<<<< Updated upstream
        eyebrow="Insights"
        title="Practical guides for growing teams."
        description="Straightforward articles on software speed, usability and practical AI for business leaders."
=======
        title="Practical guides for growing teams."
        description="Straightforward articles on software speed, usability and practical AI for business leaders."
        visual={<BlogCovers posts={posts} />}
>>>>>>> Stashed changes
      />
      <section className="container-page py-12 sm:py-16">
        <BlogList posts={posts} categories={categories} />
      </section>
<<<<<<< Updated upstream
      <CtaSection />
=======
      <CtaSection
        title="Have a question we haven't covered?"
        text="Ask us directly. You'll get a straight answer from someone who builds software."
      />
>>>>>>> Stashed changes
    </RouteViewTransition>
  );
}
