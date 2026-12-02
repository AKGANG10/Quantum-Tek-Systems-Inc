import { processSteps } from "@/data/process";

/** Four steps. As you scroll, the 3D blocks go from scattered to a working system. */
export function ProcessStory() {
  return (
    <div className="on-dark scene">
      <div className="wrap pt-24 lg:pt-36">
        <h2 className="h1 max-w-4xl">How a project goes from loose parts to a working system</h2>
      </div>
      <ol>
        {processSteps.map((s, i) => (
          <li key={s.name} data-stage={s.formation} data-stage-x="0.5" data-stage-scale="0.98" data-stage-dims="0.4" className="flex items-center py-14 lg:min-h-[86svh]">
            <div className="wrap">
              <div className="glass max-w-xl p-7 sm:p-10" data-glow>
                <p className="text-cyan font-bold">
                  Step {i + 1}: {s.name}
                </p>
                <h3 className="mt-3 text-[clamp(1.7rem,1.3rem+1.5vw,2.5rem)] font-bold">{s.headline}</h3>
                <p className="mt-4 text-fog">{s.detail}</p>
                <p className="mt-6 border-t border-[rgb(157_184_255/.3)] pt-5">
                  <span className="text-fog">What you get:</span> <span className="font-bold">{s.output}</span>
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
