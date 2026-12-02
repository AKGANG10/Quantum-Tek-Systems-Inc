import { services } from "@/data/services";
import { Icon, isIcon } from "../ui/Icon";

/** Two rows of service names that slide as you scroll. Decorative: the full list is on the page. */
export function ServiceRibbon() {
  const half = Math.ceil(services.length / 2);
  return (
    <div className="ribbon" data-scroll aria-hidden="true">
      {[services.slice(0, half), services.slice(half)].map((row, r) => (
        <div key={r} className="ribbon-row" data-back={r === 1}>
          {[...row, ...row, ...row].map((s, i) => (
            <span key={i} className="ribbon-item">
              {isIcon(s.slug) && <Icon name={s.slug} className="size-[0.9em] text-cyan" />}
              {s.name}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
