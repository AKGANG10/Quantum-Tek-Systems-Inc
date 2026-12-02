import { layers, type LayerId } from "@/data/layers";

/** Five stacked plates, one per layer. Decorative: the text beside it says the same thing. */
export function StackDiagram({ active, spread = 1 }: { active: LayerId[]; spread?: number }) {
  return (
    <div className="stack3d py-14" aria-hidden="true">
      <div className="stack3d-inner">
        {[...layers].reverse().map((layer, i) => {
          const on = active.includes(layer.id);
          return <div key={layer.id} className="plate" data-on={on} style={{ transform: `translateZ(${(i - 2) * 58 * spread + (on ? 10 : 0)}px)` }} />;
        })}
      </div>
    </div>
  );
}
