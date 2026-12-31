import Image from "next/image";
import { cn } from "@/lib/utils";
import { AiScreen, CloudScreen, DesignScreen, PhoneScreen, RouteScreen, WebScreen } from "./screens";
import styles from "./heroes.module.css";

function Photo({ name, className }: { name: string; className: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl", className)}>
      <Image src={`/images/editorial/${name}.jpg`} alt="" fill sizes="320px" className="object-cover" />
    </div>
  );
}

const Messages = () => <div className="rounded-2xl border border-border bg-background p-5"><AiScreen /></div>;

const columns = [
  [<WebScreen key="a" />, <Photo key="b" name="project-pulse" className="aspect-[4/5]" />, <CloudScreen key="c" />],
  [<PhoneScreen key="a" />, <DesignScreen key="b" />, <Photo key="c" name="project-atlas" className="aspect-[4/3]" />],
  [<CloudScreen key="a" />, <RouteScreen key="b" />, <Messages key="c" />],
];

/** Screens and photographs drifting past each other on a tilted plane. */
export function WorkWall() {
  return (
    <div aria-hidden="true" className={cn("rise size-full overflow-hidden", styles.fade)}>
      <div className={cn("relative size-full", styles.stage)}>
        <div className={cn(styles.wall, styles.plane)}>
          {columns.map((column, index) => (
            <div key={index} className={styles.column}>
              {/* Twice, so the loop has no seam. */}
              {[0, 1].map((copy) => column.map((tile, i) => (
                <div key={`${copy}-${i}`} className={styles.flat}>{tile}</div>
              )))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
