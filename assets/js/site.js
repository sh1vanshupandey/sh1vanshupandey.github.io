// The dark theme remains the default; remember a visitor's choice.
(function () {
  const root = document.documentElement;
  const theme = document.querySelector(".theme-toggle");
  function syncTheme() {
    const light = root.dataset.theme === "light";
    if (theme) {
      const label = light ? "Switch to dark mode" : "Switch to light mode";
      theme.setAttribute("aria-label", label);
      theme.title = label;
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#faf9f6" : "#101923");
  }
  syncTheme();
  theme?.addEventListener("click", () => {
    const toLight = root.dataset.theme !== "light";
    if (toLight) root.dataset.theme = "light";
    else delete root.dataset.theme;
    try {
      if (toLight) localStorage.setItem("theme", "light");
      else localStorage.removeItem("theme");
    } catch (_) {}
    syncTheme();
  });
  document.querySelectorAll(".copy-email").forEach(button => {
    button.addEventListener("click", async () => {
      const email = button.dataset.copy;
      const announcement = button.querySelector(".sr-only");
      let success = false;
      try {
        await navigator.clipboard.writeText(email);
        success = true;
      } catch (_) {
        const input = document.createElement("textarea");
        input.value = email;
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        try { success = document.execCommand("copy"); } catch (_) {}
        input.remove();
        button.focus();
      }
      if (success) button.classList.add("copied");
      announcement.textContent = success ? "Email address copied" : "Could not copy email address";
      setTimeout(() => {
        button.classList.remove("copied");
        announcement.textContent = "";
      }, 1600);
    });
  });
})();
