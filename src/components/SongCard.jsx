import React from "react";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

export default function SongCard({ song, onPlay }) {
  return (
    <Card
      variant="outlined"
      sx={{
        height: "100%",
        borderRadius: 3,
        borderColor: "divider",
        bgcolor: "background.paper",
        transition: "transform 140ms ease, box-shadow 140ms ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0 14px 30px rgba(2,6,23,0.10)",
        },
      }}
    >
      <CardContent sx={{ pb: 1.25 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 900 }} noWrap>
          {song.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {song.artist}
        </Typography>

        <Box sx={{ mt: 1.5, display: "flex", flexWrap: "wrap", gap: 1 }}>
          <Chip
            size="small"
            label={song.genre}
            sx={{ fontWeight: 600 }}
            color="default"
          />
          <Chip size="small" variant="outlined" label={song.album} />
        </Box>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
        <Button
          onClick={() => onPlay(song)}
          variant="contained"
          disableElevation
          startIcon={<PlayArrowIcon />}
          sx={{ borderRadius: 999, textTransform: "none", fontWeight: 800 }}
        >
          Play
        </Button>
      </CardActions>
    </Card>
  );
}