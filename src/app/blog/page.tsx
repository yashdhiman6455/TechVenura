import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { BlogList } from "@/components/sections/blog-list";
import { CtaSection } from "@/components/sections/cta-section";
import { getBlogCategories, getBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on product design, engineering performance, and practical AI from TechVenura.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getBlogPosts();
  const categories = getBlogCategories();

  return (
    <>
      <PageHeader
<<<<<<< Updated upstream
        eyebrow="Journal"
        title="Notes on clarity, craft, and flow."
        description="Practical writing about building software that stays fast, understandable, and useful."
=======
        title="Practical guides for growing teams."
        description="Straightforward articles on software speed, usability and practical AI for business leaders."
>>>>>>> Stashed changes
      />
      <section className="container-page py-16 sm:py-20">
        <BlogList posts={posts} categories={categories} />
      </section>
      <CtaSection />
    </>
  );
}
