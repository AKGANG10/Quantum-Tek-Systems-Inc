import { layers, type LayerId } from "@/data/layers";

/** Five stacked plates, one per layer, with signals that pass through them. Decorative: the text beside it says the same thing. */
export function StackDiagram({ active, spread = 1 }: { active: LayerId[]; spread?: number }) {
  return (
    <div className="stack3d py-14" data-live="off" aria-hidden="true">
      <div className="stack3d-inner">
        {[...layers].reverse().map((layer, i) => {
          const on = active.includes(layer.id);
          return <div key={layer.id} className="plate" data-on={on} style={{ transform: `translateZ(${(i - 2) * 58 * spread + (on ? 14 : 0)}px)` }} />;
        })}
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="stack-signal" style={{ "--i": i } as React.CSSProperties} />
        ))}
      </div>
    </div>
  );
}
