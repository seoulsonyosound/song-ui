import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Paper,
  Typography,
  Box,
  Alert,
  CircularProgress,
} from "@mui/material";
import TopBar from "../components/TopBar";
import { fetchAllSongs, searchSongs } from "../api/songApi";
import { toThumbUrl } from "../lib/youtube";

function SongCard({ song, onClick }) {
  const thumb = toThumbUrl(song.url);

  return (
    <Box
      component="button"
      onClick={onClick}
      sx={{
        all: "unset",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        gap: 1,
        borderRadius: 3,
        "&:hover .thumb": {
          transform: "translateY(-1px)",
          boxShadow: "0 14px 30px rgba(2,6,23,0.16)",
        },
        "&:focus-visible": {
          outline: "3px solid rgba(99,102,241,0.35)",
          outlineOffset: 3,
          borderRadius: 3,
        },
      }}
    >
      {/* Thumbnail */}
      <Box
        className="thumb"
        sx={{
          width: "100%",
          aspectRatio: "16 / 9",
          borderRadius: 3,
          overflow: "hidden",
          bgcolor: "grey.100",
          border: "1px solid",
          borderColor: "divider",
          transition: "transform 120ms ease, box-shadow 120ms ease",
        }}
      >
        {thumb ? (
          <img
            src={thumb}
            alt={`${song.title} thumbnail`}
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

      {/* Text under thumbnail (YouTube-like) */}
      <Box sx={{ px: 0.25, minWidth: 0 }}>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 900,
            lineHeight: 1.2,
            fontSize: 15,
          }}
          title={song.title}
          noWrap
        >
          {song.title}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 0.25, fontSize: 13 }}
          title={song.artist}
          noWrap
        >
          {song.artist}
        </Typography>
      </Box>
    </Box>
  );
}

export default function Home() {
  const navigate = useNavigate();

  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [draftQuery, setDraftQuery] = useState("");
  const [query, setQuery] = useState("");

  // Load all songs on first visit
  useEffect(() => {
    let cancelled = false;

    async function loadAll() {
      setLoading(true);
      setError("");
      try {
        const data = await fetchAllSongs();
        if (cancelled) return;
        setSongs(Array.isArray(data) ? data : []);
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

  // Run server-side search ONLY when user clicks icon or presses Enter
  const runSearch = async () => {
    const q = draftQuery.trim();
    setQuery(q);

    setLoading(true);
    setError("");

    try {
      const data = q ? await searchSongs(q) : await fetchAllSongs();
      setSongs(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e.message || "Search failed");
    } finally {
      setLoading(false);
    }
  };

  // Clicking the logo/title while on Home resets to all songs
  const resetToAll = async () => {
    setDraftQuery("");
    setQuery("");

    setLoading(true);
    setError("");

    try {
      const data = await fetchAllSongs();
      setSongs(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e.message || "Failed to load songs");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(1200px 600px at 20% -10%, rgba(99,102,241,0.18), transparent 60%), radial-gradient(900px 500px at 90% 10%, rgba(34,197,94,0.14), transparent 55%), #f8fafc",
      }}
    >
      <TopBar
        searchValue={draftQuery}
        onSearchChange={setDraftQuery}
        onSearch={runSearch}
        onHome={resetToAll}
        searchPlaceholder="Search"
      />

      <Container maxWidth="xl" sx={{ py: { xs: 2, sm: 3 } }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Paper
          variant="outlined"
          sx={{
            p: { xs: 2, sm: 3 },
            borderRadius: 4,
            bgcolor: "rgba(255,255,255,0.88)",
            backdropFilter: "blur(10px)",
            borderColor: "divider",
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 200, lineHeight: 1.1 }}>
            {query ? `Results for “${query}”` : "Home"}
            </Typography>

          {loading ? (
            <Box
              sx={{
                mt: 2,
                display: "flex",
                alignItems: "center",
                gap: 1,
                color: "text.secondary",
              }}
            >
              <CircularProgress size={16} />
              {query ? "Searching…" : "Loading songs…"}
            </Box>
          ) : songs.length === 0 ? (
            <Box sx={{ mt: 2, color: "text.secondary", typography: "body2" }}>
              No results.
            </Box>
          ) : (
            <Box
              sx={{
                mt: 2.5,
                display: "grid",
                gap: { xs: 2, sm: 2.5 },
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                  md: "repeat(3, minmax(0, 1fr))",
                  lg: "repeat(4, minmax(0, 1fr))",
                  xl: "repeat(5, minmax(0, 1fr))",
                },
              }}
            >
              {songs.map((s) => (
                <SongCard
                  key={s.id}
                  song={s}
                  onClick={() => navigate("/player", { state: { songId: s.id } })}
                />
              ))}
            </Box>
          )}
        </Paper>
      </Container>
    </Box>
  );
}