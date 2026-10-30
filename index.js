const gallery = document.querySelector("#gallery");
const searchInput = document.querySelector("#search");
const searchForm = document.querySelector("#search-form");
const searchButton = document.querySelector("#search-button");

const loadMoreButton = document.querySelector("#load-more");

let currentPage = 0;
let currentSearch = "";

const ACCESS_KEY = "HNKD2WBu42_-5kpcgeVSuXsZCZoP0hPIikF2U8mpeVc";

const showPhotos = (photos) => {
  photos.forEach((photo) => {
    gallery.insertAdjacentHTML("beforeend", `
      <div class="mb-6 break-inside-avoid overflow-hidden rounded-2xl">
        <img
          src="${photo.urls.small}"
          alt=""
          class="block h-auto w-full"
          loading="lazy"
        />
      </div>
    `);
  });
};

// Дараагийн хуудсыг авч, өмнөх зургуудын доор нэмнэ.
const fetchPhotos = async () => {
  const nextPage = currentPage + 1;
  searchButton.disabled = true;
  loadMoreButton.disabled = true;
  loadMoreButton.textContent = "Loading…";

  let url = `https://api.unsplash.com/photos?page=${nextPage}`;

  if (currentSearch !== "") {
    url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(currentSearch)}&page=${nextPage}`;
  }

  try {
    const response = await fetch(url, {
      headers: { Authorization: `Client-ID ${ACCESS_KEY}` },
    });

    if (!response.ok) {
      throw new Error(`Зураг авч чадсангүй: ${response.status}`);
    }

    const data = await response.json();

    if (currentSearch === "") {
      showPhotos(data);
      loadMoreButton.hidden = data.length === 0;
    } else {
      showPhotos(data.results);
      loadMoreButton.hidden = nextPage >= data.total_pages;
    }

    currentPage = nextPage;
  } catch (error) {
    console.error(error.message);
  } finally {
    searchButton.disabled = false;
    loadMoreButton.disabled = false;
    loadMoreButton.textContent = "Load more ↓";
  }
};

// Шинэ хайлт хийхэд эхний хуудаснаас эхэлнэ.
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (searchButton.disabled) return;

  currentSearch = searchInput.value.trim();
  currentPage = 0;
  gallery.innerHTML = "";
  loadMoreButton.hidden = false;
  fetchPhotos();
});

loadMoreButton.addEventListener("click", () => {
  if (loadMoreButton.disabled) return;
  fetchPhotos();
});

fetchPhotos();
