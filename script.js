{
  document.getElementById("year").textContent = new Date().getFullYear();

  // Links to other sites open in a new tab.
  for (const a of document.querySelectorAll('a[href^="http"]')) {
    a.target = "_blank";
    a.rel = "noopener";
  }
}
