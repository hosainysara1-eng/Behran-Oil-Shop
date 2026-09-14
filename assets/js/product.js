const productUrl = new URLSearchParams(window.location.search);
const productID = Number(productUrl.get("id"));

const loadedProduct = productsArchive.find(function (product) {
  return product.id === productID;
});

if (!loadedProduct) {
  window.location.href = "products.html";
}

function renderInfo() {
  document.querySelector(".product-page__direction--original").innerHTML = "";
  document.querySelector(".product-page__direction--original").innerHTML =
    loadedProduct.category;

  document.querySelector(".product-main__info-title").innerHTML = "";
  document.querySelector(".product-main__info-title").innerHTML =
    loadedProduct.title;

  if (loadedProduct.availableInShop === 0) {
    document.querySelector(".product-main__info-availability").innerHTML = "";
    document
      .querySelector(".product-main__info-availability")
      .classList.remove("available");
    document
      .querySelector(".product-main__info-availability")
      .classList.add("un-availible");
    document.querySelector(".product-main__info-availability").innerHTML =
      "ناموجود در انبار";
  } else {
    document.querySelector(".product-main__info-availability").innerHTML = "";
    document
      .querySelector(".product-main__info-availability")
      .classList.add("available");
    document
      .querySelector(".product-main__info-availability")
      .classList.remove("un-availible");
    document.querySelector(".product-main__info-availability").innerHTML =
      "موجود در انبار";
  }

  document.querySelector(".product-main__info-subtitle").innerHTML = "";
  document.querySelector(".product-main__info-subtitle").innerHTML =
    loadedProduct.subtitle;

  document.querySelector(".product-main__description-text").innerHTML = "";
  document.querySelector(".product-main__description-text").innerHTML =
    loadedProduct.description;
}
function renderFeatures() {
  const featuresList = document.querySelector(".product-main__features-list");
  featuresList.innerHTML = "";

  loadedProduct.features.forEach(function (feature) {
    featuresList.insertAdjacentHTML(
      "beforeend",
      `
      <li class="product-main__feature">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="icon icon-tabler icons-tabler-outline icon-tabler-checkbox"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M9 11l3 3l8 -8" />
          <path
            d="M20 12v6a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h9"
          />
        </svg>
        ${feature}
      </li>
      `,
    );
  });
}
let productSizes;
let chosenSize;
function renderSizes() {
  const sizesContainer = document.querySelector(".product-main__sizes-options");
  sizesContainer.innerHTML = "";
  loadedProduct.sizes.forEach(function (size) {
    const price = calcSizePrice(loadedProduct, size.multiplier);
    sizesContainer.insertAdjacentHTML(
      "beforeend",
      `
      <button class="product-main__sizes-item" data-size="${size.size}">
        <img
          src="${size.img}"
          alt=""
          class="product-main__sizes-img"
        />
        <span class="product-main__sizes-label">${size.label}</span
        ><span class="product-main__sizes-price">${price.toLocaleString()} تومان</span>
      </button>
      `,
    );
  });
  chosenSize = loadedProduct.sizes[1];

  productSizes = document.querySelectorAll(".product-main__sizes-item");

  productSizes.forEach(function (sizeBtn, index) {
    if (index === 1) {
      sizeBtn.classList.add("active");
    }
    sizeBtn.addEventListener("click", function () {
      productSizes.forEach(function (btn) {
        btn.classList.remove("active");
      });

      sizeBtn.classList.add("active");

      chosenSize = loadedProduct.sizes.find(function (s) {
        return s.size === sizeBtn.dataset.size;
      });

      syncQuantityUI();
    });
  });
}
function renderPrice() {
  document.querySelector(".product-main__purchase-price strong").innerHTML = "";
  document.querySelector(".product-main__purchase-price strong").innerHTML =
    loadedProduct.price.toLocaleString();
}
function renderSpecs() {
  const specsRow = document.querySelectorAll(".product-extra__specs-row");

  specsRow.forEach(function (row) {
    const key = row.dataset.spec;

    const specValue = row.querySelector(".product-extra__specs-value");

    if (key && loadedProduct.specs[key] !== undefined) {
      specValue.textContent = loadedProduct.specs[key];
    }
  });
}
function generateStars(rating) {
  const fullStars = "★".repeat(rating);
  const emptyStars = "☆".repeat(5 - rating);
  return fullStars + emptyStars;
}
function renderReview() {
  const reviewContainer = document.querySelector(
    ".product-extra__reviews-list",
  );
  reviewContainer.innerHTML = "";
  loadedProduct.review.forEach(function (review) {
    reviewContainer.insertAdjacentHTML(
      "beforeend",
      `
      <li class="product-details__review-item">
        <img
          class="product-details__review-avatar"
          src="./source/images/user-profile.png"
          alt="علی محمدی"
        />

        <div class="product-details__review-body">
          <div class="product-details__review-header">
            <span class="product-details__review-author"
              >${review.name}</span
            >
            <span class="product-details__review-badge ${review.verifiedPurchase ? `active` : ``}"
              >${review.verifiedPurchase ? `خریدار ثابت محصول` : `خریدار محصول`}</span
            >
          </div>

          <div class="product-details__review-stars">${generateStars(review.rating)}</div>

          <p class="product-details__review-text">
           ${review.comment}
          </p>

            <span class="product-details__review-date">۱۴۰۳/۰۲/۲۱</span>
        </div>
      </li>
      `,
    );
  });
}
function renderReviewScores() {
  let sum = 0;

  for (let i = 0; i < loadedProduct.review.length; i++) {
    sum += loadedProduct.review[i].rating;
  }

  let average = sum / loadedProduct.review.length;

  average = Math.round(average * 10) / 10;

  document.querySelector(".product-extra__reviews-score--value").textContent =
    average;

  document.querySelector(".product-extra__reviews-count span").textContent =
    loadedProduct.review.length;

  document.querySelector(".product-main__rating-stars").textContent = average;
  document.querySelector(".product-main__rating-count").textContent =
    `(${loadedProduct.review.length} نظر کاربران)`;
}
let allImages;
let allDots;
function renderGallery() {
  const galleryContainer = document.querySelector(
    ".product-gallery__main-img--container",
  );
  const galleryPaginationContainer = document.querySelector(
    ".product-gallery__pagination-dots",
  );

  galleryContainer.innerHTML = "";
  galleryPaginationContainer.innerHTML = "";

  const galleryImages = [loadedProduct.img];

  loadedProduct.sizes.forEach(function (sizeImg) {
    galleryImages.push(sizeImg.img);
  });

  galleryImages.forEach(function (imgSrc, imgIndex) {
    const activeClass = imgIndex === 0 ? "active" : "";

    galleryContainer.insertAdjacentHTML(
      "beforeend",
      `
      <img
        src="${imgSrc}"
        alt=""
        class="product-gallery__main-img ${activeClass}"
        
      />
      `,
    );
    galleryPaginationContainer.insertAdjacentHTML(
      "beforeend",
      `
      <div class="product-gallery__pagination-dot ${activeClass}"></div>
      `,
    );
  });

  allImages = document.querySelectorAll(".product-gallery__main-img");
  allDots = document.querySelectorAll(".product-gallery__pagination-dot");
  imageIndex = 0;
}

