const signupUsername = document.querySelector("#signup-username");
const usernameError = document.querySelector(".signup-username__error");
const signupPhone = document.querySelector("#signup-number");
const phoneError = document.querySelector(".signup-phone__error");
const signupEmail = document.querySelector("#signup-email");
const emailError = document.querySelector(".signup-email__error");
const signupPassword = document.querySelector("#signup-password");
const passwordError = document.querySelector(".signup-password__error");
const passwordBtn = document.querySelector(".signup-form__password-toggle");
const passwordBtnContainer = document.querySelector(
  ".signup-form__password-btn",
);
const signupSubmitBtn = document.querySelector(".signup-form__btn");

let usersArchive = [];

const Chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";

let isUsernameConfirmed = false;
let isPhoneConfirmed = false;
let isEmailConfirmed = false;
let isPasswordConfirmed = false;

let newUsername;
let newPhone;
let newEmail;
let newPassword;

function validateInputs() {
  let usernameInputValue = signupUsername.value;
  let phoneInputValue = signupPhone.value;

  // * username-validation
  if (usernameInputValue.length < 5) {
    usernameError.classList.remove("hidden");
    isUsernameConfirmed = false;
  } else {
    usernameError.classList.add("hidden");
    isUsernameConfirmed = true;
    newUsername = usernameInputValue;
  }

  // * phone-validation
  let isCorrectLength = phoneInputValue.length === 11;
  let isvalidNum = phoneInputValue.startsWith("09");
  let isNum = !isNaN(phoneInputValue) && phoneInputValue.trim() !== "";

  if (isvalidNum) {
    if (isCorrectLength) {
      if (isNum) {
        phoneError.classList.add("hidden");
        isPhoneConfirmed = true;
        newPhone = phoneInputValue;
      } else {
        phoneError.classList.remove("hidden");
        phoneError.innerHTML = "شماره موبایل باید به صورت عددی باشد";
        isPhoneConfirmed = false;
      }
    } else {
      phoneError.classList.remove("hidden");
      phoneError.innerHTML = "شماره موبایل باید 11 کارکتر باشد";
      isPhoneConfirmed = false;
    }
  } else {
    phoneError.classList.remove("hidden");
    phoneError.innerHTML = "شماره موبایل باید با عدد 09 شروع شود";
    isPhoneConfirmed = false;
  }
}
function emailValidation() {
  let emailInputValue = signupEmail.value;

  let isValidEmail = emailInputValue.search("@gmail.com") !== -1;

  if (isValidEmail) {
    emailError.classList.add("hidden");
    isEmailConfirmed = true;
    newEmail = emailInputValue;
  } else {
    emailError.classList.remove("hidden");
    isEmailConfirmed = false;
  }
}
function passwordValidation() {
  let passwordInputValue = signupPassword.value;

  let hasChar = false;
  let hasNum = false;
  let matchedChar = 0;

  for (let i = 0; i < passwordInputValue.length; i++) {
    const password = passwordInputValue[i];

    if (Chars.includes(password)) {
      hasChar = true;
    }
    if (numberChars.includes(password)) {
      hasNum = true;
    }
  }

  if (hasChar) {
    matchedChar++;
  }
  if (hasNum) {
    matchedChar++;
  }

  if (matchedChar === 2 && passwordInputValue.length > 5) {
    passwordError.classList.add("hidden");
    isPasswordConfirmed = true;
    newPassword = passwordInputValue;
  } else {
    passwordError.classList.remove("hidden");
    isPasswordConfirmed = false;
  }
}
function tooglePassword() {
  if (signupPassword.type === "password") {
    signupPassword.type = "text";
    passwordBtnContainer.innerHTML = "";
    passwordBtnContainer.innerHTML = `<svg
                  class="signup-form__password-toggle icon icon-tabler icons-tabler-outline icon-tabler-eye"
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
    signupPassword.type = "password";
    passwordBtnContainer.innerHTML = "";
    passwordBtnContainer.innerHTML = `<svg
               class="signup-form__password-toggle icon icon-tabler icons-tabler-outline icon-tabler-eye-off"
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
function confirmSignup(event) {
  event.preventDefault();
  if (
    isUsernameConfirmed &&
    isPhoneConfirmed &&
    isEmailConfirmed &&
    isPasswordConfirmed
  ) {
    showToast("success", "موفقیت", "حساب کاربری شما با موفقیت ساخته شد");
    let newUserInfo = {
      id: Math.floor(Math.random() * 10000),
      userName: newUsername,
      phoneNumber: newPhone,
      email: newEmail,
      password: newPassword,
    };
    usersArchive.push(newUserInfo);
    localStorage.setItem("usersInfoInDom", JSON.stringify(usersArchive));
    signupEmail.value = "";
    signupPassword.value = "";
    signupPhone.value = "";
    signupUsername.value = "";
  } else {
    validateInputs();
    emailValidation();
    passwordValidation();
    showToast("error", "خطا", "لطفا همه فیلد هارا به درستی تکمیل کنید");
  }
}

signupUsername.addEventListener("input", validateInputs);
signupPhone.addEventListener("input", validateInputs);
signupEmail.addEventListener("input", emailValidation);
signupPassword.addEventListener("input", passwordValidation);
passwordBtnContainer.addEventListener("click", tooglePassword);
signupSubmitBtn.addEventListener("click", confirmSignup);
