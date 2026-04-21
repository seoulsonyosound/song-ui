const BASE_URL = import.meta.env.VITE_SONG_API_BASE_URL;

async function apiGet(path) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Request failed ${res.status}: ${text || res.statusText}`);
  }

  return res.json();
}

export function fetchAllSongs() {
  return apiGet("/alejos/songs");
}

export function searchSongs(term) {
  const safe = encodeURIComponent(term);
  return apiGet(`/alejos/songs/search/${safe}`);
}