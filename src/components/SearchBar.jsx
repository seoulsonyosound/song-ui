import React from "react";
import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function SearchBar({ value, onChange }) {
  return (
    <TextField
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search by title, artist, album, genre…"
      fullWidth
      size="medium"
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon fontSize="small" />
          </InputAdornment>
        ),
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          bgcolor: "background.paper",
          borderRadius: 999,
          boxShadow: "0 10px 30px rgba(2,6,23,0.06)",
          transition: "box-shadow 150ms ease",
          "&:hover": { boxShadow: "0 14px 42px rgba(2,6,23,0.10)" },
          "&.Mui-focused": {
            boxShadow: "0 16px 50px rgba(99,102,241,0.18)",
          },
        },
      }}
    />
  );
}