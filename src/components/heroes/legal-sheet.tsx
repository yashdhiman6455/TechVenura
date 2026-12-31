import { Tilt } from "./tilt";
import styles from "./heroes.module.css";

const lines = [250, 226, 262, 180];

/** A signed page with the company seal. */
export function LegalSheet() {
  return (
    <Tilt x={12} y={-20} className="rise mx-auto w-[min(70%,18rem)]">
      <svg viewBox="0 0 330 330" aria-hidden="true" className={styles.screen}>
        <path d="M10 14A12 12 0 0 1 22 2H262L320 60V316A12 12 0 0 1 308 328H22A12 12 0 0 1 10 316Z" fill="#fff" />
        <path d="M262 2V48A12 12 0 0 0 274 60H320Z" fill="#C9D6E2" />
        <rect x="36" y="44" width="150" height="14" rx="7" fill="#07162B" />
        {lines.map((width, i) => <rect key={i} x="36" y={86 + i * 24} width={width} height="8" rx="4" fill="#D5DEE8" />)}
        <path d="M38 262C52 224 66 224 62 252S84 268 92 244S108 262 118 250S140 258 158 246" pathLength="1" fill="none" stroke="#1746D1" strokeWidth="4" strokeLinecap="round" className={styles.trace} />
        <path d="M36 282H176" stroke="#A9B8C8" strokeWidth="1.600" />
        <path d="M248 188C248 188 208 234 208 264A40 40 0 0 0 288 264C288 234 248 188 248 188Z" fill="#0B7F77" />
        <path d="M232 262L248 280L268 250" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Tilt>
  );
}
