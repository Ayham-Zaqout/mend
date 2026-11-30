// Single source for specialties; `tone` maps to a .tone-* class in globals.css.
export const specialties = [
  { name: "General physician", iconUrl: "/images/specialties/General_physician.svg", tone: "blue" },
  { name: "Gynecologist", iconUrl: "/images/specialties/Gynecologist.svg", tone: "rose" },
  { name: "Dermatologist", iconUrl: "/images/specialties/Dermatologist.svg", tone: "amber" },
  { name: "Pediatricians", iconUrl: "/images/specialties/Pediatricians.svg", tone: "emerald" },
  { name: "Neurologist", iconUrl: "/images/specialties/Neurologist.svg", tone: "violet" },
  { name: "Gastroenterologist", iconUrl: "/images/specialties/Gastroenterologist.svg", tone: "sky" },
];

export const getSpecialty = (name) => specialties.find((s) => s.name === name);
export const getTone = (name) => getSpecialty(name)?.tone ?? "teal";
