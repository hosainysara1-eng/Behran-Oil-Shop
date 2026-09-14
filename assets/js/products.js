const filterModalBtn = document.querySelector(".products__filter-modal--btn");
const filterOverlay = document.querySelector(".filter-overlay");
const filterModal = document.querySelector(".filter-modal");
const filterCloseBtn = document.querySelector(".filter-modal__x-btn");
const filterClearBtn = document.querySelector(".filter-modal__clear-btn");
const filterResetBtn = document.querySelector(".filter-modal__reset-btn");
const filterApplyBtn = document.querySelector(".filter-modal__apply-btn");
const filterSections = document.querySelectorAll(".filter-section");
const filterChips = document.querySelectorAll(".filter-chip");
const filterVehicleChips = document.querySelectorAll(".filter-vehicle-chip");
const productsCategoryHome = document.querySelectorAll(".products-category");
const priceSlider = document.querySelector(".filter-price-slider__input");
const priceCurrentLabel = document.querySelector(
  ".filter-price-slider__current",
);
const showAllProductsBtn = document.querySelector(".products__show-all--btn");
const productsContainer = document.querySelector(".products__list");

function openFilterModal() {
  filterOverlay.classList.add("active");
  filterModalBtn.classList.add("active");
  document.body.classList.add("filter-modal-open");
}
function closeFilterModal() {
  filterOverlay.classList.remove("active");
  filterModalBtn.classList.remove("active");
  document.body.classList.remove("filter-modal-open");
}
function formatPriceNumber(num) {
  const str = String(num);
  let result = "";
  let count = 0;
  for (let i = str.length - 1; i >= 0; i--) {
    result = str[i] + result;
    count++;
    if (count % 3 === 0 && i !== 0) {
      result = "," + result;
    }
  }
  return result;
}
function updatePriceSlider() {
  const min = Number(priceSlider.min);
  const max = Number(priceSlider.max);
  const value = Number(priceSlider.value);
  const percent = ((value - min) / (max - min)) * 100;

  priceSlider.style.background =
    "linear-gradient(to left, var(--gold-base) " +
    percent +
    "%, var(--surface-card) " +
    percent +
    "%)";

  priceCurrentLabel.textContent = formatPriceNumber(value);
}
function updateProducts(productsList) {
  const listToShow = productsList ?? productsArchive;

  productsContainer.innerHTML = "";
  listToShow.forEach(function (product) {
    productsContainer.insertAdjacentHTML(
      "beforeend",
      `
      <a href="product.html?id=${product.id}" class="product-card">
                <div class="product-card__details">
                  <div class="product-card__header">
                    <h4 class="product-card__title">
                      <em>${product.title}</em>
                    </h4>
                    <p class="product-card__subtitle">
                      <strong>${product.subtitle}</strong> 
                    </p>
                  </div>
                  <div class="product-card__body">
                    <ul class="product-card__features">
                      <li class="product-card__feature">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M7.00008 8.16666L9.33341 5.83333M1.94841 11.0833C1.43638 10.1966 1.16679 9.19061 1.16675 8.16662C1.16671 7.14264 1.43622 6.13668 1.94819 5.24986C2.46016 4.36305 3.19656 3.62663 4.08335 3.11462C4.97014 2.60262 5.97609 2.33307 7.00008 2.33307C8.02407 2.33307 9.03002 2.60262 9.91681 3.11462C10.8036 3.62663 11.54 4.36305 12.052 5.24986C12.5639 6.13668 12.8335 7.14264 12.8334 8.16662C12.8334 9.19061 12.5638 10.1966 12.0517 11.0833"
                            stroke="#F0B45C"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        <span class="product-card__feature-text">
                          ${product.firstStandart}
                        </span>
                      </li>
                      <li class="product-card__feature">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M4.37612 11.3301C5.89395 12.558 8.10654 12.558 9.62379 11.3301C11.141 10.1022 11.5266 8.00043 10.5373 6.34493L7.68479 2.10993C7.43979 1.74535 6.93404 1.64151 6.55545 1.87835C6.46067 1.9383 6.37926 2.01713 6.31629 2.10993L3.46204 6.34493C2.47329 8.00043 2.85829 10.1022 4.37612 11.3301Z"
                            stroke="#F0B45C"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        <span class="product-card__feature-text">
                          ${product.secondStandard}
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div class="product-card__footer">
                    <div class="product-card__price-box">
                      <span class="product-card__price-label">قیمت نهایی</span>
                      <span class="product-card__price"
                        >${product.price.toLocaleString()} <span>تومان</span></span
                      >
                    </div>
                    <button class="product-card__more-details--btn">
                      <img src="./source/svgs/product-card-btn.svg" alt="" />
                    </button>
                  </div>
                </div>

                <img
                  class="product-card__splitter"
                  src="./source/svgs/Line-product-card.svg"
                  alt=""
                />
                <div class="product-card__img-wrapper">
                  <div class="product-card__like-status">
                    <!-- unliked -->
                    <svg
                      class="product-card__like-icon"
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      class="icon icon-tabler icons-tabler-outline icon-tabler-heart-handshake"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path
                        d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572"
                      />
                      <path
                        d="M12 6l-3.293 3.293a1 1 0 0 0 0 1.414l.543 .543c.69 .69 1.81 .69 2.5 0l1 -1a3.182 3.182 0 0 1 4.5 0l2.25 2.25"
                      />
                      <path d="M12.5 15.5l2 2" />
                      <path d="M15 13l2 2" />
                    </svg>
                    <!-- liked -->
                    <!-- <svg
                      class="product-card__like-icon"
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      class="icon icon-tabler icons-tabler-filled icon-tabler-heart"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path
                        d="M6.979 3.074a6 6 0 0 1 4.988 1.425l.037 .033l.034 -.03a6 6 0 0 1 4.733 -1.44l.246 .036a6 6 0 0 1 3.364 10.008l-.18 .185l-.048 .041l-7.45 7.379a1 1 0 0 1 -1.313 .082l-.094 -.082l-7.493 -7.422a6 6 0 0 1 3.176 -10.215z"
                      />
                    </svg> -->
                  </div>

                  <img
                    class="product-card__img"
                    src="${product.img}"
                    alt=""
                  />
                </div>
              </a>
      `,
    );
  });
}
function getActiveFilters() {
  let activatedChips = [];

  filterChips.forEach(function (chip) {
    if (chip.className.includes("active")) {
      activatedChips.push(chip.dataset.category);
    }
  });

  let activatedVehicle;

  filterVehicleChips.forEach(function (chip) {
    if (chip.className.includes("active")) {
      activatedVehicle = chip.dataset.vehicle;
    }
  });

  let priceSliderValue = +priceSlider.value;

  return {
    categories: activatedChips,
    vehicle: activatedVehicle,
    maxPrice: priceSliderValue,
  };
}
function filterProducts(filters) {
  const hasCategoryFilter = filters.categories.length > 0;
  const hasVehicleFilter = !!filters.vehicle;

  return productsArchive.filter(function (product) {
    const matchesCategory =
      hasCategoryFilter && filters.categories.includes(product.category);

    const matchesVehicle =
      hasVehicleFilter && product.vehicleType.includes(filters.vehicle);

    const matchesPrice = product.price <= filters.maxPrice;

    let matchesChips;

    if (!hasCategoryFilter && !hasVehicleFilter) {
      matchesChips = true;
    } else {
      matchesChips = matchesCategory || matchesVehicle;
    }

    return matchesChips && matchesPrice;
  });
}
function applyFilters() {
  const filters = getActiveFilters();
  const filteredList = filterProducts(filters);

  updateProducts(filteredList);
}