function loadProductInfo() {
  renderInfo();
  renderFeatures();
  renderSizes();
  renderPrice();
  renderSpecs();
  renderReview();
  renderReviewScores();
  renderGallery();
  syncQuantityUI();
}

const addToWishListBtn = document.querySelector(
  ".product-gallery__add-to-wish-list--btn",
);
const arrowRight = document.querySelector(".product-gallery__arrow-right");
const arrowLeft = document.querySelector(".product-gallery__arrow-left");
const productDescOpenBtn = document.querySelector(
  ".product-main__description-open-btn",
);
const productDesc = document.querySelector(".product-main__info-description");
const productDescText = document.querySelector(
  ".product-main__description-text",
);
const productFeaturesOpenBtn = document.querySelector(
  ".product-main__features-open-btn",
);
const productFeatures = document.querySelector(".product-main__info-features");
const FeaturesList = document.querySelector(".product-main__features-list");
const prooductMainSizes = document.querySelector(".prooduct-main__info-sizes");
const sizesOptions = document.querySelector(".product-main__sizes-options");
const sizesOpenBtn = document.querySelector(".product-main__sizes-open-btn");
const addToBasketBtn = document.querySelector(
  ".product-main__purchase-add-to-basket--btn",
);
const quantityHandler = document.querySelector(
  ".product-main__purchase-quantity",
);
const qunatityMinus = document.querySelector(".product-main__quantity-minus");
const quantityValue = document.querySelector(".product-main__quantity-value");
const quantityPlus = document.querySelector(".product-main__quantity-plus");

let imageIndex = 0;

function addToWishList() {
  let isUnLiked = addToWishListBtn.className.includes("unliked");
  let likedSvg = `<svg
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
    /></svg>`;
  let unLikedSvg = `<svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="icon icon-tabler icons-tabler-outline icon-tabler-heart"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path
                  d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572"
                />
    </svg>`;
  if (isUnLiked) {
    addToWishListBtn.innerHTML = "";
    addToWishListBtn.innerHTML = likedSvg;
    addToWishListBtn.classList.remove("unliked");
    showToast("info", "موفقیت", "محصول به لیست مورد علاقه های کاربر اضافه شد");
  } else {
    addToWishListBtn.innerHTML = "";
    addToWishListBtn.innerHTML = unLikedSvg;
    addToWishListBtn.classList.add("unliked");
    showToast("info", "موفقیت", "محصول از لیست مورد علاقه های کاربر حذف شد");
  }
}

