import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@content/site";
import { Mark } from "@/components/logo";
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
  const [bold, medium] = await Promise.all([font("nunito-Bold.ttf"), font("nunito-SemiBold.ttf")]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "linear-gradient(200deg, #dcf0e4, #fafaf9 55%)", color: "#15241d", padding: "64px 72px", fontFamily: "Body" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", height: 150 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, alignSelf: "flex-start" }}>
            <Mark width={44} height={46} />
            <div style={{ display: "flex", fontFamily: "Heading", fontSize: 42 }}><span>{site.name.slice(0, 3)}</span><span style={{ color: "#1d7a54" }}>{site.name.slice(3)}</span></div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
            {["#e07a35", "#e07a35", "#2a66bd", "#2a66bd", "#1d7a54", "#1d7a54"].map((color, i) => <div key={i} style={{ width: 44, height: 30 + i * 24, background: color }} />)}
          </div>
        </div>
        <div style={{ display: "flex", fontFamily: "Heading", fontSize: title.length > 48 ? 60 : 76, lineHeight: 1.18, letterSpacing: "-0.015em", maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28, color: "#53605a" }}>
          <span>{site.tagline}</span>
          <span style={{ background: "#15241d", color: "#ffffff", padding: "10px 24px", borderRadius: 8 }}>{site.domain}</span>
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
