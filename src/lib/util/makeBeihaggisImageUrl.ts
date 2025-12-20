//src/lib/util/makeBeihaggisImageUrl

export function makeBeihaggisImageUrl(image?: string | null): string {
  if (!image) return "/placeholder.jpg";

  // "./uploads/..." -> "/uploads/..."
  let p = image.replace(/^\.\//, "/");

  // sicherstellen, dass genau EIN Slash vorne steht
  if (!p.startsWith("/")) p = "/" + p;

  // ergibt garantiert "https://beihaggis.de/uploads/..." (ohne //)
  return new URL(p, "https://beihaggis.de").toString();
}
