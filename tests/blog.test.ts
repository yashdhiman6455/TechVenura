import { describe, expect, it } from "vitest";
import { getBlogCategories, getBlogPosts, getBlogPost } from "@/lib/blog";

describe("blog helpers", () => {
  it("finds MDX posts with frontmatter", () => {
    const posts = getBlogPosts();
    expect(posts.length).toBeGreaterThanOrEqual(3);
    expect(posts[0].title).toBeTruthy();
    expect(posts[0].date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("provides categories including All", () => {
    expect(getBlogCategories()).toContain("All");
  });

  it("returns undefined for unknown slugs", () => {
    expect(getBlogPost("does-not-exist")).toBeUndefined();
  });
});
