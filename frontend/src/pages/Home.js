import { Container, Typography } from "@mui/material";

export default function Home() {
  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">Welcome to URL Shortener</Typography>
      <Typography>Shorten your links and track their performance.</Typography>
    </Container>
  );
}
