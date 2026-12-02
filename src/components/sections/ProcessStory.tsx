import { processSteps } from "@/data/process";
import { Icon, type IconName } from "../ui/Icon";

const icons: IconName[] = ["search", "plan", "build", "run"];

/** Four steps. As you scroll, the line fills and the 3D blocks go from scattered to a working system. */
export function ProcessStory() {
  return (
    <div className="on-dark scene">
      <div className="wrap pt-24 lg:pt-36">
        <h2 className="h1 reveal max-w-4xl">How a project goes from loose parts to a working system</h2>
      </div>
      <div className="wrap">
        <ol className="rail" data-scroll>
          {processSteps.map((s, i) => (
            <li key={s.name} data-stage={s.formation} data-stage-x="0.5" data-stage-scale="0.98" data-stage-dims="0.4" className="rail-step flex items-center py-10 lg:min-h-[86svh]">
              <span className="rail-node icon-tile icon-tile-dark size-12" aria-hidden="true">
                <Icon name={icons[i]} className="size-6" />
              </span>
              <div className="glass reveal-left max-w-xl p-7 sm:p-10" data-glow>
                <p className="font-bold text-cyan">
                  Step {i + 1}: {s.name}
                </p>
                <h3 className="mt-3 text-[clamp(1.7rem,1.3rem+1.5vw,2.5rem)] font-bold">{s.headline}</h3>
                <p className="mt-4 text-fog">{s.detail}</p>
                <p className="mt-6 border-t border-[rgb(157_184_255/.3)] pt-5">
                  <span className="text-fog">What you get:</span> <span className="font-bold">{s.output}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
