import React from "react";
import { Grid } from "@mui/material";
import SongCard from "./SongCard";

export default function SongGrid({ songs, onPlay }) {
  return (
    <Grid container spacing={2}>
      {songs.map((s) => (
        <Grid key={s.id} item xs={12} sm={6} lg={4}>
          <SongCard song={s} onPlay={onPlay} />
        </Grid>
      ))}
    </Grid>
  );
}