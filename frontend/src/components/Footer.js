import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box sx={{ textAlign: "center", p: 2, mt: 4, bgcolor: "#f5f5f5" }}>
      <Typography variant="body2">© 2025 URL Shortener App</Typography>
    </Box>
  );
}
