import { site } from "@content/site";
import { IsoScene } from "@/components/iso";

/** Working logo. Replace this file when the official one is ready. */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <IsoScene name="mark" className="h-8 w-auto" />
      <span className="wide text-[1.3125rem] leading-none tracking-[-0.02em]">{site.name}</span>
    </span>
  );
}
