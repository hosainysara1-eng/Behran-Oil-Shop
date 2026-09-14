const userInfoArchive =
  JSON.parse(localStorage.getItem("usersInfoInDom")) || [];

const loginFormBtn = document.querySelector(".login-form__btn");
const loginUsernameInput = document.querySelector("#login-username");
const loginPasswordInput = document.querySelector("#login-password");
const passwordBtn = document.querySelector(".login-form__password-toggle");
const passwordBtnContainer = document.querySelector(
  ".login-form__password-btn",
);

function loginSubmitBtnHandler(event) {
  event.preventDefault();
  validateUsername();
  validatePassword();
}

function validateUsername() {
  let loginUsernameInputValue = loginUsernameInput.value;

  let foundUser = userInfoArchive.find(function (users) {
    return users.userName === loginUsernameInputValue;
  });
  if (foundUser) {
    validatePassword(foundUser.password);
  } else {
    showToast("error", "خطا", "حساب کاربری‌ای با این نام کاربری یافت نشد");
  }
}

function validatePassword(usernameValidateResult) {
  let loginPasswordInputValue = loginPasswordInput.value;

  if (usernameValidateResult) {
    let isPasswordCorrect = userInfoArchive.some(function (users) {
      return users.password === loginPasswordInputValue;
    });

    if (isPasswordCorrect) {
      showToast("success", "موفقیت", "در حال انتقال به حساب کاربری ...");
    } else {
      showToast("error", "خطا", "رمز عبور نادرست است");
    }
  }
}

function tooglePassword() {
  if (loginPasswordInput.type === "password") {
    loginPasswordInput.type = "text";
    passwordBtnContainer.innerHTML = "";
    passwordBtnContainer.innerHTML = `<svg
          class="login-form__password-toggle icon icon-tabler icons-tabler-outline icon-tabler-eye"
          xmlns="http://www.w3.org/2000/svg"
          width="20px"
          height="20px"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
          <path
            d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"
          />
        </svg>`;
  } else {
    loginPasswordInput.type = "password";
    passwordBtnContainer.innerHTML = "";
    passwordBtnContainer.innerHTML = `<svg
       class="login-form__password-toggle icon icon-tabler icons-tabler-outline icon-tabler-eye-off"
        xmlns="http://www.w3.org/2000/svg"
        width="20px"
        height="20px"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828" />
        <path
          d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87"
        />
        <path d="M3 3l18 18" />
      </svg>`;
  }
}

loginFormBtn.addEventListener("click", loginSubmitBtnHandler);
passwordBtnContainer.addEventListener("click", tooglePassword);
