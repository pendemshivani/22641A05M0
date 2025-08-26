
import { v4 as uuidv4 } from "uuid";

const STORAGE_KEY = "shortUrls";

export function loadStore() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveStore(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch (_) {
    return false;
  }
}

export function generateShort() {
  return Math.random().toString(36).substring(2, 7); // random 5-char code
}

export function nowISO() {
  return new Date().toISOString();
}

export function addMinutesISO(dateStr, minutes) {
  const date = new Date(dateStr);
  date.setMinutes(date.getMinutes() + minutes);
  return date.toISOString();
}


export function createShortUrl(longUrl, validity = 30, customCode = null) {
  const store = loadStore();

  if (!isValidUrl(longUrl)) {
    throw new Error("Invalid URL format");
  }

  let code = customCode && customCode.trim() !== "" ? customCode : generateShort();

  
  const exists = store.find((item) => item.code === code);
  if (exists) {
    throw new Error("Shortcode already exists. Please try another one.");
  }

  const createdAt = nowISO();
  const expiresAt = addMinutesISO(createdAt, validity);

  const newEntry = {
    id: uuidv4(),        
    code,                  
    longUrl,               
    createdAt,             
    expiresAt,             
    clicks: []            
  };

  store.push(newEntry);
  saveStore(store);

  return newEntry;
}
