import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}, ${siteConfig.city}. Open 24×7.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Preview card shown when the site link is shared on WhatsApp, Facebook, etc. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#f6f1e7",
        color: "#1c2b24",
        borderLeft: "28px solid #17402f",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, color: "#8f4a17" }}
      >
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: 999,
            background: "#16a34a",
            display: "flex",
          }}
        />
        Open 24×7 · OPD & emergency
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 112, fontWeight: 700, color: "#17402f", letterSpacing: -2 }}>
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 40, marginTop: 12, color: "#56635c" }}>
          {`${siteConfig.city}, Tal. Shirur, Dist. Pune`}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30 }}>
        <span>OPD · IPD · OT · Delivery · Skin · Dental</span>
        <span style={{ color: "#17402f", fontWeight: 700 }}>{siteConfig.contact.phone}</span>
      </div>
    </div>,
    size,
  );
}
