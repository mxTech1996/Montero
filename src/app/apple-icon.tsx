import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0F414D",
        }}
      >
        <svg width="132" height="132" viewBox="0 0 100 100" fill="none">
          <path
            d="M50 6C50 6 18 52 18 71a32 32 0 0 0 64 0C82 52 50 6 50 6Z"
            fill="#83C322"
          />
          <path
            d="M36 70l12 12 20-26"
            stroke="#0F414D"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
