import { AiScene, BoardroomScene, CloudScene, NetworkScene } from "../art/scenes";

export const artwork = {
  cloud: { Scene: CloudScene, label: "A cloud linked to icons for security, phones, servers, and data, above an open laptop" },
  network: { Scene: NetworkScene, label: "A globe of linked points above a city at night, connected to icons for code, data, and security" },
  ai: { Scene: AiScene, label: "A robotic hand touching clear panels of charts" },
  boardroom: { Scene: BoardroomScene, label: "A boardroom table with an American flag, in front of windows that look over a city" },
} as const;

/** Original vector artwork in a rounded frame. */
export function Art({ name, className = "" }: { name: keyof typeof artwork; className?: string }) {
  const { Scene, label } = artwork[name];
  return (
    <div className={`art art-in ${className}`} data-scroll data-tilt>
      <Scene label={label} />
    </div>
  );
}
