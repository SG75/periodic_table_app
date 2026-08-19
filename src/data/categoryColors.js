export const categoryColors = {
  "diatomic nonmetal": "#a9def9",
  "polyatomic nonmetal": "#a9def9",
  "alkali metal": "#a7c957",
  "alkaline earth metal": "#dda15e",
  "noble gas": "#34a0a4",
  metalloid: "#4f772d",
  "transition metal": "#006d77",
  lanthanide: "#fb8500",
  actinide: "#ce4257",
  "post-transition metal": "#97a97c",
};

const categoryAliases = {
  "unknown, probably transition metal": "transition metal",
  "unknown, probably post-transition metal": "post-transition metal",
  "unknown, probably metalloid": "metalloid",
  "unknown, predicted to be noble gas": "noble gas",
  "unknown, but predicted to be an alkali metal": "alkali metal",
};

export const getCategoryColor = (category) => {
  const normalizedCategory = categoryAliases[category] || category;
  return categoryColors[normalizedCategory] || "#6c757d";
};
