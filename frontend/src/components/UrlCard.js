import { Card, CardContent, Link, Typography } from "@mui/material";

export default function UrlCard({ url }) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="body1">
          Original: <Link href={url.originalUrl} target="_blank">{url.originalUrl}</Link>
        </Typography>
        <Typography variant="body2">
          Short: <Link href={`/${url.shortcode}`} target="_blank">{window.location.origin}/{url.shortcode}</Link>
        </Typography>
        <Typography variant="body2">
          Expires: {new Date(url.expiry).toLocaleString()}
        </Typography>
      </CardContent>
    </Card>
  );
}