function showNextImage() {
  allImages.forEach(function (image) {
    image.classList.remove("active");
  });
  allDots.forEach(function (dot) {
    dot.classList.remove("active");
  });

  imageIndex++;

  if (imageIndex === allImages.length) {
    imageIndex = 0;
  }

  allImages[imageIndex].classList.add("active");
  allDots[imageIndex].classList.add("active");
}

function showPreviousImage() {
  allImages.forEach(function (image) {
    image.classList.remove("active");
  });
  allDots.forEach(function (dot) {
    dot.classList.remove("active");
  });

  if (imageIndex === 0) {
    imageIndex = allImages.length;
  }

  imageIndex--;

  allImages[imageIndex].classList.add("active");
  allDots[imageIndex].classList.add("active");
}

setInterval(showNextImage, 4000);

productDescText.style.maxHeight = "0px";
const gap = 10;
function toogleDescription() {
  let isClosed = productDesc.className.includes("closed");

  if (isClosed) {
    productDesc.classList.remove("closed");
    productDescText.style.maxHeight = productDescText.scrollHeight + "px";
    productDescText.style.marginTop = gap + "px";
  } else {
    productDesc.classList.add("closed");
    productDescText.style.maxHeight = 0 + "px";
    productDescText.style.marginTop = "0px";
  }
}

FeaturesList.style.maxHeight = "0px";
function toogleFeatures() {
  let isClosed = productFeatures.className.includes("closed");

  if (isClosed) {
    productFeatures.classList.remove("closed");
    FeaturesList.style.maxHeight = FeaturesList.scrollHeight + "px";
    FeaturesList.style.marginTop = gap + "px";
  } else {
    productFeatures.classList.add("closed");
    FeaturesList.style.maxHeight = 0 + "px";
    FeaturesList.style.marginTop = "0px";
  }
}

if (window.innerWidth >= 768) {
  sizesOptions.style.maxHeight = 207 + "px";
} else {
  sizesOptions.style.maxHeight = 154 + "px";
}

function toogleSizes() {
  let isClosed = prooductMainSizes.className.includes("closed");

  if (isClosed) {
    prooductMainSizes.classList.remove("closed");
    if (window.innerWidth >= 768) {
      sizesOptions.style.maxHeight = 207 + "px";
    } else {
      sizesOptions.style.maxHeight = 154 + "px";
    }
    sizesOptions.style.marginTop = gap + "px";
    sizesOptions.style.padding = "1rem 0.4rem";
  } else {
    prooductMainSizes.classList.add("closed");
    sizesOptions.style.maxHeight = 0 + "px";
    sizesOptions.style.marginTop = "0px";
    sizesOptions.style.padding = "0px";
  }
}

function syncQuantityUI() {
  const foundItemInBasket = usersBasket.find(function (basketItem) {
    return (
      basketItem.itemInBasketId === loadedProduct.id &&
      basketItem.sizeOfItemInBasket === chosenSize.size
    );
  });

  if (foundItemInBasket) {
    quantityValue.innerHTML = foundItemInBasket.numbersInBasket;
    quantityHandler.classList.add("active");
    addToBasketBtn.classList.remove("active");
  } else {
    quantityValue.innerHTML = 1;
    quantityHandler.classList.remove("active");
    addToBasketBtn.classList.add("active");
  }
}
function addToBasketFromProductPage() {
  updateBasket(loadedProduct.id, chosenSize.size);
  syncQuantityUI();
}
function reduceQuantityValue() {
  decreaseStock(loadedProduct.id, chosenSize.size);

  syncQuantityUI();
}
function addQuantityValue() {
  increaseStock(loadedProduct.id, chosenSize.size);

  syncQuantityUI();
}

addToWishListBtn.addEventListener("click", addToWishList);
arrowRight.addEventListener("click", showNextImage);
arrowLeft.addEventListener("click", showPreviousImage);
productDescOpenBtn.addEventListener("click", toogleDescription);
productFeaturesOpenBtn.addEventListener("click", toogleFeatures);
sizesOpenBtn.addEventListener("click", toogleSizes);
addToBasketBtn.addEventListener("click", addToBasketFromProductPage);
qunatityMinus.addEventListener("click", reduceQuantityValue);
quantityPlus.addEventListener("click", addQuantityValue);
