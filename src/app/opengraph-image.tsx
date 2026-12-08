import { OG_CONTENT_TYPE, OG_SIZE, siteOgImage } from "@/lib/og";

export const alt = "Siddartho Sarker Bipro";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpengraphImage() {
  return siteOgImage();
}
