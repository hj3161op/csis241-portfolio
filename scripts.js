const cards = document.querySelectorAll(".card");
document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    const f = button.dataset.filter;
    cards.forEach(card => {
      const match = f === "all"
        || (f === "favorites" && card.dataset.favorite === "true")
        || card.dataset.type === f;
      card.hidden = !match;
    });
  });
});
