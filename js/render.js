// --- DOM: Gallery ---
const gallery = document.querySelector(".gallery");

// --- DOM: Navigation ---
const startSlideshowBtn = document.querySelector(".nav__start-slideshow");

// --- DOM: Slideshow sections ---
const frontPage = document.querySelector(".front-page");
const slideShow = document.querySelector(".slideshow");

// --- DOM: Slideshow controls ---
const nextBtn = document.querySelector(".controls__buttons-btn--next");
const prevBtn = document.querySelector(".controls__buttons-btn--previous");
const statusBar = document.querySelector(".controls__status-bar");
const bigImageBtn = document.querySelector(".slideshow__media-btn--viewImage");
const dialog = document.querySelector(".slideshow__lightbox");
const dialogCloseBtn = document.querySelector(".lightbox__close-btn");

// --- DOM: Slideshow content ---
const title = document.querySelector(".slideshow__media-header-title-text");
const artist = document.querySelector(".slideshow__media-header-artist");
const description = document.querySelector(".slideshow__content-text");
const source = document.querySelector(".goToSource a");
const picture = document.querySelector(".gallery-image");
const pictureSource = picture.querySelector("source");
const pictureImg = picture.querySelector("img");
const artistPicture = document.querySelector(
  ".slideshow__media-header-img img",
);
const contentEl = document.querySelector(".slideshow__content");
const dialogImg = document.querySelector(".lightbox__img");

// --- State ---
let index = 1;
let total = 0;
let paintingsData = [];
let lastFocus = null;

// --- Helpers ---

function indexUpdate() {
  if (index < 1) index = total;
  if (index > total) index = 1;
}

function updateProgress() {
  const percentage = (index / total) * 100;
  statusBar.style.setProperty("--progress", `${percentage}%`);
  statusBar.setAttribute("aria-valuenow", Math.round(percentage));
}

function updateBtn() {
  const isActive = !slideShow.classList.contains("hidden");
  startSlideshowBtn.textContent = isActive ? "STOP SLIDESHOW" : "START SLIDESHOW";
  startSlideshowBtn.setAttribute("aria-expanded", isActive);
}

// --- Core functions ---

export function renderGallery(paintings) {
  gallery.innerHTML = paintings
    .map((painting) => {
      return `
        <li class="gallery__item c2-o${painting.gridOrder.c2} c3-o${painting.gridOrder.c3} c4-o${painting.gridOrder.c4}">
            <button class="gallery__btn" type="button" data-id="${painting.id}">
              <img src="${painting.images.frontpage}"
              alt=""
              width="${painting.thumbnailSize.width}"
              height="${painting.thumbnailSize.height}">
              <div class="gallery__item-info">
                <h2 class="gallery__item-title">${painting.name}</h2>
                <p class="gallery__item-artist tp-5">${painting.artist.name}</p>
              </div>
            </button>
        </li>
      `;
    })
    .join("");

  total = paintings.length;
  paintingsData = paintings;
}

export function renderPainting(paintingId) {
  const wasHidden = slideShow.classList.contains("hidden");
  frontPage.classList.add("hidden");
  slideShow.classList.remove("hidden");

  const painting = paintingsData.find((p) => p.id === parseInt(paintingId));

  index = parseInt(paintingId);
  updateProgress();

  title.textContent = painting.name;
  artist.textContent = painting.artist.name;
  description.textContent = painting.description;
  pictureSource.srcset = painting.images.hero.large;
  pictureImg.src = painting.images.hero.small;
  pictureImg.alt = `${painting.name} by ${painting.artist.name}`;
  artistPicture.src = painting.artist.image;
  artistPicture.alt = `Portrait of ${painting.artist.name}`;
  // CSS custom property bridges JS and pseudo-element
  contentEl.style.setProperty("--year", `"${painting.year}"`);
  source.href = painting.source;
  dialogImg.src = painting.images.gallery;
  dialogImg.alt = `${painting.name} by ${painting.artist.name}`;

  if (wasHidden) slideShow.focus();
  updateBtn();
}

function toggleSlideShow() {
  const isActive = !slideShow.classList.contains("hidden");

  if (isActive) {
    slideShow.classList.add("hidden");
    frontPage.classList.remove("hidden");
    lastFocus?.focus();
  } else {
    renderPainting(index);
  }

  updateBtn();
}

function nextPainting() {
  nextBtn.disabled = true;
  index++;
  indexUpdate();
  // Debounce: prevents rapid double-click from skipping paintings
  setTimeout(() => (nextBtn.disabled = false), 100);
}

function prevPainting() {
  prevBtn.disabled = true;
  index--;
  indexUpdate();
  setTimeout(() => (prevBtn.disabled = false), 100);
}

// --- Event listeners ---

gallery.addEventListener("click", (event) => {
  const btn = event.target.closest(".gallery__btn");
  if (!btn) return;
  lastFocus = btn;
  renderPainting(Number(btn.dataset.id));
});

nextBtn.addEventListener("click", () => {
  nextPainting();
  updateProgress();
  renderPainting(index);
});

prevBtn.addEventListener("click", () => {
  prevPainting();
  updateProgress();
  renderPainting(index);
});

startSlideshowBtn.addEventListener("click", () => {
  if (slideShow.classList.contains("hidden")) lastFocus = startSlideshowBtn;
  toggleSlideShow();
});

bigImageBtn.addEventListener("click", () => {
  dialog.showModal();
});

dialogCloseBtn.addEventListener("click", () => {
  dialog.close();
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (dialog.open) return;
  if (!slideShow.classList.contains("hidden")) toggleSlideShow();
});

// --- Init ---
updateProgress();
