import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  return ["/", "/menu/", "/about/", "/contact/"].map((p) => ({
    url: new URL(p, site.url).toString(),
    lastModified: new Date(),
  }));
}
