// Header and footer are rendered here so they can be maintained in one place.
const headerRoot = document.getElementById("site-header");
const footerRoot = document.getElementById("site-footer");

headerRoot.innerHTML = `
  <header class="site-header">
    <div class="container nav-wrap">
      <a class="brand" href="#home" aria-label="Creative Digital Lab home">
        <span class="brand-mark" aria-hidden="true">✦</span>
        <span>Creative<span class="gradient-text">Digital Lab</span></span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation">
        <span aria-hidden="true">☰</span> <span class="menu-label">Menu</span>
      </button>
      <nav class="nav-links" id="primary-navigation" aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#work">Portfolio</a>
        <a class="nav-contact" href="#contact">Contact ↗</a>
      </nav>
    </div>
  </header>`;

const year = new Date().getFullYear();
footerRoot.innerHTML = `
  <footer class="site-footer">
    <div class="container footer-inner">
      <a class="brand" href="#home"><span class="brand-mark" aria-hidden="true">✦</span><span>Creative<span class="gradient-text">Digital Lab</span></span></a>
      <p>© ${year} Creative Digital Lab · Abdullah Arif. Made with creativity.</p>
      <div class="footer-links" aria-label="Footer navigation">
        <a href="#home">Back to top ↑</a>
        <a href="#contact">Contact</a>
      </div>
    </div>
  </footer>`;

// Accessible mobile navigation: keyboard and screen-reader state are kept in sync.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.getElementById("primary-navigation");
const menuLabel = document.querySelector(".menu-label");

function closeMenu() {
  navigation.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuLabel.textContent = "Menu";
}
menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
  menuLabel.textContent = isOpen ? "Menu" : "Close";
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMenu();
    menuButton.focus();
  }
});

// Mark the current section in the navigation for assistive technology.
const observedSections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navigation.querySelectorAll("a[href^='#']").forEach(link => {
        if (link.getAttribute("href") === `#${entry.target.id}`) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  observedSections.forEach(section => sectionObserver.observe(section));
}
