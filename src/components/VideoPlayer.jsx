import React from "react";
import { Paper, Box } from "@mui/material";
import { toEmbedUrl } from "../lib/youtube";

export default function VideoPlayer({ song }) {
  const embedUrl = song ? toEmbedUrl(song.url) : null;

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        borderRadius: 3,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Box
        sx={{
          borderRadius: 2.5,
          overflow: "hidden",
          bgcolor: "grey.100",
          aspectRatio: "16 / 9",
        }}
      >
        {embedUrl ? (
          <iframe
            style={{ width: "100%", height: "100%", border: 0 }}
            src={embedUrl}
            title={song?.title ?? "Video player"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "grid",
              placeItems: "center",
              color: "text.secondary",
              typography: "body2",
            }}
          >
            No video selected
          </Box>
        )}
      </Box>
    </Paper>
  );
}