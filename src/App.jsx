import React, { useEffect, useRef, useState } from "react";
import {
  Container,
  Paper,
  Typography,
  Alert,
  CircularProgress,
  Box,
} from "@mui/material";
import TopBar from "./components/TopBar";
import SearchBar from "./components/SearchBar";
import VideoPlayer from "./components/VideoPlayer";
import SongListItem from "./components/SongListItem";
import { fetchAllSongs, searchSongs } from "./api/songApi";

export default function App() {
  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState([]);
  const [nowPlaying, setNowPlaying] = useState(null);

  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [error, setError] = useState("");

  const debounceRef = useRef(null);

  // Initial load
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

  // Server-side search (debounced)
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

      <Container maxWidth="lg" sx={{ py: 4 }}>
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
        <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
          <Box sx={{ width: "100%", maxWidth: 760 }}>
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
            display: "grid",
            gap: 2.5,
            gridTemplateColumns: { xs: "1fr", lg: "1fr 420px" },
            alignItems: "start",
          }}
        >
          {/* Player panel */}
          <Paper
            variant="outlined"
            sx={{
              p: { xs: 2, sm: 2.5 },
              borderRadius: 3,
              bgcolor: "rgba(255,255,255,0.85)",
              backdropFilter: "blur(8px)",
              borderColor: "divider",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 900 }}>
              {nowPlaying ? nowPlaying.title : "No song selected"}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {nowPlaying
                ? `${nowPlaying.artist} • ${nowPlaying.album} • ${nowPlaying.genre}`
                : ""}
            </Typography>

            <Box sx={{ mt: 2 }}>
              <VideoPlayer song={nowPlaying} />
            </Box>
          </Paper>

          {/* List panel */}
          <Paper
            variant="outlined"
            sx={{
              p: { xs: 2, sm: 2.5 },
              borderRadius: 3,
              bgcolor: "rgba(255,255,255,0.85)",
              backdropFilter: "blur(8px)",
              borderColor: "divider",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 900 }}>
              Songs
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Click a song to play
            </Typography>

            <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 1.25 }}>
              {songs.map((s) => (
                <SongListItem
                  key={s.id}
                  song={s}
                  active={nowPlaying && String(nowPlaying.id) === String(s.id)}
                  onClick={() => setNowPlaying(s)}
                />
              ))}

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