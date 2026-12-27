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
  const [bold, medium] = await Promise.all([font("be-vietnam-ExtraBold.ttf"), font("be-vietnam-SemiBold.ttf")]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ffc933", color: "#2b0f2e", padding: "64px 72px", fontFamily: "Body" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", height: 150 }}>
          <span style={{ fontFamily: "Heading", fontSize: 40, alignSelf: "flex-start" }}>{site.name}</span>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
            {["#ffffff", "#ffffff", "#ff6a45", "#ff6a45", "#5d2360", "#5d2360"].map((color, i) => <div key={i} style={{ width: 44, height: 30 + i * 24, background: color }} />)}
          </div>
        </div>
        <div style={{ display: "flex", fontFamily: "Heading", fontSize: title.length > 48 ? 60 : 76, lineHeight: 1.18, letterSpacing: "-0.02em", maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28, color: "#2b0f2e" }}>
          <span>{site.tagline}</span>
          <span style={{ background: "#2b0f2e", color: "#ffffff", padding: "10px 24px", borderRadius: 8 }}>{site.domain}</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Heading", data: bold, weight: 600 },
        { name: "Body", data: medium, weight: 600 },
      ],
    },
  );
}
