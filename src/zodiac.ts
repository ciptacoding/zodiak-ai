export type Element = "Fire" | "Earth" | "Air" | "Water";
export type Modality = "Cardinal" | "Fixed" | "Mutable";

export interface ZodiacSign {
  name: string;
  symbol: string;
  /** Inclusive start [month, day] of the sign's date range. */
  start: [number, number];
  /** Inclusive end [month, day] of the sign's date range. */
  end: [number, number];
  element: Element;
  modality: Modality;
  rulingPlanet: string;
  traits: string[];
  luckyColors: string[];
  luckyNumbers: number[];
}

// Date ranges use tropical (Western) astrology boundaries.
export const SIGNS: ZodiacSign[] = [
  {
    name: "Aries",
    symbol: "♈",
    start: [3, 21],
    end: [4, 19],
    element: "Fire",
    modality: "Cardinal",
    rulingPlanet: "Mars",
    traits: ["bold", "driven", "spontaneous", "competitive"],
    luckyColors: ["Crimson", "Scarlet"],
    luckyNumbers: [1, 9, 17],
  },
  {
    name: "Taurus",
    symbol: "♉",
    start: [4, 20],
    end: [5, 20],
    element: "Earth",
    modality: "Fixed",
    rulingPlanet: "Venus",
    traits: ["grounded", "patient", "loyal", "sensual"],
    luckyColors: ["Emerald", "Sage"],
    luckyNumbers: [2, 6, 24],
  },
  {
    name: "Gemini",
    symbol: "♊",
    start: [5, 21],
    end: [6, 20],
    element: "Air",
    modality: "Mutable",
    rulingPlanet: "Mercury",
    traits: ["curious", "witty", "adaptable", "social"],
    luckyColors: ["Yellow", "Citrine"],
    luckyNumbers: [5, 7, 14],
  },
  {
    name: "Cancer",
    symbol: "♋",
    start: [6, 21],
    end: [7, 22],
    element: "Water",
    modality: "Cardinal",
    rulingPlanet: "the Moon",
    traits: ["nurturing", "intuitive", "protective", "tender"],
    luckyColors: ["Silver", "Pearl White"],
    luckyNumbers: [2, 7, 20],
  },
  {
    name: "Leo",
    symbol: "♌",
    start: [7, 23],
    end: [8, 22],
    element: "Fire",
    modality: "Fixed",
    rulingPlanet: "the Sun",
    traits: ["radiant", "generous", "proud", "magnetic"],
    luckyColors: ["Gold", "Amber"],
    luckyNumbers: [1, 4, 19],
  },
  {
    name: "Virgo",
    symbol: "♍",
    start: [8, 23],
    end: [9, 22],
    element: "Earth",
    modality: "Mutable",
    rulingPlanet: "Mercury",
    traits: ["precise", "analytical", "helpful", "discerning"],
    luckyColors: ["Navy", "Slate"],
    luckyNumbers: [5, 14, 23],
  },
  {
    name: "Libra",
    symbol: "♎",
    start: [9, 23],
    end: [10, 22],
    element: "Air",
    modality: "Cardinal",
    rulingPlanet: "Venus",
    traits: ["balanced", "charming", "fair", "diplomatic"],
    luckyColors: ["Rose", "Sky Blue"],
    luckyNumbers: [6, 15, 24],
  },
  {
    name: "Scorpio",
    symbol: "♏",
    start: [10, 23],
    end: [11, 21],
    element: "Water",
    modality: "Fixed",
    rulingPlanet: "Pluto",
    traits: ["intense", "magnetic", "fearless", "perceptive"],
    luckyColors: ["Maroon", "Black"],
    luckyNumbers: [8, 11, 18],
  },
  {
    name: "Sagittarius",
    symbol: "♐",
    start: [11, 22],
    end: [12, 21],
    element: "Fire",
    modality: "Mutable",
    rulingPlanet: "Jupiter",
    traits: ["adventurous", "optimistic", "honest", "free-spirited"],
    luckyColors: ["Purple", "Turquoise"],
    luckyNumbers: [3, 9, 21],
  },
  {
    name: "Capricorn",
    symbol: "♑",
    start: [12, 22],
    end: [1, 19],
    element: "Earth",
    modality: "Cardinal",
    rulingPlanet: "Saturn",
    traits: ["ambitious", "disciplined", "resilient", "wise"],
    luckyColors: ["Charcoal", "Brown"],
    luckyNumbers: [4, 8, 22],
  },
  {
    name: "Aquarius",
    symbol: "♒",
    start: [1, 20],
    end: [2, 18],
    element: "Air",
    modality: "Fixed",
    rulingPlanet: "Uranus",
    traits: ["inventive", "independent", "visionary", "humane"],
    luckyColors: ["Electric Blue", "Indigo"],
    luckyNumbers: [4, 11, 29],
  },
  {
    name: "Pisces",
    symbol: "♓",
    start: [2, 19],
    end: [3, 20],
    element: "Water",
    modality: "Mutable",
    rulingPlanet: "Neptune",
    traits: ["dreamy", "compassionate", "artistic", "empathetic"],
    luckyColors: ["Seafoam", "Lavender"],
    luckyNumbers: [3, 7, 12],
  },
];

/** Returns the zodiac sign for a given month (1-12) and day (1-31). */
export function signForDate(month: number, day: number): ZodiacSign {
  for (const sign of SIGNS) {
    const [sm, sd] = sign.start;
    const [em, ed] = sign.end;
    if (sm <= em) {
      // Range within a single calendar year.
      const afterStart = month > sm || (month === sm && day >= sd);
      const beforeEnd = month < em || (month === em && day <= ed);
      if (afterStart && beforeEnd) return sign;
    } else {
      // Range wraps the new year (Capricorn).
      const afterStart = month > sm || (month === sm && day >= sd);
      const beforeEnd = month < em || (month === em && day <= ed);
      if (afterStart || beforeEnd) return sign;
    }
  }
  // Unreachable for valid dates, but keeps the return type total.
  return SIGNS[0];
}

export const ELEMENT_GLYPH: Record<Element, string> = {
  Fire: "🔥",
  Earth: "🌱",
  Air: "🜁",
  Water: "🌊",
};
