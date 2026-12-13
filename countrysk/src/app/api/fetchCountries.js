const API_URL = process.env.EXPO_PUBLIC_API_URL;
const API_TOKEN = process.env.EXPO_PUBLIC_API_TOKEN;

export async function fetchCountryByCode(code) {
  const response = await fetch(`${API_URL}/codes.alpha_2/${code}`, {
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
    },
  });

  if (!response.ok) {
    throw new Error("Erreur fetch " + response.status);
  }

  const data = await response.json();
  console.log(data);
  return data;
}