import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUrlByCode, updateUrlClicks } from "../services/storage";

export default function RedirectRouter() {
  const { code } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const record = getUrlByCode(code);
    if (!record) {
      navigate("/404");
      return;
    }
    if (Date.now() > record.expiry) {
      alert("This link has expired");
      navigate("/");
      return;
    }

    updateUrlClicks(code, { timestamp: Date.now(), source: "direct", location: "Unknown" });
    window.location.href = record.originalUrl;
  }, [code, navigate]);

  return null;
}
