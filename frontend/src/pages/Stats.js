import { Container, Typography } from "@mui/material";
import UrlCard from "../components/UrlCard";
import { getAllUrls } from "../services/storage";

export default function Stats() {
  const urls = getAllUrls();

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h5">Statistics</Typography>
      {urls.length === 0 ? (
        <Typography>No URLs shortened yet.</Typography>
      ) : (
        urls.map((u) => <UrlCard key={u.shortcode} url={u} />)
      )}
    </Container>
  );
}
