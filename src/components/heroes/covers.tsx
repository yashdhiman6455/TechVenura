import type { CSSProperties } from "react";
import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog";
import { cn } from "@/lib/utils";
import { Tilt } from "./tilt";
import styles from "./heroes.module.css";

const paper: Record<string, string> = { Design: "#0A7F76", Engineering: "#1746D1", AI: "#2B1B6B" };

/** Lines part around an obstacle and join again. */
function FlowArt() {
  return (
    <>
      {Array.from({ length: 13 }, (_, i) => {
        const y = 60 + i * 25;
        const push = (i - 6) * 13 + (i < 6 ? -34 : 34);
        return (
          <path
            key={i}
            d={`M-20 ${y}C70 ${y} 80 ${y + push} 160 ${y + push}S250 ${y} 340 ${y}`}
            fill="none" stroke={i === 6 ? "#FFD469" : "#BFF3EA"} strokeOpacity={i === 6 ? 1 : 0.75} strokeWidth={i === 6 ? 5 : 2.5}
          />
        );
      })}
      <circle cx="152" cy="214" r="40" fill="#053D39" className={styles.bob} />
    </>
  );
}

/** A dot at full speed. */
function SpeedArt() {
  const rows = [[40, 150], [70, 210], [20, 120], [96, 236], [0, 262], [60, 200], [30, 160], [84, 190], [10, 130]];
  return (
    <>
      {rows.map(([start, end], i) => (
        <path key={i} d={`M${start} ${68 + i * 36}H${end}`} stroke={i === 4 ? "#FFD469" : "#9DB9FF"} strokeWidth={i === 4 ? 13 : 9} strokeLinecap="round" className={styles.streak} style={{ "--d": `${-i * 0.6}s` } as CSSProperties} />
      ))}
      <circle cx="252" cy="212" r="34" fill="#fff" className={styles.streak} style={{ "--d": "-2.4s" } as CSSProperties} />
    </>
  );
}

/** Many small tasks; a few are picked out and handled. */
function TasksArt() {
  const picked: Record<number, string> = { 9: "#3BD9C6", 17: "#FFD469", 26: "#3BD9C6", 34: "#F59BB4", 45: "#3BD9C6" };
  return (
    <>
      <path d="M108 86L150 128L234 170L276 212L150 296" stroke="#3BD9C6" strokeWidth="3" fill="none" />
      {Array.from({ length: 63 }, (_, i) => {
        const x = 24 + (i % 7) * 42;
        const y = 44 + Math.floor(i / 7) * 42;
        return <circle key={i} cx={x} cy={y} r={picked[i] ? 16 : 6} fill={picked[i] ?? "#8E7BE0"} />;
      })}
    </>
  );
}

function CoverArt({ category }: { category: string }) {
  return (
    <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full">
      {category === "Design" ? <FlowArt /> : category === "AI" ? <TasksArt /> : <SpeedArt />}
    </svg>
  );
}

function paperOf(category: string) {
  return paper[category] ?? paper.Engineering;
}

const fan = [
  { "--x": "-78%", "--y": "5%", "--r": "-11deg", "--d": "420ms" },
  { "--x": "78%", "--y": "6%", "--r": "10deg", "--d": "540ms" },
  { "--x": "0%", "--y": "0%", "--r": "-1deg", "--d": "300ms" },
];

/** The newest articles as printed covers. The latest lies on top. */
export function BlogCovers({ posts }: { posts: BlogPostMeta[] }) {
  const [latest, ...older] = posts.slice(0, 3);
  const spread = [...older, latest].filter(Boolean);
  return (
    <div className="relative mx-auto flex aspect-[7/5] w-full max-w-2xl items-center justify-center">
      {spread.map((post, index) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          transitionTypes={["nav-forward"]}
          className={cn("@container absolute aspect-[3/4] w-[39%] overflow-hidden rounded-xl text-white shadow-[0_30px_50px_-18px_rgba(3,10,24,0.55)]", styles.cover)}
          style={{ ...fan[index + 3 - spread.length], backgroundColor: paperOf(post.category) } as CSSProperties}
        >
          <CoverArt category={post.category} />
          <span className="absolute inset-x-0 bottom-0 bg-(--paper) p-[7cqw] text-[8.6cqw] leading-[1.14] font-semibold tracking-[-0.02em] text-balance" style={{ "--paper": paperOf(post.category) } as CSSProperties}>
            {post.title}
          </span>
        </Link>
      ))}
    </div>
  );
}

/** One article's cover, standing beside its title. */
export function ArticleCover({ category }: { category: string }) {
  return (
    <Tilt x={5} y={-20} className="rise mx-auto aspect-[3/4] w-[min(62%,17rem)]">
      <div aria-hidden="true" className="absolute inset-0 rounded-xl bg-secondary" style={{ transform: "translate3d(14px, 10px, -34px)" }} />
      <div aria-hidden="true" className="absolute inset-0 rounded-xl bg-white" style={{ transform: "translate3d(7px, 5px, -17px)" }} />
      <div className="absolute inset-0 overflow-hidden rounded-xl shadow-[0_30px_50px_-18px_rgba(3,10,24,0.55)]" style={{ backgroundColor: paperOf(category) }}>
        <CoverArt category={category} />
      </div>
    </Tilt>
  );
}
