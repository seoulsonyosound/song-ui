import React from "react";
import { Typography, Box } from "@mui/material";
import { toThumbUrl } from "../lib/youtube";

export default function SongListItem({ song, active, onClick }) {
  const thumb = toThumbUrl(song.url);

  return (
    <Box
      component="button"
      onClick={onClick}
      sx={{
        width: "100%",
        textAlign: "left",
        borderRadius: 3,
        border: "1px solid",
        borderColor: active ? "primary.main" : "divider",
        bgcolor: active ? "rgba(99,102,241,0.08)" : "background.paper",
        p: 1.25,
        display: "flex",
        gap: 1.25,
        cursor: "pointer",
        transition: "transform 120ms ease, box-shadow 120ms ease, background 120ms ease",
        "&:hover": {
          transform: "translateY(-1px)",
          boxShadow: "0 10px 24px rgba(2,6,23,0.08)",
          bgcolor: active ? "rgba(99,102,241,0.10)" : "rgba(2,6,23,0.02)",
        },
      }}
    >
      <Box
        sx={{
          width: 160,
          maxWidth: 160,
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

      <Box sx={{ minWidth: 0 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 800 }} noWrap>
          {song.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {song.artist}
        </Typography>
        <Typography variant="caption" color="text.secondary" noWrap>
          {song.album} • {song.genre}
        </Typography>
      </Box>
    </Box>
  );
}