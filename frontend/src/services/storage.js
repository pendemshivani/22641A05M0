const STORAGE_KEY = "shortUrls";

export const saveUrl = (data) => {
  const existing = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  existing.push(data);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
};

export const getAllUrls = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
};

export const getUrlByCode = (code) => {
  const urls = getAllUrls();
  return urls.find((u) => u.shortcode === code);
};

export const updateUrlClicks = (code, clickInfo) => {
  const urls = getAllUrls();
  const updated = urls.map((u) =>
    u.shortcode === code ? { ...u, clicks: [...u.clicks, clickInfo] } : u
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};
