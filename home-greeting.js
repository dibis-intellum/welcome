(function () {
  // ✅ Change this selector to the element that wraps your hero/banner.
  // To find it: Inspect the hero image, then pick a stable parent container class/id.
  const HERO_SELECTOR = '.pgcomponent--hero, .hero, .homepage-hero, .banner, [data-testid="hero"]';

  function getHeroEl() {
    return document.querySelector(HERO_SELECTOR);
  }

  function getFirstName() {
    // Requires PII enabled on frontend data layer
    return window.IntellumDataLayer?.user?.first_name?.trim() || "";
  }

  function injectGreeting() {
    const hero = getHeroEl();
    if (!hero) return false;

    // Ensure hero container can position absolute children
    const style = window.getComputedStyle(hero);
    if (style.position === "static") {
      hero.style.position = "relative";
    }

    // Prevent duplicates
    if (hero.querySelector("#homeHeroGreeting")) return true;

    const firstName = getFirstName();
    const text = firstName ? `Welcome back, ${firstName} 👋` : "Welcome back 👋";

    const el = document.createElement("div");
    el.id = "homeHeroGreeting";
    el.textContent = text;

    hero.appendChild(el);
    return true;
  }

  // Try immediately, then keep trying briefly in case hero/data loads late
  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    if (injectGreeting() || tries >= 40) clearInterval(timer); // ~4s max
  }, 100);
})();
