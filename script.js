{
  document.getElementById("year").textContent = new Date().getFullYear();

  // Links to other sites open in a new tab.
  for (const a of document.querySelectorAll('a[href^="http"]')) {
    a.target = "_blank";
    a.rel = "noopener";
  }

  // Typeset the equations in the research asides.
  if (window.katex) {
    for (const el of document.querySelectorAll(".formula")) {
      try {
        katex.render(el.textContent.trim(), el, {
          throwOnError: false,
          displayMode: el.dataset.display === "true",
        });
      } catch (e) {}
    }
  }
}
