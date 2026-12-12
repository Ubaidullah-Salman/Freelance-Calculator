import { SITE_URL, getCanonicalUrl, getPageByPath } from "@/lib/site";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function BreadcrumbSchema({
  items,
  path,
}: {
  items?: BreadcrumbItem[];
  path?: string;
}) {
  let resolvedItems: BreadcrumbItem[] = items ?? [];

  if (!items && path) {
    const page = getPageByPath(path);
    if (path.startsWith("/guides/")) {
      resolvedItems = [
        { name: "Guides", path: "/guides" },
        { name: page?.navLabel ?? page?.title ?? path, path },
      ];
    } else if (path !== "/") {
      resolvedItems = [{ name: page?.navLabel ?? page?.title ?? path, path }];
    }
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      ...resolvedItems.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 2,
        name: item.name,
        item: getCanonicalUrl(item.path),
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default BreadcrumbSchema;
