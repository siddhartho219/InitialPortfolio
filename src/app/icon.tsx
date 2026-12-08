import { ImageResponse } from "next/og";

import { BrandMark, loadSyne800 } from "@/lib/brandMark";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  return new ImageResponse(<BrandMark size={size.width} />, {
    ...size,
    fonts: await loadSyne800(),
  });
}
