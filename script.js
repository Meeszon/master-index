document.addEventListener("DOMContentLoaded", () => {
  const searchinput = document.getElementById("search-input");
  const sections = document.querySelectorAll(".grid section");
  const noMatchMessage = document.getElementById("no-match-message");

  searchinput.addEventListener("input", () => {
    const searchTerm = searchinput.value.toLowerCase();
    let foundMatch = false;
    sections.forEach((section) => {
      const sectionText = section.textContent.toLowerCase();
      if (sectionText.includes(searchTerm)) {
        section.classList.remove("is-hidden");
        foundMatch = true;
      } else {
        section.classList.add("is-hidden");
      }
    });
    if (!foundMatch) {
      noMatchMessage.classList.remove("is-hidden");
    } else {
      noMatchMessage.classList.add("is-hidden");
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (
    (event.key === "/" && !event.altKey && !event.ctrlKey && !event.metaKey) ||
    (event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey))
  ) {
    event.preventDefault();
    document.getElementById("search-input")?.focus();
  }
});
