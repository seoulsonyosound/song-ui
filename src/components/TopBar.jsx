import React from "react";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";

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
          <Box
            sx={{
              width: 28,
              height: 28,
              borderRadius: 1.5,
              background: "linear-gradient(135deg, #6366f1, #22c55e)",
            }}
          />
          <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: 0.2 }}>
            SONG-UI
          </Typography>
        </Box>

        <Box sx={{ flex: 1 }} />
      </Toolbar>
    </AppBar>
  );
}