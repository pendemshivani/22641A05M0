export const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const isValidShortcode = (code) => {
  const regex = /^[a-zA-Z0-9]{3,15}$/;
  return regex.test(code);
};
