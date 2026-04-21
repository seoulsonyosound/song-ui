import React from "react";
import { Box, InputBase, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search",
  size = "small",
  onSearch,
}) {
  const height = size === "small" ? 40 : 48;

  const triggerSearch = () => {
    if (typeof onSearch === "function") onSearch(String(value ?? ""));
  };

  return (
    <Box
      sx={{
        height,
        width: "100%",
        display: "flex",
        alignItems: "stretch",
        borderRadius: 999,
        overflow: "hidden",
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "rgba(2,6,23,0.04)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.45)",
        "&:focus-within": {
          borderColor: "primary.main",
          boxShadow: "0 12px 34px rgba(99,102,241,0.14)",
        },
      }}
    >
      <InputBase
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        onKeyDown={(e) => {
          if (e.key === "Enter") triggerSearch();
        }}
        sx={{
          flex: 1,
          px: 1.25,
          fontSize: 14,
          color: "text.primary",
          "& input::placeholder": { color: "text.secondary", opacity: 0.9 },
        }}
      />

      {/* Right icon ONLY (clickable) */}
      <IconButton
        onClick={triggerSearch}
        aria-label="search"
        sx={{
          width: height,
          borderRadius: 0,
          color: "text.secondary",
          borderLeft: "1px solid",
          borderColor: "divider",
          "&:hover": { bgcolor: "rgba(2,6,23,0.06)" },
        }}
      >
        <SearchIcon fontSize="small" />
      </IconButton>
    </Box>
  );
}