import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the same ring-and-cross mark as icon.svg, on forest green. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#17402f",
      }}
    >
      <div
        style={{
          width: 104,
          height: 104,
          borderRadius: 999,
          border: "17px solid #f6f1e7",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ position: "relative", width: 46, height: 46, display: "flex" }}>
          <div
            style={{
              position: "absolute",
              left: 15,
              top: 0,
              width: 16,
              height: 46,
              background: "#e3a86b",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 15,
              width: 46,
              height: 16,
              background: "#e3a86b",
            }}
          />
        </div>
      </div>
    </div>,
    size,
  );
}
