import Image from "next/image";
import type { Audience } from "@content/library";
import { isScene, Scene } from "@/components/scene";

/** A 16:9 cover: the image named in the article, or a drawing with the same name as its folder. */
export function Cover({ id, audience, image, className = "" }: { id: string; audience: Audience; image?: string; className?: string }) {
  return (
    <span className={`cover relative bg-(--cover) grid aspect-video place-items-center overflow-hidden rounded-lg ${audience === "business" ? "[--cover:var(--color-green-tint)]" : "[--cover:var(--color-apricot-tint)]"} ${className}`}>
      {image ? <Image src={image} alt="" fill sizes="(min-width: 64rem) 40rem, 100vw" className="object-cover" /> : <Scene name={isScene(id) ? id : "article"} className="size-full" />}
    </span>
  );
}
