/* =========================================
   AUTO GOLDEN BORDER RUNNER
========================================= */

const authButtons = document.querySelectorAll(
  ".auth-landing__main-login, .auth-landing__main-signup",
);

/* تنظیمات */
const ANIMATION_DURATION = 1800;
const FADE_DURATION = 350;
const DELAY_BETWEEN_BUTTONS = 250;

/*
 * ساخت افکت برای هر دکمه
 */
function createBorderRunner(button) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");

  svg.classList.add("auth-border-runner");

  svg.setAttribute("preserveAspectRatio", "none");

  /*
   * دنباله
   */
  const trail = [];

  const trailCount = 9;

  for (let i = 0; i < trailCount; i++) {
    const circle = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "circle",
    );

    circle.classList.add("auth-border-runner__trail");

    const radius = Math.max(1, 2.8 - i * 0.25);

    circle.setAttribute("r", radius);

    trail.push(circle);

    svg.appendChild(circle);
  }

  /*
   * نقطه اصلی
   */
  const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");

  dot.classList.add("auth-border-runner__dot");

  dot.setAttribute("r", "3.2");

  svg.appendChild(dot);

  button.appendChild(svg);

  return {
    svg,
    dot,
    trail,
  };
}

/*
 * موقعیت نقطه روی Border
 */
function getBorderPosition(progress, width, height, radius) {
  const cornerLength = (Math.PI * radius) / 2;

  const topLength = width - radius * 2;

  const rightLength = height - radius * 2;

  const bottomLength = width - radius * 2;

  const leftLength = height - radius * 2;

  const perimeter =
    topLength +
    cornerLength +
    rightLength +
    cornerLength +
    bottomLength +
    cornerLength +
    leftLength +
    cornerLength;

  let distance = progress * perimeter;

  let x;
  let y;

  /* ─────────────
       TOP
    ───────────── */

  if (distance < topLength) {
    x = radius + distance;
    y = 0;
  } else if (distance < topLength + cornerLength) {
    /* ─────────────
       TOP RIGHT
    ───────────── */
    distance -= topLength;

    const angle = -Math.PI / 2 + distance / radius;

    x = width - radius + Math.cos(angle) * radius;

    y = radius + Math.sin(angle) * radius;
  } else if (distance < topLength + cornerLength + rightLength) {
    /* ─────────────
       RIGHT
    ───────────── */
    distance -= topLength + cornerLength;

    x = width;

    y = radius + distance;
  } else if (distance < topLength + cornerLength + rightLength + cornerLength) {
    /* ─────────────
       BOTTOM RIGHT
    ───────────── */
    distance -= topLength + cornerLength + rightLength;

    const angle = distance / radius;

    x = width - radius + Math.cos(angle) * radius;

    y = height - radius + Math.sin(angle) * radius;
  } else if (
    /* ─────────────
       BOTTOM
    ───────────── */
    distance <
    topLength + cornerLength + rightLength + cornerLength + bottomLength
  ) {
    distance -= topLength + cornerLength + rightLength + cornerLength;

    x = width - radius - distance;

    y = height;
  } else if (
    /* ─────────────
       BOTTOM LEFT
    ───────────── */
    distance <
    topLength +
      cornerLength +
      rightLength +
      cornerLength +
      bottomLength +
      cornerLength
  ) {
    distance -=
      topLength + cornerLength + rightLength + cornerLength + bottomLength;

    const angle = Math.PI / 2 + distance / radius;

    x = radius + Math.cos(angle) * radius;

    y = height - radius + Math.sin(angle) * radius;
  } else if (
    /* ─────────────
       LEFT
    ───────────── */
    distance <
    topLength +
      cornerLength +
      rightLength +
      cornerLength +
      bottomLength +
      cornerLength +
      leftLength
  ) {
    distance -=
      topLength +
      cornerLength +
      rightLength +
      cornerLength +
      bottomLength +
      cornerLength;

    x = 0;

    y = height - radius - distance;
  } else {
    /* ─────────────
       TOP LEFT
    ───────────── */
    distance -=
      topLength +
      cornerLength +
      rightLength +
      cornerLength +
      bottomLength +
      cornerLength +
      leftLength;

    const angle = Math.PI + distance / radius;

    x = radius + Math.cos(angle) * radius;

    y = radius + Math.sin(angle) * radius;
  }

  return {
    x,
    y,
  };
}

/*
 * اجرای یک دور روی یک دکمه
 */
function animateButton(button, runner) {
  return new Promise((resolve) => {
    const { svg, dot, trail } = runner;
    button.classList.add("is-active");
    const width = button.clientWidth;

    const height = button.clientHeight;

    const radius = 9;

    const startTime = performance.now();

    svg.style.opacity = "1";

    function frame(currentTime) {
      const elapsed = currentTime - startTime;

      /*
       * progress:
       * 0 → 1
       */
      const progress = Math.min(elapsed / ANIMATION_DURATION, 1);

      /*
       * حرکت نرم‌تر
       */
      const easedProgress = progress;

      /*
       * نقطه اصلی
       */
      const position = getBorderPosition(easedProgress, width, height, radius);

      dot.setAttribute("cx", position.x);

      dot.setAttribute("cy", position.y);

      /*
       * دنباله
       */
      trail.forEach((circle, index) => {
        const offset = (index + 1) * 0.007;

        let trailProgress = easedProgress - offset;

        if (trailProgress < 0) {
          trailProgress = 0;
        }

        const trailPosition = getBorderPosition(
          trailProgress,
          width,
          height,
          radius,
        );

        circle.setAttribute("cx", trailPosition.x);

        circle.setAttribute("cy", trailPosition.y);

        /*
         * هرچه عقب‌تر:
         * کوچک‌تر و محوتر
         */
        circle.style.opacity = Math.max(0, 0.55 - index * 0.055);
      });

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        /*
         * یک دور کامل شد
         *
         * حالا محوش کن
         */
        svg.style.opacity = "0";

        button.classList.remove("is-active");

        setTimeout(() => {
          resolve();
        }, FADE_DURATION);
      }
    }

    requestAnimationFrame(frame);
  });
}

/*
 * ساخت Runner برای همه دکمه‌ها
 */
const runners = Array.from(authButtons).map((button) =>
  createBorderRunner(button),
);

/*
 * اجرای بی‌نهایت
 *
 * ورود
 * ↓
 * ثبت نام
 * ↓
 * ورود
 * ↓
 * ...
 */
async function startBorderSequence() {
  let index = 0;

  while (true) {
    const button = authButtons[index];

    const runner = runners[index];

    /*
     * اجرای یک دور
     */
    await animateButton(button, runner);

    /*
     * فاصله کوتاه
     */
    await new Promise((resolve) => setTimeout(resolve, DELAY_BETWEEN_BUTTONS));

    /*
     * رفتن به دکمه بعدی
     */
    index = (index + 1) % authButtons.length;
  }
}

/*
 * شروع بعد از Load شدن صفحه
 */
window.addEventListener("load", () => {
  /*
   * یه مکث خیلی کوتاه
   * تا صفحه اول کامل دیده بشه
   */
  setTimeout(startBorderSequence, 700);
});
