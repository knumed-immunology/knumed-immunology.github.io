(() => {
  const accounts = {
    sung: "ysung",
    seo: "iseo",
    lee: "jglee",
    kim: "yell_90",
    choi: "wooong0110",
  };

  for (const button of document.querySelectorAll("button[data-faculty-email]")) {
    const account = accounts[button.dataset.facultyEmail];
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (!account || !panel) continue;

    button.addEventListener("click", () => {
      const opening = panel.hidden;
      if (opening) {
        const address = account + "@" + "knu.ac.kr";
        const link = document.createElement("a");
        link.textContent = address;
        link.href = "mailto:" + address;
        panel.replaceChildren(link);
      } else {
        panel.replaceChildren();
      }
      panel.hidden = !opening;
      button.setAttribute("aria-expanded", String(opening));
    });
    button.hidden = false;
  }
})();
