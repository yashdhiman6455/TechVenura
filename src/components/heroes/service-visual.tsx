import { AiScreen, CloudScreen, DesignScreen, PhoneScreen, RouteScreen, WebScreen } from "./screens";
import { Tilt } from "./tilt";

/** A working sample of the service, held at an angle beside the title. */
export function ServiceVisual({ slug }: { slug: string }) {
  if (slug === "mobile-apps")
    return (
      <Tilt x={6} y={-14} className="rise mx-auto aspect-[7/6] w-full max-w-lg lg:mb-6">
        <div className="absolute top-[9%] left-[10%] w-[39%] -rotate-6"><RouteScreen /></div>
        <div className="absolute top-0 right-[8%] w-[43%] rotate-3" style={{ transform: "translateZ(70px)" }}><PhoneScreen /></div>
      </Tilt>
    );
  if (slug === "ai-and-automation")
    return <Tilt x={4} y={-8} className="rise mx-auto w-full max-w-2xl"><AiScreen /></Tilt>;
  const Screen = slug === "ui-ux-design" ? DesignScreen : slug === "cloud-and-devops" ? CloudScreen : WebScreen;
  return <Tilt x={8} y={-18} className="rise mx-auto w-full max-w-2xl"><Screen /></Tilt>;
}
