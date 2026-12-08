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

/** The "MO" monogram, as on the site header. */
function Mark({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.22,
        background: "#2ad17f",
        color: "#04140b",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.42,
        fontWeight: 900,
      }}
    >
      MO
    </div>
  );
}

/**
 * One layout for every share card, in the site's navy and green: eyebrow,
 * bold title, one supporting line, and the name as a footer.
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
          background: "#0b1020",
          backgroundImage:
            "radial-gradient(circle at 92% 0%, rgba(42,209,127,0.28), transparent 50%), radial-gradient(circle at 0% 100%, rgba(88,101,242,0.22), transparent 50%)",
          fontFamily: "Satoshi",
          color: "#eef1f8",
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
              color: "#3ddc8f",
            }}
          >
            <div style={{ width: 40, height: 2, background: "#3ddc8f" }} />
            {eyebrow}
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: title.length > 40 ? 64 : 80,
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: -2,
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
              color: "#a7afc4",
              maxWidth: 960,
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
            borderTop: "2px solid rgba(255,255,255,0.12)",
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Mark size={48} />
            <div style={{ fontSize: 28, fontWeight: 900 }}>{footer}</div>
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#a7afc4" }}>
            Next.js · Node.js · Supabase · AI agents
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts },
  );
}
