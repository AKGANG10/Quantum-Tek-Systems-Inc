import { site } from "@/data/site";
import { SignalField } from "../art/SignalField";
import { ButtonLink } from "../ui/Button";

type Props = { title?: string; text?: string; type?: string; action?: string };

export function CtaBand({
  title = "Tell us what is not working.",
  text = "A few sentences is enough to start. We will read it and reply with a next step.",
  type = "consultation",
  action = "Talk to Quantum Tek",
}: Props) {
  return (
    <section data-stage="core" data-stage-x="0.56" data-stage-scale="0.66" data-stage-dims="0.3" className="scene on-dark">
      <SignalField />
      <div className="wrap relative py-28 lg:py-40">
        <div className="lg:max-w-[58%]">
          <h2 className="h1 reveal">{title}</h2>
          <p className="lead reveal measure mt-6 text-fog" style={{ "--i": 1 } as React.CSSProperties}>{text}</p>
          <div className="reveal mt-9 flex flex-wrap gap-3" style={{ "--i": 2 } as React.CSSProperties}>
            <ButtonLink href={`/contact?type=${type}`} arrow magnetic>
              {action}
            </ButtonLink>
            <ButtonLink href={site.phone.href} variant="ghost">
              Call {site.phone.display}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
