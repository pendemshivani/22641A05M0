import { Button, Container, TextField, Typography } from "@mui/material";
import { useState } from "react";
import UrlCard from "../components/UrlCard";
import { createShortUrl } from "../services/urlService";

export default function UrlShortener() {
  const [urls, setUrls] = useState([]);
  const [form, setForm] = useState({ originalUrl: "", validity: "", customCode: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    try {
      const record = createShortUrl({
        originalUrl: form.originalUrl,
        validity: form.validity ? parseInt(form.validity) : undefined,
        customCode: form.customCode || undefined,
      });
      setUrls([...urls, record]);
      setForm({ originalUrl: "", validity: "", customCode: "" });
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h5">Shorten a URL</Typography>
      <TextField fullWidth margin="normal" label="Original URL" name="originalUrl" value={form.originalUrl} onChange={handleChange}/>
      <TextField fullWidth margin="normal" label="Validity (minutes)" name="validity" value={form.validity} onChange={handleChange}/>
      <TextField fullWidth margin="normal" label="Custom Shortcode" name="customCode" value={form.customCode} onChange={handleChange}/>
      <Button variant="contained" onClick={handleSubmit}>Shorten</Button>
      {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}

      {urls.map((u) => <UrlCard key={u.shortcode} url={u} />)}
    </Container>
  );
}
