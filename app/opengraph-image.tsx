import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Somehow Internet — We build things for the internet. Somehow.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const mark = await readFile(join(process.cwd(), "app/icon.png"));
  const src = `data:image/png;base64,${mark.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={512} height={512} alt="" style={{ marginTop: -150 }} />
        <div style={{ color: "#bdbdbb", fontSize: 34, marginTop: -150, display: "flex" }}>
          We build things for the internet. Somehow.
        </div>
      </div>
    ),
    size
  );
}
