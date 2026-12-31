import styles from "./heroes.module.css";

/*
 * Drawn sample products, one per service. The website, the app and the release
 * panel keep their own colours; the other two follow the site's theme.
 */

export function Pointer({ x, y, color = "#07162B" }: { x: number; y: number; color?: string }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M0 0 L0 21 L5.6 16 L9.4 24.6 L13.4 22.8 L9.6 14.4 L17 14 Z"
      fill={color}
      stroke="#fff"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  );
}

const lamps = [
  { name: "Pendant", tint: "#E3ECF1" },
  { name: "Desk", tint: "#FBEFD0" },
  { name: "Floor", tint: "#DFEBE4" },
];

function Lamp({ kind }: { kind: number }) {
  const ink = { stroke: "#17332B", strokeWidth: 3, strokeLinecap: "round" as const, fill: "none" };
  if (kind === 0)
    return (
      <>
        <path d="M0 -46V-14" {...ink} />
        <path d="M-24 8a24 24 0 0 1 48 0Z" fill="#17332B" />
        <path d="M-24 8 L-40 44H40L24 8Z" fill="#FFC94D" opacity=".38" className={styles.glow} />
      </>
    );
  if (kind === 1)
    return (
      <>
        <path d="M-16 40H16M0 40L-16 6L12 -18" {...ink} />
        <path d="M4 -30 L34 -8 L10 4Z" fill="#17332B" />
        <path d="M10 4 L34 -8 L52 40H12Z" fill="#FFC94D" opacity=".42" className={styles.glow} />
      </>
    );
  return (
    <>
      <path d="M-14 42H14M0 42V-14" {...ink} />
      <path d="M-22 -10 L-13 -40H13L22 -10Z" fill="#17332B" />
      <path d="M-22 -10H22L36 22H-36Z" fill="#FFC94D" opacity=".38" className={styles.glow} />
    </>
  );
}

/** A lighting supplier's website: a visitor asks for a quote. */
export function WebScreen() {
  return (
    <svg viewBox="0 0 640 430" className={styles.screen}>
      <rect width="640" height="430" rx="16" fill="#FBFCFC" />
      <path d="M0 40V16A16 16 0 0 1 16 0H624A16 16 0 0 1 640 16V40Z" fill="#E6ECEF" />
      {["#F2766B", "#F3BE4E", "#5CC58A"].map((fill, i) => (
        <circle key={fill} cx={22 + i * 17} cy="20" r="5" fill={fill} />
      ))}
      <rect x="190" y="9" width="260" height="22" rx="11" fill="#fff" />
      <text x="320" y="24.5" textAnchor="middle" fontSize="11.5" fill="#5C6E6A">lighting-supplier.com</text>
      <g fill="#17332B" fontSize="12.5" fontWeight="500">
        <circle cx="42" cy="67" r="8" fill="#FFC94D" />
        <text x="58" y="71.500" fontSize="14" fontWeight="650">Lighting Supplier</text>
        <text x="404" y="71.500">Products</text>
        <text x="476" y="71.500">Projects</text>
        <text x="546" y="71.500">Contact</text>
      </g>
      <g fill="#17332B" fontSize="31" fontWeight="650" letterSpacing="-.9">
        <text x="34" y="136">Better light for</text>
        <text x="34" y="171">busy workplaces</text>
      </g>
      <text x="34" y="199" fontSize="13" fill="#5C6E6A">Tell us the room. We’ll send a plan and a price.</text>
      <g className={styles.press}>
        <rect x="34" y="217" width="134" height="36" rx="18" fill="#17332B" />
        <text x="101" y="239.500" textAnchor="middle" fontSize="13" fontWeight="600" fill="#fff">Request a quote</text>
      </g>
      {/* The room */}
      <g transform="translate(372 96)">
        <rect width="234" height="158" rx="12" fill="#DDE8E3" />
        <rect y="118" width="234" height="40" fill="#C5D6CE" />
        <path d="M0 146V118H234V146A12 12 0 0 1 222 158H12A12 12 0 0 1 0 146Z" fill="#C5D6CE" />
        {[58, 117, 176].map((x) => (
          <g key={x}>
            <path d={`M${x} 0V30`} stroke="#17332B" strokeWidth="2" />
            <path d={`M${x - 15} 44a15 15 0 0 1 30 0Z`} fill="#17332B" />
            <path d={`M${x - 15} 44L${x - 32} 104H${x + 32}L${x + 15} 44Z`} fill="#FFD469" opacity=".45" className={styles.glow} />
          </g>
        ))}
        <rect x="30" y="102" width="174" height="7" rx="2" fill="#17332B" />
        <path d="M46 109V140M188 109V140" stroke="#17332B" strokeWidth="4" />
      </g>
      {lamps.map((lamp, i) => (
        <g key={lamp.name} transform={`translate(${34 + i * 195} 280)`}>
          <rect width="182" height="112" rx="12" fill={lamp.tint} />
          <g transform="translate(91 58) scale(.92)"><Lamp kind={i} /></g>
          <text y="131" fontSize="12.5" fontWeight="550" fill="#17332B">{lamp.name}</text>
        </g>
      ))}
      <g className={styles.reply}>
        <rect x="398" y="334" width="218" height="62" rx="14" fill="#17332B" />
        <circle cx="428" cy="365" r="13" fill="#FFC94D" />
        <path d="M422 365l4.500 4.500 8-9" stroke="#17332B" strokeWidth="2.600" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="452" y="361" fontSize="13" fontWeight="600" fill="#fff">New enquiry</text>
        <text x="452" y="378" fontSize="11.500" fill="#BCD0C8">Office, 40 desks</text>
      </g>
      <g className={styles.pointer}><Pointer x={138} y={238} /></g>
    </svg>
  );
}

