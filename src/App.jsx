import React, { useEffect, useRef, useState } from "react";
import { Container, Paper, Typography, Alert, CircularProgress, Box } from "@mui/material";
import TopBar from "./components/TopBar";
import SearchBar from "./components/SearchBar";
import VideoPlayer from "./components/VideoPlayer";
import { fetchAllSongs, searchSongs } from "./api/songApi";
import { toThumbUrl } from "./lib/youtube";

function CornerRibbon({ text = "GENRE", color = "#65a30d" }) {
  return (
    <Box
      sx={{
        position: "absolute",
        top: 10,
        right: -42,
        width: 160,
        height: 34,
        bgcolor: color,
        transform: "rotate(45deg)",
        display: "grid",
        placeItems: "center",
        zIndex: 2,
        boxShadow: "0 10px 18px rgba(2,6,23,0.18)",
        border: "1px solid rgba(0,0,0,0.10)",
      }}
    >
      <Typography
        sx={{
          color: "#fff",
          fontWeight: 900,
          letterSpacing: 0.8,
          fontSize: 12,
          textTransform: "uppercase",
          userSelect: "none",
        }}
      >
        {text}
      </Typography>
    </Box>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState([]);
  const [nowPlaying, setNowPlaying] = useState(null);

  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [error, setError] = useState("");

  const debounceRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function loadAll() {
      setLoading(true);
      setError("");
      try {
        const data = await fetchAllSongs();
        if (cancelled) return;

        const list = Array.isArray(data) ? data : [];
        setSongs(list);
        setNowPlaying(list[0] ?? null);
      } catch (e) {
        if (cancelled) return;
        setError(e.message || "Failed to load songs");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadAll();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      const q = query.trim();

      setSearchLoading(true);
      setError("");

      try {
        const data = q ? await searchSongs(q) : await fetchAllSongs();
        const list = Array.isArray(data) ? data : [];
        setSongs(list);

        setNowPlaying((prev) => {
          if (!prev) return list[0] ?? null;
          const stillThere = list.find((s) => String(s.id) === String(prev.id));
          return stillThere ?? list[0] ?? null;
        });
      } catch (e) {
        setError(e.message || "Search failed");
      } finally {
        setSearchLoading(false);
      }
    }, 300);

    return () => clearTimeout(debounceRef.current);
  }, [query]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(1200px 600px at 20% -10%, rgba(99,102,241,0.18), transparent 60%), radial-gradient(900px 500px at 90% 10%, rgba(34,197,94,0.14), transparent 55%), #f8fafc",
      }}
    >
      <TopBar />

      <Container maxWidth="xl" sx={{ py: { xs: 2, sm: 3 } }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
            <Box sx={{ mt: 0.75, fontSize: 12, color: "text.secondary" }}>
              If this is a CORS error, allow <code>http://localhost:5173</code>{" "}
              in your Spring Boot app.
            </Box>
          </Alert>
        )}

        {/* Search */}
        <Box sx={{ display: "flex", justifyContent: "center", mb: { xs: 2, sm: 3 } }}>
          <Box sx={{ width: "100%", maxWidth: 980 }}>
            <SearchBar value={query} onChange={setQuery} />
            {(loading || searchLoading) && (
              <Box
                sx={{
                  mt: 1.25,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  color: "text.secondary",
                  typography: "body2",
                }}
              >
                <CircularProgress size={16} />
                {loading ? "Loading songs…" : "Searching…"}
              </Box>
            )}
          </Box>
        </Box>

        {/* Main */}
        <Box
          sx={{
            minHeight: { xs: "auto", md: "calc(100vh - 220px)" },
            display: "grid",
            gap: { xs: 2, sm: 2.5 },
            gridTemplateColumns: {
              xs: "1fr",
              lg: "minmax(520px, 1.6fr) minmax(380px, 1fr)",
            },
            alignItems: "stretch",
          }}
        >
          {/* Player panel: VIDEO FIRST, DETAILS BELOW */}
          <Paper
            variant="outlined"
            sx={{
              position: "relative",
              overflow: "hidden",
              height: { xs: "auto", lg: "100%" },
              display: "flex",
              flexDirection: "column",
              p: { xs: 2, sm: 3 },
              borderRadius: 4,
              bgcolor: "rgba(255,255,255,0.88)",
              backdropFilter: "blur(10px)",
              borderColor: "divider",
            }}
          >
            {nowPlaying?.genre ? <CornerRibbon text={nowPlaying.genre} /> : null}

            {/* Video area on top */}
            <Box sx={{ width: "100%" }}>
              <VideoPlayer song={nowPlaying} />
            </Box>

            {/* Details below the video */}
            <Box sx={{ mt: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 900, lineHeight: 1.1 }}>
                {nowPlaying ? nowPlaying.title : "No song selected"}
              </Typography>

              {nowPlaying ? (
                <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                  {nowPlaying.artist}
                  {nowPlaying.album ? ` • ${nowPlaying.album}` : ""}
                </Typography>
              ) : null}
            </Box>
          </Paper>

          {/* List panel (thumbnail + title/artist) */}
          <Paper
            variant="outlined"
            sx={{
              height: { xs: "auto", lg: "100%" },
              display: "flex",
              flexDirection: "column",
              p: { xs: 2, sm: 3 },
              borderRadius: 4,
              bgcolor: "rgba(255,255,255,0.88)",
              backdropFilter: "blur(10px)",
              borderColor: "divider",
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 900, lineHeight: 1.1 }}>
              Songs
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
              Click a song to play
            </Typography>

            <Box
              sx={{
                mt: 2,
                display: "flex",
                flexDirection: "column",
                gap: 1.25,
                flex: 1,
                minHeight: 0,
                overflow: { xs: "visible", lg: "auto" },
                pr: { lg: 0.5 },
              }}
            >
              {songs.map((s) => {
                const active = nowPlaying && String(nowPlaying.id) === String(s.id);
                const thumb = toThumbUrl(s.url);

                return (
                  <Box
                    key={s.id}
                    component="button"
                    onClick={() => setNowPlaying(s)}
                    sx={{
                      width: "100%",
                      textAlign: "left",
                      borderRadius: 3,
                      border: "1px solid",
                      borderColor: active ? "primary.main" : "divider",
                      bgcolor: active ? "rgba(99,102,241,0.08)" : "background.paper",
                      p: { xs: 1.5, sm: 2 },
                      display: "flex",
                      gap: { xs: 1.25, sm: 1.5 },
                      alignItems: "center",
                      cursor: "pointer",
                      transition:
                        "transform 120ms ease, box-shadow 120ms ease, background 120ms ease",
                      "&:hover": {
                        transform: "translateY(-1px)",
                        boxShadow: "0 10px 24px rgba(2,6,23,0.08)",
                        bgcolor: active ? "rgba(99,102,241,0.10)" : "rgba(2,6,23,0.02)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: { xs: 120, sm: 140 },
                        maxWidth: { xs: 120, sm: 140 },
                        aspectRatio: "16 / 9",
                        borderRadius: 2,
                        overflow: "hidden",
                        bgcolor: "grey.100",
                        flexShrink: 0,
                        border: "1px solid",
                        borderColor: "divider",
                      }}
                    >
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={`${s.title} thumbnail`}
                          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                          loading="lazy"
                        />
                      ) : (
                        <Box
                          sx={{
                            width: "100%",
                            height: "100%",
                            display: "grid",
                            placeItems: "center",
                            color: "text.secondary",
                            fontSize: 12,
                          }}
                        >
                          No thumbnail
                        </Box>
                      )}
                    </Box>

                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 900,
                          lineHeight: 1.1,
                          fontSize: { xs: 18, sm: 20 },
                        }}
                        noWrap
                      >
                        {s.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mt: 0.5,
                          fontWeight: 400,
                          fontSize: { xs: 13, sm: 14 },
                        }}
                        noWrap
                      >
                        {s.artist}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}

              {!loading && songs.length === 0 && (
                <Box sx={{ color: "text.secondary", typography: "body2" }}>
                  No results.
                </Box>
              )}
            </Box>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}