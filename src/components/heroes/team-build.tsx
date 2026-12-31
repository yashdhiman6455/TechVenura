import type { CSSProperties, ReactNode } from "react";
import { Pointer } from "./screens";
import { Tilt } from "./tilt";
import styles from "./heroes.module.css";

type Role = {
  role: string;
  color: string;
  /** Where the hand rests on the finished screen. */
  at: [number, number];
  /** Where the part is carried in from: x, y and angle. */
  from: [number, number, number];
  /** Where the hand waits once its part is in place. */
  rest: [number, number];
};

const roles = {
  strategy: { role: "Strategy", color: "#7A4DE8", at: [330, 104], from: [-70, -46, -5], rest: [70, -44] },
  design: { role: "Design", color: "#1746D1", at: [262, 300], from: [-50, 46, -7], rest: [-212, -20] },
  engineering: { role: "Engineering", color: "#0B7F77", at: [470, 300], from: [60, -34, 7], rest: [28, 20] },
  cloud: { role: "Cloud", color: "#C2410C", at: [470, 404], from: [40, 50, 4], rest: [50, 20] },
} satisfies Record<string, Role>;

function motionOf(role: Role, index: number) {
  return {
    "--x": `${role.from[0]}px`, "--y": `${role.from[1]}px`, "--r": `${role.from[2]}deg`,
    "--px": `${role.rest[0]}px`, "--py": `${role.rest[1]}px`, "--at": `${index * 0.35}s`,
  } as CSSProperties;
}

function Part({ role, children }: { role: keyof typeof roles; children: ReactNode }) {
  return (
    <g className={styles.part} style={motionOf(roles[role], Object.keys(roles).indexOf(role))}>{children}</g>
  );
}

/** Moves with its part, then steps aside. Drawn last, so no part covers it. */
function Hand({ role, index }: { role: Role; index: number }) {
  const [x, y] = role.at;
  const width = role.role.length * 7.6 + 24;
  return (
    <g className={styles.part} style={motionOf(role, index)}>
      <g className={styles.person}>
        <Pointer x={x} y={y} color={role.color} />
        <rect x={x + 14} y={y + 21} width={width} height="26" rx="13" fill={role.color} />
        <text x={x + 14 + width / 2} y={y + 38.5} textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#fff">{role.role}</text>
      </g>
    </g>
  );
}

const days = Array.from({ length: 21 }, (_, i) => i + 1);

/** Four roles carry their part in, and together they make one booking app. */
export function TeamBuild() {
  return (
    <Tilt x={5} y={-9} className="rise mx-auto w-full max-w-2xl">
      <svg viewBox="44 14 592 474" aria-hidden="true" className={styles.screen} style={{ overflow: "visible" }}>
        <rect x="70" y="50" width="540" height="400" rx="20" fill="var(--card)" />
        <rect x="70" y="50" width="540" height="400" rx="20" fill="none" stroke="var(--border)" strokeWidth="1.4" />
        {/* The empty places */}
        <g fill="none" stroke="var(--border)" strokeWidth="1.6" strokeDasharray="5 6">
          <rect x="92" y="72" width="496" height="58" rx="12" />
          <rect x="92" y="146" width="290" height="226" rx="12" />
          <rect x="398" y="146" width="190" height="226" rx="12" />
          <rect x="92" y="388" width="496" height="42" rx="12" />
        </g>
        <Part role="strategy">
          <rect x="92" y="72" width="496" height="58" rx="12" fill="var(--secondary)" />
          <text x="112" y="107" fontSize="19" fontWeight="650" fill="var(--foreground)">Book a visit in three taps</text>
        </Part>
        <Part role="design">
          <rect x="92" y="146" width="290" height="226" rx="12" fill="#fff" stroke="#D5DEE8" />
          <text x="112" y="178" fontSize="16" fontWeight="650" fill="#07162B">Pick a day</text>
          {days.map((day, i) => {
            const x = 126 + (i % 7) * 37;
            const y = 212 + Math.floor(i / 7) * 42;
            const picked = day === 12;
            return (
              <g key={day}>
                {picked && <circle cx={x} cy={y} r="17" fill="#1746D1" />}
                <text x={x} y={y + 5} textAnchor="middle" fontSize="14.5" fontWeight={picked ? 650 : 450} fill={picked ? "#fff" : "#47586D"}>{day}</text>
              </g>
            );
          })}
          <rect x="112" y="326" width="250" height="32" rx="16" fill="#07162B" />
          <text x="237" y="347" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#fff">Confirm booking</text>
        </Part>
        <Part role="engineering">
          <rect x="398" y="146" width="190" height="226" rx="12" fill="#0B1830" />
          <g fontSize="13" fontWeight="500" fill="#C9D8EA" style={{ fontFamily: "ui-monospace, Consolas, monospace" }}>
            <text x="414" y="180" fill="#8FB8FF">book(day) {"{"}</text>
            <text x="428" y="206">check(day)</text>
            <text x="428" y="232">save(visit)</text>
            <text x="428" y="258" fill="#5FE0D0">remind(guest)</text>
            <text x="414" y="284" fill="#8FB8FF">{"}"}</text>
          </g>
        </Part>
        <Part role="cloud">
          <rect x="92" y="388" width="496" height="42" rx="12" fill="var(--secondary)" />
          <circle cx="116" cy="409" r="6" fill="#1FA97A" className={styles.glow} />
          <text x="132" y="414" fontSize="14.5" fontWeight="550" fill="var(--foreground)">Live and taking bookings</text>
        </Part>
        {Object.values(roles).map((role, index) => <Hand key={role.role} role={role} index={index} />)}
      </svg>
    </Tilt>
  );
}