const jobs = [
  { title: "Check boiler", place: "12 Mill Road", done: true },
  { title: "Replace valve", place: "4 Park Lane", done: true },
  { title: "Fit new meter", place: "31 High Street", done: false },
  { title: "Yearly service", place: "8 Station Road", done: false },
];

function PhoneShell({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 270 550" className={styles.screen}>
      <rect width="270" height="550" rx="44" fill="#1B2638" />
      <rect x="1.500" y="1.500" width="267" height="547" rx="42.500" fill="none" stroke="#7D8DA6" strokeOpacity=".7" strokeWidth="1.500" />
      <rect x="9" y="9" width="252" height="532" rx="36" fill="#F4F7FC" />
      {children}
      <rect x="96" y="20" width="78" height="22" rx="11" fill="#0B1220" />
      <rect x="90" y="528" width="90" height="4" rx="2" fill="#0B1220" opacity=".5" />
    </svg>
  );
}

/** A field team's day. The third job is ticked off offline, then synced. */
export function PhoneScreen() {
  return (
    <PhoneShell>
      <text x="34" y="37" fontSize="12" fontWeight="600" fill="#0F1D36">9:41</text>
      <text x="28" y="88" fontSize="25" fontWeight="650" letterSpacing="-.6" fill="#0F1D36">Today’s jobs</text>
      <g>
        <rect x="28" y="104" width="214" height="34" rx="17" fill="#E3EAF8" />
        <g className={styles.before}>
          <circle cx="46" cy="121" r="4.500" fill="#E39A2D" />
          <text x="59" y="125.500" fontSize="12.500" fontWeight="550" fill="#0F1D36">No signal, saved on phone</text>
        </g>
        <g className={styles.after}>
          <circle cx="46" cy="121" r="4.500" fill="#1FA97A" />
          <text x="59" y="125.500" fontSize="12.500" fontWeight="550" fill="#0F1D36">Everything synced</text>
        </g>
      </g>
      {jobs.map((job, i) => (
        <g key={job.title} transform={`translate(28 ${154 + i * 74})`}>
          <rect width="214" height="64" rx="16" fill="#fff" stroke="#DCE4F0" />
          <text x="16" y="28" fontSize="14" fontWeight="600" fill="#0F1D36">{job.title}</text>
          <text x="16" y="46" fontSize="12" fill="#5D6C84">{job.place}</text>
          <circle cx="186" cy="32" r="12" fill={job.done ? "#1746D1" : "#fff"} stroke={job.done ? "#1746D1" : "#B8C5DA"} strokeWidth="1.800" />
          {(job.done || i === 2) && (
            <g className={i === 2 ? styles.tick : undefined}>
              {i === 2 && <circle cx="186" cy="32" r="12.900" fill="#1746D1" />}
              <path d="M180.500 32l4 4 7.500-8.500" stroke="#fff" strokeWidth="2.400" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </g>
      ))}
      <rect x="28" y="462" width="214" height="46" rx="23" fill="#1746D1" />
      <text x="135" y="490" textAnchor="middle" fontSize="14" fontWeight="600" fill="#fff">Start next job</text>
    </PhoneShell>
  );
}

/** The same app on the way to a job. */
export function RouteScreen() {
  return (
    <PhoneShell>
      <defs>
        <clipPath id="route-map"><rect x="9" y="9" width="252" height="532" rx="36" /></clipPath>
      </defs>
      <g clipPath="url(#route-map)">
        <rect x="9" y="9" width="252" height="532" fill="#D9E6EF" />
        <path d="M-10 330C60 300 90 390 160 372S250 300 300 330V230C240 210 210 290 140 270S40 230 -10 250Z" fill="#A9CFE9" />
        <path d="M-10 120L290 70M-10 210L290 160M50 -10L96 560M190 -10L214 560M-10 430L290 400" stroke="#fff" strokeWidth="11" />
        <path d="M120 -10L150 560" stroke="#fff" strokeWidth="5" />
        <path d="M84 400L78 334L66 196L198 174L192 104" stroke="#1746D1" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M84 400L78 334L66 196L198 174L192 104" pathLength="1" stroke="#8FD8FF" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" className={styles.flow} />
        <circle cx="84" cy="400" r="10" fill="#1746D1" stroke="#fff" strokeWidth="4" />
        <path d="M192 106c-16-19-19-26-19-33a19 19 0 0 1 38 0c0 7-3 14-19 33Z" fill="#0F1D36" />
        <circle cx="192" cy="73" r="7" fill="#fff" />
        <path d="M9 440a24 24 0 0 1 24-24H237a24 24 0 0 1 24 24V545H9Z" fill="#fff" />
      </g>
      <text x="30" y="448" fontSize="17" fontWeight="650" fill="#0F1D36">31 High Street</text>
      <text x="30" y="468" fontSize="12.500" fill="#5D6C84">8 minutes away</text>
      <rect x="28" y="480" width="214" height="38" rx="19" fill="#0F1D36" />
      <text x="135" y="504" textAnchor="middle" fontSize="13.500" fontWeight="600" fill="#fff">I’m on my way</text>
    </PhoneShell>
  );
}

const swatches = ["#1746D1", "#0B9A8E", "#FFC94D", "#F2766B"];

/** A design file: one card is stretched and its contents follow. */
export function DesignScreen() {
  return (
    <svg viewBox="0 0 640 450" className={styles.screen}>
      <defs>
        <pattern id="design-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.100" fill="var(--foreground)" opacity=".16" />
        </pattern>
      </defs>
      <rect width="640" height="450" rx="16" fill="var(--card)" />
      <rect width="640" height="450" rx="16" fill="url(#design-dots)" />
      <rect x=".5" y=".5" width="639" height="449" rx="15.500" fill="none" stroke="var(--border)" />
      {/* Rough sketch, joined to the finished card */}
      <g transform="translate(36 62)">
        <text y="-14" fontSize="13" fontWeight="550" fill="var(--muted-foreground)">Sketch</text>
        <rect width="172" height="236" rx="14" fill="var(--background)" stroke="var(--muted-foreground)" strokeWidth="1.600" strokeDasharray="5 5" />
        <g stroke="var(--muted-foreground)" strokeWidth="1.600" fill="none" strokeLinecap="round">
          <rect x="16" y="16" width="140" height="92" rx="8" />
          <path d="M16 108L70 58L100 86L122 68L156 100M16 132H118M16 150H142M16 164H96" />
          <rect x="16" y="186" width="84" height="30" rx="15" />
        </g>
      </g>
      <path d="M208 180C252 180 256 172 298 172" pathLength="1" fill="none" stroke="var(--border)" strokeWidth="2.500" />
      <path d="M208 180C252 180 256 172 298 172" pathLength="1" fill="none" stroke="var(--accent)" strokeWidth="2.500" strokeLinecap="round" className={styles.flow} />
      <g transform="translate(300 62)">
        <text y="-14" fontSize="13" fontWeight="550" fill="var(--accent)">Event card</text>
        <foreignObject x="0" y="0" width="300" height="250">
          <div className={styles.stretch} style={{ width: 252, height: 250, borderRadius: 16, overflow: "hidden", background: "#fff", color: "#07162B", border: "1px solid rgb(7 22 43 / .1)" }}>
            <div style={{ height: 118, background: "radial-gradient(circle at 72% 100%, #FFC94D 0 34px, transparent 35px), linear-gradient(#1746D1, #6F8DF0 60%, #F2A28A)" }} />
            <div style={{ padding: "14px 16px" }}>
              <div style={{ fontSize: 17, fontWeight: 650, lineHeight: 1.2, whiteSpace: "nowrap" }}>Sunset sailing</div>
              <div style={{ fontSize: 12.5, marginTop: 5, color: "#47586D", whiteSpace: "nowrap" }}>Saturday, 6 pm</div>
              <div style={{ marginTop: 14, height: 36, borderRadius: 18, background: "#07162B", color: "#fff", fontSize: 13, fontWeight: 600, display: "grid", placeItems: "center" }}>Book a place</div>
            </div>
          </div>
        </foreignObject>
        <g className={styles.corner}>
          <path d="M252 -5V255" stroke="var(--accent)" strokeWidth="1.800" />
          <rect x="246.500" y="244.500" width="11" height="11" rx="2" fill="var(--card)" stroke="var(--accent)" strokeWidth="1.800" />
          <Pointer x={255} y={254} color="#1746D1" />
        </g>
      </g>
      <g transform="translate(36 346)">
        {swatches.map((fill, i) => (
          <circle key={fill} cx={24 + i * 40} cy="32" r="24" fill={fill} stroke="var(--card)" strokeWidth="3" />
        ))}
        <text x="208" y="50" fontSize="54" fontWeight="650" letterSpacing="-2" fill="var(--foreground)">Aa</text>
        <g transform="translate(320 14)">
          <rect width="68" height="36" rx="18" fill="var(--accent)" />
          <circle cx="50" cy="18" r="13" fill="#fff" />
          <rect x="84" width="118" height="36" rx="18" fill="none" stroke="var(--foreground)" strokeWidth="1.600" />
          <text x="143" y="23" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--foreground)">See details</text>
        </g>
      </g>
    </svg>
  );
}

const messages = [
  { from: "Can I get a price for 40 seats?", y: 40 },
  { from: "My last invoice looks wrong", y: 178 },
  { from: "Please cancel my contract", y: 316 },
];
const outcomes = [
  { title: "Sales", text: "Quote drafted", y: 40 },
  { title: "Accounts", text: "Invoice found", y: 178 },
  { title: "Your team", text: "Needs a person", y: 316 },
];

/** Messages are read, sorted and drafted. The sensitive one waits for a person. */
export function AiScreen() {
  return (
    <svg viewBox="0 0 680 450" className={styles.screen}>
      <defs>
        <linearGradient id="ai-drop" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#5C9BFF" />
          <stop offset=".55" stopColor="#1746D1" />
          <stop offset="1" stopColor="#0B9A8E" />
        </linearGradient>
      </defs>
      {messages.map((m, i) => {
        const line = `M222 ${m.y + 47}C282 ${m.y + 47} 272 225 332 225`;
        const out = `M348 225C408 225 398 ${m.y + 47} 458 ${m.y + 47}`;
        return (
          <g key={m.from} fill="none" strokeWidth="2.500">
            <path d={line} stroke="var(--border)" />
            <path d={out} stroke="var(--border)" />
            <path d={line} pathLength="1" stroke="var(--strand-a)" strokeWidth="4" strokeLinecap="round" className={styles.flow} style={{ animationDelay: `${i * 0.35}s` }} />
            <path d={out} pathLength="1" stroke="var(--strand-b)" strokeWidth="4" strokeLinecap="round" className={styles.flow} style={{ animationDelay: `${1.7 + i * 0.35}s` }} />
          </g>
        );
      })}
      {messages.map((m) => (
        <foreignObject key={m.from} x="0" y={m.y} width="222" height="94">
          <div style={{ height: 94, padding: "14px 16px", borderRadius: "18px 18px 18px 5px", background: "var(--card)", border: "1px solid var(--border)", color: "var(--foreground)", fontSize: 16, lineHeight: 1.35, fontWeight: 500, display: "flex", alignItems: "center" }}>
            {m.from}
          </div>
        </foreignObject>
      ))}
      <g className={styles.beat}>
        <path d="M340 132C340 132 280 200 280 246A60 60 0 0 0 400 246C400 200 340 132 340 132Z" fill="url(#ai-drop)" />
        <path d="M303 240C303 222 314 204 322 194" stroke="#fff" strokeOpacity=".55" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M322 240L340 262L362 228" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      {outcomes.map((o, i) => {
        const person = i === 2;
        return (
          <g key={o.title} transform={`translate(458 ${o.y})`}>
            <rect x=".7" y=".7" width="220" height="92.600" rx="18" fill="var(--card)" stroke={person ? "var(--strand-b)" : "var(--border)"} strokeWidth={person ? 2 : 1.2} />
            <text x="18" y="33" fontSize="16" fontWeight="650" fill="var(--foreground)">{o.title}</text>
            {person ? (
              <>
                <rect x="16" y="46" width="98" height="32" rx="16" fill="var(--foreground)" className={styles.press} />
                <text x="65" y="67" textAnchor="middle" fontSize="13.500" fontWeight="600" fill="var(--background)">Review</text>
                <text x="126" y="67" fontSize="13.500" fill="var(--muted-foreground)">You decide</text>
              </>
            ) : (
              <>
                <circle cx="28" cy="61" r="10" fill="var(--strand-b)" />
                <path d="M23.500 61l3.200 3.200 6-6.700" stroke="var(--card)" strokeWidth="2.200" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <text x="46" y="66" fontSize="14.500" fill="var(--muted-foreground)">{o.text}</text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

const steps = ["Build", "Test", "Release"];

/** A release goes through its checks while the site stays up. */
export function CloudScreen() {
  const line = "M28 330C60 322 76 300 108 304S160 332 192 318S246 268 282 276S336 306 368 290S428 240 462 250S520 282 552 262S596 236 612 240";
  return (
    <svg viewBox="0 0 640 430" className={styles.screen}>
      <defs>
        <linearGradient id="cloud-area" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#3BD9C6" stopOpacity=".32" />
          <stop offset="1" stopColor="#3BD9C6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="640" height="430" rx="16" fill="#0B1830" />
      <rect x=".7" y=".7" width="638.600" height="428.600" rx="15.300" fill="none" stroke="#D6E6F8" strokeOpacity=".2" strokeWidth="1.400" />
      <text x="28" y="48" fontSize="19" fontWeight="650" fill="#EAF2FA">New version</text>
      <g className={styles.reply}>
        <rect x="498" y="26" width="114" height="32" rx="16" fill="#3BD9C6" />
        <circle cx="518" cy="42" r="4.500" fill="#06251F" />
        <text x="531" y="47" fontSize="13.500" fontWeight="650" fill="#06251F">Now live</text>
      </g>
      {steps.map((step, i) => (
        <g key={step} transform={`translate(${28 + i * 200} 78)`}>
          <rect width="184" height="96" rx="14" fill="#13233F" />
          <text x="18" y="35" fontSize="15.500" fontWeight="600" fill="#EAF2FA">{step}</text>
          <circle cx="156" cy="30" r="11" fill="#3BD9C6" className={styles.after} />
          <path d="M151 30l3.600 3.600 6.500-7.300" stroke="#06251F" strokeWidth="2.300" fill="none" strokeLinecap="round" strokeLinejoin="round" className={styles.after} />
          <rect x="18" y="64" width="148" height="8" rx="4" fill="#243756" />
          <rect x="18" y="64" width="148" height="8" rx="4" fill="#3BD9C6" className={styles.fill} style={{ animationDelay: `${i * 0.8}s` }} />
        </g>
      ))}
      <text x="28" y="218" fontSize="14.500" fontWeight="550" fill="#A3B5CA">Visitors during the release</text>
      <g stroke="#D6E6F8" strokeOpacity=".1"><path d="M28 250H612M28 300H612M28 350H612M28 400H612" /></g>
      <path d={`${line}V400H28Z`} fill="url(#cloud-area)" />
      <path d={line} pathLength="1" fill="none" stroke="#3BD9C6" strokeWidth="3.500" strokeLinecap="round" className={styles.trace} />
    </svg>
  );
}
