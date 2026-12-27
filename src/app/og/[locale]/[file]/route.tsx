import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@content/site";
import { isLocale, locales } from "@/lib/i18n";
import { ogTitles } from "@/lib/og";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () =>
  locales.flatMap((locale) => Object.keys(ogTitles(locale)).map((key) => ({ locale, file: `${key}.png` })));

const font = (name: string) => fs.readFile(path.join(process.cwd(), "src/assets/fonts", name));

export async function GET(_: Request, { params }: { params: Promise<{ locale: string; file: string }> }) {
  const { locale, file } = await params;
  const title = isLocale(locale) ? ogTitles(locale)[file.replace(/\.png$/, "")] : undefined;
  if (!title) return new Response("Not found", { status: 404 });
  const [bold, medium] = await Promise.all([font("inter-600.ttf"), font("inter-500.ttf")]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#e6f9f4", color: "#14181f", padding: "64px 72px", fontFamily: "Inter" }}>
        <div style={{ display: "flex", fontFamily: "Inter Semibold", fontSize: 36 }}>{site.name}</div>
        <div style={{ display: "flex", fontFamily: "Inter Semibold", fontSize: title.length > 48 ? 60 : 76, lineHeight: 1.18, letterSpacing: "-0.02em", maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28, color: "#4a5260" }}>
          <span>{site.tagline}</span>
          <span style={{ background: "#00cba5", color: "#14181f", padding: "10px 24px", borderRadius: 999 }}>{site.domain}</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Inter Semibold", data: bold, weight: 600 },
        { name: "Inter", data: medium, weight: 500 },
      ],
    },
  );
}
