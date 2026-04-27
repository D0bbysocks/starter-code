import { getPaintings } from "./data/data.js";
import { renderGallery, renderPainting } from "./render.js";

const paintings = await getPaintings();

function getColumnKey() {
  if (window.matchMedia("(min-width: 1420px)").matches) return "c4";
  if (window.matchMedia("(min-width: 1100px)").matches) return "c3";
  if (window.matchMedia("(min-width: 700px)").matches)  return "c2";
  return null;
}

function sortByColumn(data, key) {
  if (!key) return data;
  return [...data].sort((a, b) => a.gridOrder[key] - b.gridOrder[key]);
}

function renderSorted() {
  renderGallery(sortByColumn(paintings, getColumnKey()));
}

renderSorted();

["700px", "1100px", "1420px"].forEach((bp) => {
  window.matchMedia(`(min-width: ${bp})`).addEventListener("change", renderSorted);
});
