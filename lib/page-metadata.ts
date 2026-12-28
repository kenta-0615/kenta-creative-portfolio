import type { Metadata } from "next";

export const ogImage = { url: "/og-kenty.png", width: 1200, height: 630, alt: "KENTY CREATIVE Web制作・React／TypeScript開発" };

type PageMetadataInput = { title: string; description: string; path: string; robots?: Metadata["robots"] };

/** openGraphは親の設定と項目単位では統合されないため、ページごとに必要な値をすべて返す。 */
export function createPageMetadata({ title, description, path, robots }: PageMetadataInput): Metadata {
  const socialTitle = `${title}｜KENTY CREATIVE`;
  return {
    title,
    description,
    ...(robots ? { robots } : {}),
    alternates: { canonical: path },
    openGraph: { title: socialTitle, description, url: path, type: "website", locale: "ja_JP", siteName: "KENTY CREATIVE", images: [ogImage] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [ogImage.url] },
  };
}
