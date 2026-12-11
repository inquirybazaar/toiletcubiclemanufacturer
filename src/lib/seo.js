const siteUrl = "https://toiletcubiclemanufacturer.com";

export function canonicalUrl(path) {
  return new URL(path, `${siteUrl}/`).toString();
}
