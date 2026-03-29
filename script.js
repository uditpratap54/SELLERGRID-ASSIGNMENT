const toggleButton = document.getElementById("toggleMode");
const criticalTags = document.querySelectorAll(".tag.danger, .priority-item, .task-item:first-child");

let highlighted = false;

if (toggleButton) {
  toggleButton.addEventListener("click", () => {
    highlighted = !highlighted;

    criticalTags.forEach((node) => {
      node.style.boxShadow = highlighted ? "0 0 0 3px rgba(180, 35, 24, 0.14)" : "none";
      node.style.transform = highlighted ? "translateY(-1px)" : "none";
    });

    toggleButton.textContent = highlighted ? "Reset highlights" : "Highlight priorities";
  });
}
