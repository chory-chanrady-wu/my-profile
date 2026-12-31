import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile, siteUrl } from "./data";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const photo = await readFile(join(process.cwd(), "public/profile.jpg"), "base64");

// The card shown when the site is shared on Telegram, Facebook, LinkedIn, etc.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 80,
          background: "#07090f",
          color: "#e7ebf3",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
          <div style={{ fontSize: 68 }}>{profile.name}</div>
          <div style={{ fontSize: 38, color: "#5eead4", marginTop: 20 }}>{profile.role}</div>
          <div style={{ fontSize: 30, color: "#8b95a9", marginTop: 16 }}>{profile.company}</div>
          <div style={{ fontSize: 26, color: "#818cf8", marginTop: 48 }}>{new URL(siteUrl).host}</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/jpeg;base64,${photo}`}
          alt=""
          width={340}
          height={450}
          style={{ borderRadius: 28, objectFit: "cover" }}
        />
      </div>
    ),
    size,
  );
}
