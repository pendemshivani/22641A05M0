import { Container, Typography } from "@mui/material";

export default function About() {
  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h5">About</Typography>
      <Typography>
        This is a client-side URL shortener built with React and Material UI.
      </Typography>
    </Container>
  );
}
