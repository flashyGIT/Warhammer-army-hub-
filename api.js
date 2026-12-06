export async function getWarhammerLore() {
  const response = await fetch(
    "https://en.wikipedia.org/api/rest_v1/page/summary/Warhammer_40,000"
  );

  if (!response.ok) {
    throw new Error(`Could not retrieve Warhammer lore (${response.status})`);
  }

  const data = await response.json();

  if (!data || typeof data.title !== "string" || typeof data.extract !== "string") {
    throw new Error("The lore service returned an unexpected response.");
  }

  return data;
}
