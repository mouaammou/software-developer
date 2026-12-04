import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/*
 * Satoshi converted to TTF: the image renderer can't read woff2. Read once
 * per build; every share image is statically generated.
 */
const fonts = Promise.all(
  (["Bold", "Black"] as const).map(async (weight) => ({
    name: "Satoshi",
    data: await readFile(join(process.cwd(), `app/fonts/og/Satoshi-${weight}.ttf`)),
    weight: weight === "Bold" ? (700 as const) : (900 as const),
    style: "normal" as const,
  })),
);

/** The brand's orbit mark, inline (the renderer only takes markup). */
function Orbit({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="46" stroke="#cc410b" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="30" stroke="#cc410b" strokeWidth="1.5" />
      <circle cx="50" cy="8" r="5" fill="#cc410b" />
      <circle cx="83" cy="65" r="4" fill="#cc410b" />
      <circle cx="18" cy="68" r="3.5" fill="#cc410b" />
    </svg>
  );
}

/**
 * One layout for every share card, in the site's light palette: eyebrow,
 * heavy uppercase title, one supporting line, and the name as a footer.
 */
export async function renderShareImage({
  eyebrow,
  title,
  subtitle,
  footer,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  footer: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#f7f7f5",
          backgroundImage:
            "radial-gradient(circle at 8% 0%, rgba(198,255,61,0.35), transparent 45%), radial-gradient(circle at 95% 0%, rgba(204,65,11,0.18), transparent 45%)",
          fontFamily: "Satoshi",
          color: "#1a1a1a",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "#cc410b",
            }}
          >
            <div style={{ width: 40, height: 2, background: "#cc410b" }} />
            {eyebrow}
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: title.length > 18 ? 72 : 92,
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: -2,
              textTransform: "uppercase",
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 27,
              fontWeight: 700,
              lineHeight: 1.35,
              color: "#6b6862",
              maxWidth: 940,
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #e4e2dd",
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Orbit size={48} />
            <div style={{ fontSize: 28, fontWeight: 900 }}>{footer}</div>
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#6b6862" }}>
            Full-Stack Software Engineer
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts },
  );
}
