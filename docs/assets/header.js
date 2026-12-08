(() => {
  const header = document.querySelector(".masthead");
  function updateHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 0);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("pageshow", updateHeader);
})();
