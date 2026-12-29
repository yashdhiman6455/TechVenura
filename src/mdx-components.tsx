import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="font-heading text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-12 font-heading text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-8 font-heading text-xl font-medium text-foreground">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="mt-4 text-base leading-[1.75] text-muted-foreground">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mt-5 list-disc space-y-2.5 pl-6 text-base text-muted-foreground">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-5 list-decimal space-y-2.5 pl-6 text-base text-muted-foreground">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  a: ({ children, href }) => (
    <a
      href={href}
      className="editorial-underline font-medium text-foreground"
    >
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="mt-8 border-l border-accent pl-6 font-heading text-xl italic text-foreground/90">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="rounded-md bg-secondary px-1.5 py-0.5 font-mono text-sm text-foreground">
      {children}
    </code>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
