export const people = (count) =>
  Array.from({ length: count }, (_, i) => ({
    id: `p${i}`,
    name: `Person ${i}`,
    role: i % 3 ? "Editor" : "Viewer",
  }));

export const options = (count) =>
  Array.from({ length: count }, (_, i) => ({ value: `o${i}`, label: `Option ${i}` }));
