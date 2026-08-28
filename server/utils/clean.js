export function cleanText(value) {
  return String(value || "")
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

export function cleanUrl(value) {
  const text = cleanText(value);
  if (!text) return "";
  const url = new URL(text);
  if (!["http:", "https:"].includes(url.protocol)) {
    const error = new Error("Only HTTP(S) URLs are allowed");
    error.status = 400;
    throw error;
  }
  return url.toString();
}

export function cleanAssetUrl(value) {
  const text = cleanText(value);
  if (!text) return "";
  if (/^\/[A-Za-z0-9][A-Za-z0-9/_\-.]*$/.test(text)) return text;
  return cleanUrl(text);
}
