const backToHome = document.querySelector(".auth-landing__backtohome-link");

backToHome.addEventListener("mouseenter", () => {
  backToHome.classList.add("animate__animated", "animate__bounce");
});

backToHome.addEventListener("animationend", () => {
  backToHome.classList.remove("animate__animated", "animate__bounce");
});
