const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();

if (!configuredApiUrl) {
  throw new Error("VITE_API_URL is not configured.");
}

export const apiUrl = (path) =>
  `${configuredApiUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
