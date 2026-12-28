import { NOMBRE_DESPACHO } from "@/constants/constants";

export function socialMetadata(path, title, description, alt, type = "website") {
  const image = {
    url: `/social/${path.slice(1) || "inicio"}.jpg`,
    width: 1200,
    height: 630,
    alt,
  };

  return {
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: NOMBRE_DESPACHO,
      locale: "es_MX",
      type,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
