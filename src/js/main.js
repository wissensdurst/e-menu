// ...existing code...
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".lang-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      // store preference and proceed (adjust redirect as needed)
      localStorage.setItem("preferredLanguage", lang);
      console.log("Language selected:", lang);
      // If you have per-language pages, uncomment the next line:
      // location.href = `./${lang}/index.html`;
    });
  });
});
// ...existing code...
