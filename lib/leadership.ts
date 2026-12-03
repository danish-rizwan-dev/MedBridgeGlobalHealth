/**
 * Leadership team — single source of truth.
 *
 * Order is client-confirmed and must not be changed:
 *   1. Abdul Malik Khan  — Founder & Managing Director — 7 years
 *   2. Zaid Amir Khan    — Partner — 5 years
 *   3. Abdul Rauf        — Partner — 6 years
 *   4. Shahabaz Ashfaque — Partner — 6 years
 *
 * Photographs are the client's approved corporate portraits
 * (public/Picture, optimised to /images/leadership).
 *
 * Biographies are neutral placeholders derived only from the confirmed
 * designation + experience. Replace with approved copy via
 * messages/en.json & messages/ru.json (Leadership.members.<slug>.*).
 */
export type Leader = {
  slug: string;
  image: string;
  isFounder: boolean;
  experienceYears: number;
};

export const leaders: Leader[] = [
  {
    slug: "abdul-malik-khan",
    image: "/images/leadership/abdul-malik-khan.webp",
    isFounder: true,
    experienceYears: 7,
  },
  {
    slug: "zaid-amir-khan",
    image: "/images/leadership/zaid-amir-khan.webp",
    isFounder: false,
    experienceYears: 5,
  },
  {
    slug: "abdul-rauf",
    image: "/images/leadership/abdul-rauf.webp",
    isFounder: false,
    experienceYears: 6,
  },
  {
    slug: "shahabaz-ashfaque",
    image: "/images/leadership/shahabaz-ashfaque.webp",
    isFounder: false,
    experienceYears: 6,
  },
];

export function getLeader(slug: string): Leader | undefined {
  return leaders.find((l) => l.slug === slug);
}
