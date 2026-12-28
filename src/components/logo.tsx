import { site } from "@content/site";
import { IsoScene } from "@/components/iso";

/** Working logo. Replace this file when the official one is ready. */
export function Logo({ onDark }: { onDark?: boolean }) {
  return (
    <span className="flex items-center gap-2 sm:gap-2.5">
      <IsoScene name={onDark ? "markOnDark" : "mark"} className="h-7 w-auto sm:h-8" />
      <span className="text-xl font-semibold leading-none tracking-[-0.02em]">{site.name}</span>
    </span>
  );
}
