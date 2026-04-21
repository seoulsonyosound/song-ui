import React from "react";
import { AppBar, Toolbar, Typography, Box, Container } from "@mui/material";
import LibraryMusicIcon from "@mui/icons-material/LibraryMusic";
import { useLocation, useNavigate } from "react-router-dom";
import SearchBar from "./SearchBar";

export default function TopBar({
  searchValue = "",
  onSearchChange = null,
  onSearch = null,
  onHome = null,
  searchPlaceholder = "Search",
}) {
  const showSearch = typeof onSearchChange === "function";
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  const handleBrandClick = () => {
    if (isHome) {
      if (typeof onHome === "function") onHome();
    } else {
      navigate("/");
    }
  };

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
      {/* Use Toolbar as the ONLY row layout */}
      <Toolbar
        sx={{
          minHeight: 72,
          px: 0,
        }}
      >
        <Container
          maxWidth="xl"
          disableGutters
          sx={{
            px: { xs: 2, sm: 3 },
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          {/* Brand button */}
          <Box
            onClick={handleBrandClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handleBrandClick();
            }}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.25,
              flexShrink: 0,
              cursor: "pointer",
              textDecoration: "none",
              color: "inherit",
              borderRadius: 2,
              px: 0.75,
              py: 0.5,
              "&:hover": { bgcolor: "rgba(2,6,23,0.04)" },
              "&:active": { bgcolor: "rgba(2,6,23,0.06)" },
            }}
          >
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
                flexShrink: 0,
              }}
            >
              <LibraryMusicIcon sx={{ fontSize: 22 }} />
            </Box>

            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                letterSpacing: 0.2,
                whiteSpace: "nowrap",
                lineHeight: 1,
              }}
            >
              Myuzik Fleyer
            </Typography>
          </Box>

          {/* Search stays vertically centered */}
          {showSearch && (
            <Box
              sx={{
                flex: 1,
                minWidth: 0,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  maxWidth: { xs: 280, sm: 360, md: 520 },
                }}
              >
                <SearchBar
                  value={searchValue}
                  onChange={onSearchChange}
                  onSearch={onSearch}
                  placeholder={searchPlaceholder}
                  size="small"
                />
              </Box>
            </Box>
          )}

          {/* Right spacer so center stays center */}
          <Box sx={{ width: { xs: 0, sm: 0, md: 44 }, flexShrink: 0 }} />
        </Container>
      </Toolbar>
    </AppBar>
  );
}