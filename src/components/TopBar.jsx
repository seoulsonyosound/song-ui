import React from "react";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import LibraryMusicIcon from "@mui/icons-material/LibraryMusic";

export default function TopBar() {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "rgba(255,255,255,0.9)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid",
        borderColor: "divider",
        color: "text.primary",
      }}
    >
      <Toolbar sx={{ minHeight: 64 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
          {/* Logo */}
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              display: "grid",
              placeItems: "center",
              background: "linear-gradient(135deg, #6366f1, #22c55e)",
              color: "white",
              boxShadow: "0 10px 18px rgba(2,6,23,0.12)",
            }}
          >
            <LibraryMusicIcon sx={{ fontSize: 22 }} />
          </Box>

          <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: 0.2 }}>
            Myuzik Fleyer
          </Typography>
        </Box>

        <Box sx={{ flex: 1 }} />
      </Toolbar>
    </AppBar>
  );
}