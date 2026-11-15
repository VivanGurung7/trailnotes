export interface Trail {
  slug: string;
  name: string;
  region: string;
  difficulty: string;
  lengthKm: number;
  photo: string;
  summary: string;
}

export const trails: Trail[] = [
  { slug: "kas-plateau", name: "Kaas Plateau Loop", region: "Satara", difficulty: "Easy", lengthKm: 6, photo: "/trails/kaas.jpg", summary: "A flat loop through wildflower meadows, best in the monsoon." },
  { slug: "rajmachi-fort", name: "Rajmachi Fort Trek", region: "Lonavala", difficulty: "Medium", lengthKm: 9, photo: "/trails/rajmachi.jpg", summary: "A steady climb to two old forts with a view over the valley." },
  { slug: "harishchandragad", name: "Harishchandragad Summit", region: "Ahmednagar", difficulty: "Hard", lengthKm: 14, photo: "/trails/harishchandragad.jpg", summary: "A long day with a steep final ascent to a cliff-edge temple." },
  { slug: "tikona-peak", name: "Tikona Peak Walk", region: "Pune", difficulty: "Medium", lengthKm: 8, photo: "/trails/tikona.jpg", summary: "A short scramble to a triangular peak with open ridges." },
  { slug: "lohagad", name: "Lohagad Fort Walk", region: "Lonavala", difficulty: "Easy", lengthKm: 5, photo: "/trails/lohagad.jpg", summary: "A gentle path with stone steps and a museum at the top." },
];

export function getTrail(slug: string): Trail | undefined {
  return trails.find((t) => t.slug === slug);
}

