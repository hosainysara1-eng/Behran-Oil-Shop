const track = document.getElementById("bestSellersTrack");
let allCards = [];
const dotsContainer = document.getElementById("bestSellersDots");
const prevBtn = document.querySelector(".pagination-arrow__left");
const nextBtn = document.querySelector(".pagination-arrow__right");
const bestSellersContainer = document.querySelector(".best-sellers__list");

let pageIndex = 0;
let cardsPerPage = 2;
let autoplayTimer;

function getCardsPerPage() {
  const w = window.innerWidth;
  if (w >= 1280) return 4;
  if (w >= 1024) return 3;
  return 2;
}

function buildPages() {
  cardsPerPage = getCardsPerPage();

  // پاک کردن page های قبلی بدون از بین بردن کارت‌ها
  track.querySelectorAll(".slider-page").forEach(function (p) {
    while (p.firstChild) track.appendChild(p.firstChild);
    p.remove();
  });

  const totalPages = Math.ceil(allCards.length / cardsPerPage);

  for (let i = 0; i < totalPages; i++) {
    const page = document.createElement("div");
    page.className = "slider-page";
    allCards
      .slice(i * cardsPerPage, (i + 1) * cardsPerPage)
      .forEach(function (card) {
        page.appendChild(card);
      });
    track.appendChild(page);
  }

  buildDots(totalPages);
  pageIndex = Math.min(pageIndex, totalPages - 1);
  updateSlider();
}

function buildDots(totalPages) {
  dotsContainer.innerHTML = "";
  for (let i = 0; i < totalPages; i++) {
    const dot = document.createElement("div");
    dot.className = "best-sellers__pagination-dot";
    dot.addEventListener("click", function () {
      pageIndex = i;
      updateSlider();
      resetAutoplay();
    });
    dotsContainer.appendChild(dot);
  }
}

function updateSlider() {
  track.style.transform = `translateX(-${pageIndex * 100}%)`;
  dotsContainer
    .querySelectorAll(".best-sellers__pagination-dot")
    .forEach(function (d, i) {
      d.classList.toggle("active", i === pageIndex);
    });
}

function showNextPage() {
  const totalPages = track.querySelectorAll(".slider-page").length;
  pageIndex = (pageIndex + 1) % totalPages;
  updateSlider();
}
function showPrevious() {
  const totalPages = track.querySelectorAll(".slider-page").length;
  pageIndex = (pageIndex - 1 + totalPages) % totalPages;
  updateSlider();
}
function resetAutoplay() {
  clearInterval(autoplayTimer);
  autoplayTimer = setInterval(showNextPage, 4000);
}

productsArchive.forEach(function (product) {
  if (product.isLiked) {
    bestSellersContainer.insertAdjacentHTML(
      "beforeend",
      `
      <div class="product-card">
                <div class="product-card__img">
                  <img
                    src="${product.img}"
                    alt="بهران اولترا رانا 5w-40 "
                  />
                </div>
                <img
                  class="product-card__line"
                  src="./source/svgs/Line-product-card.svg"
                  alt=""
                />
                <div class="product-card__title">
                  <h3>${product.title}</h3>
                </div>
                <div class="product-card__desc">
                  <p>${product.subtitle}</p>
                </div>
                <div class="product-card__footer">
                  <div class="product-card__price">
                    ${product.price.toLocaleString()} <br />
                    <span> تومان</span>
                  </div>
                  <button class="product-card__btn" data-id="${product.id}" onclick="addToBasket(${product.id})">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="2"
                      stroke="currentColor"
                      class="size-6"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
      `,
    );
  }
});

allCards = Array.from(track.querySelectorAll(".product-card"));

nextBtn.addEventListener("click", function () {
  showNextPage();
  resetAutoplay();
});
prevBtn.addEventListener("click", function () {
  showPrevious();
  resetAutoplay();
});

let resizeTimer;
window.addEventListener("resize", function () {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(function () {
    const newCardsPerPage = getCardsPerPage();
    if (newCardsPerPage !== cardsPerPage) buildPages();
  }, 200);
});

function addToBasket(btnId) {
  const product = productsArchive.find(function (product) {
    return product.id === btnId;
  });

  const defaultSize = product.sizes[1] ?? product.sizes[0];

  updateBasket(btnId, defaultSize.size);
}

buildPages();
resetAutoplay();
