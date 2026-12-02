import Image from "next/image";
import { photos, type PhotoName } from "@/data/media";

/** A photo in the same rounded frame as the artwork. */
export function Photo({ name, className = "", sizes = "(max-width: 1023px) 100vw, 50vw" }: { name: PhotoName; className?: string; sizes?: string }) {
  const p = photos[name];
  return (
    <div className={`art art-in ${className}`} data-scroll data-tilt>
      <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes={sizes} className="size-full object-cover" />
    </div>
  );
}
