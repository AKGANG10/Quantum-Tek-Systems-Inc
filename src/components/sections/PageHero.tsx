import type { Formation } from "../3d/formations";
import { SignalField } from "../art/SignalField";
import { SplitText } from "../motion/SplitText";
import { Icon, type IconName } from "../ui/Icon";

type Props = { title: string; lead: string; formation?: Formation; children?: React.ReactNode; compact?: boolean; icon?: IconName };

/** Dark opening section for inner pages. The 3D stage shows a different shape on each page. */
export function PageHero({ title, lead, formation = "orbit", children, compact = false, icon }: Props) {
  return (
    <section
      data-stage={formation}
      data-stage-x="0.52"
      data-stage-scale={compact ? "0.6" : "0.82"}
      data-stage-ys="-0.5"
      data-stage-dims="0.35"
      className={`scene on-dark flex items-end ${compact ? "min-h-[24rem]" : "min-h-[min(44rem,88svh)]"}`}
    >
      <SignalField />
      <div className={`wrap relative pt-36 ${compact ? "pb-14" : "pb-20 lg:pb-24"}`}>
        <div className="lg:max-w-[60%]">
          {icon && (
            <span className="icon-tile icon-tile-dark icon-draw rise mb-6 size-18">
              <Icon name={icon} className="size-9" />
            </span>
          )}
          <h1 className="h1">
            <SplitText text={title} />
          </h1>
          <p className="lead rise measure mt-6 text-fog" style={{ "--i": 4 } as React.CSSProperties}>
            {lead}
          </p>
          {children && (
            <div className="rise mt-9 flex flex-wrap gap-3" style={{ "--i": 6 } as React.CSSProperties}>
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
