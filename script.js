// Theme toggle (remembers choice) + mobile menu + active nav link
(function () {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved) root.setAttribute("data-theme", saved);

  document.addEventListener("DOMContentLoaded", function () {
    const themeBtn = document.getElementById("theme-toggle");
    const setIcon = () => {
      themeBtn.textContent = root.getAttribute("data-theme") === "dark" ? "☀" : "☾";
    };
    setIcon();
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      setIcon();
    });

    const menuBtn = document.getElementById("menu-toggle");
    const links = document.getElementById("nav-links");
    menuBtn.addEventListener("click", () => links.classList.toggle("open"));

    // Highlight the current page in the navbar
    const page = location.pathname.split("/").pop() || "index.html";
    links.querySelectorAll("a").forEach((a) => {
      if (a.getAttribute("href") === page) a.classList.add("active");
    });

    // Auto-fill footer year
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  });
})();
