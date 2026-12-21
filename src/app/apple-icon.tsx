import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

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
          backgroundColor: "#09090B",
        }}
      >
        <svg
          width="140"
          height="140"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8 6H22L24 8V16L22 18H14V14H20V10H12V26H8V6Z"
            fill="#FAFAFA"
          />
          <rect x="20" y="22" width="4" height="4" fill="#FAFAFA" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
