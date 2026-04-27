export async function getPaintings() {
  const response = await fetch("./js/data/data.json");
  return response.json();
}