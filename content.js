function addIcon() {
  const keywords = ["accept", "agree", "terms", "conditions"];
  const elements = document.querySelectorAll("button, a, span");

  elements.forEach(el => {
    const text = el.innerText?.toLowerCase() || "";
    if (keywords.some(k => text.includes(k)) && !el.dataset.briefer) {
      el.dataset.briefer = "true";
      const icon = document.createElement("span");
      icon.innerHTML = " ⚖️";
      icon.style.cursor = "pointer";
      icon.title = "Click extension to summarize";
      el.appendChild(icon);
    }
  });
}

setTimeout(addIcon, 2000);