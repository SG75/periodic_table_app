import elements from "../data/elements.json" with { type: "json" };

const categories = new Set(
  elements.elements.map((element) => element.category),
);

console.log([...categories]);
