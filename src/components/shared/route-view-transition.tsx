import { ViewTransition } from "react";

const types = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "none",
};

/** One wrapper element, so the whole page moves as a single layer. */
export function RouteViewTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter={types} exit={types} default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
