const field = document.querySelector("#keywords");
const count = document.querySelector("#match-count");
const topics = [...document.querySelectorAll("[data-topic]")].map((item) => ({
  item,
  text: item.textContent.toLocaleLowerCase(),
}));

field.addEventListener("input", () => {
  const query = field.value.toLocaleLowerCase().trim().split(/\s+/u);
  let matching = 0;
  for (const { item, text } of topics) {
    const visible = query.every((word) => text.includes(word));
    item.hidden = !visible;
    if (visible) matching++;
  }
  count.textContent = field.value.trim() ? `${matching} ${field.dataset.unit}` : "";
});
