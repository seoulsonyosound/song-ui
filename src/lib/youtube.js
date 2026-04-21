export function getYouTubeId(inputUrl) {
  try {
    const url = new URL(inputUrl);

    if (url.hostname.includes("youtu.be")) {
      return url.pathname.replace("/", "");
    }

    if (url.searchParams.get("v")) return url.searchParams.get("v");

    const parts = url.pathname.split("/").filter(Boolean);
    const embedIndex = parts.indexOf("embed");
    if (embedIndex >= 0 && parts[embedIndex + 1]) return parts[embedIndex + 1];

    return null;
  } catch {
    return null;
  }
}

export function toEmbedUrl(youtubeUrl) {
  const id = getYouTubeId(youtubeUrl);
  if (!id) return null;
  return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`;
}

export function toThumbUrl(youtubeUrl) {
  const id = getYouTubeId(youtubeUrl);
  if (!id) return null;
  // "hqdefault" is a good standard thumbnail
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}