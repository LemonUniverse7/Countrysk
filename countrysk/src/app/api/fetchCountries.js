const API_URL = process.env.EXPO_PUBLIC_API_URL;
const API_TOKEN = process.env.EXPO_PUBLIC_API_TOKEN;

export async function fetchCountries(name) {
  const response = await fetch(
    `${API_URL}?q=${encodeURIComponent(name)}`,
    {
      headers: {
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Erreur fetch");
  }

  const data = await response.json();
  return data;
}