if (priceSlider) {
  priceSlider.value = priceSlider.max;
  priceSlider.addEventListener("input", updatePriceSlider);
  updatePriceSlider();
}
if (filterModalBtn) {
  filterModalBtn.addEventListener("click", openFilterModal);
}
if (filterCloseBtn) {
  filterCloseBtn.addEventListener("click", closeFilterModal);
}
if (filterOverlay) {
  filterOverlay.addEventListener("click", function (e) {
    if (e.target === filterOverlay) {
      closeFilterModal();
    }
  });
}
for (let i = 0; i < filterSections.length; i++) {
  const header = filterSections[i].querySelector(".filter-section__header");
  header.addEventListener("click", function () {
    filterSections[i].classList.toggle("filter-section--open");
  });
}
for (let i = 0; i < filterChips.length; i++) {
  filterChips[i].addEventListener("click", function () {
    filterChips[i].classList.toggle("active");
  });
}
for (let i = 0; i < productsCategoryHome.length; i++) {
  productsCategoryHome[i].addEventListener("click", function () {
    productsCategoryHome[i].classList.toggle("active");

    const clickedCategory = productsCategoryHome[i].dataset.category;

    filterChips.forEach(function (chip) {
      if (chip.dataset.category === clickedCategory) {
        chip.classList.toggle("active");
      }
    });

    applyFilters();
  });
}
for (let i = 0; i < filterVehicleChips.length; i++) {
  filterVehicleChips[i].addEventListener("click", function () {
    for (let j = 0; j < filterVehicleChips.length; j++) {
      filterVehicleChips[j].classList.remove("filter-vehicle-chip--active");
    }
    filterVehicleChips[i].classList.add("filter-vehicle-chip--active");
  });
}
function resetAllFilters() {
  for (let i = 0; i < filterChips.length; i++) {
    filterChips[i].classList.remove("active");
  }
  for (let i = 0; i < productsCategoryHome.length; i++) {
    productsCategoryHome[i].classList.remove("active");
  }
  for (let i = 0; i < filterVehicleChips.length; i++) {
    filterVehicleChips[i].classList.remove("filter-vehicle-chip--active");
  }
  priceSlider.value = priceSlider.max;
  updatePriceSlider();
  updateProducts();
}
if (filterClearBtn) {
  filterClearBtn.addEventListener("click", resetAllFilters);
}
if (filterResetBtn) {
  filterResetBtn.addEventListener("click", resetAllFilters);
}
if (filterApplyBtn) {
  filterApplyBtn.addEventListener("click", function () {
    applyFilters();
    closeFilterModal();
  });
}
if (showAllProductsBtn) {
  showAllProductsBtn.addEventListener("click", resetAllFilters);
}
