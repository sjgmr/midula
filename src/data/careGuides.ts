export interface CareGuide {
  id: string;
  category: string;
  title: string;
  summary: string;
  image: string;
  videoUrl?: string;
  readTime: string;
  steps: string[];
  tip: string;
}

const px = (id: number, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const CARE_GUIDES: CareGuide[] = [
  {
    id: "beginner-aquarium",
    category: "Beginner Guide",
    title: "Starting Your First Aquarium",
    summary: "Essential tank sizing, cycling, filtration and acclimation habits before adding fish.",
    image: px(36851956),
    readTime: "4 min read",
    steps: [
      "Choose a stable location away from direct afternoon sunlight and heavy vibration.",
      "Rinse substrate and decor with clean water before filling — never use soap or detergents.",
      "Install a gentle filter suited to your tank volume and run the tank before stocking fish.",
      "Acclimate newly arrived fish slowly by floating the sealed bag for 15–20 minutes.",
    ],
    tip: "Start with hardy community species such as guppies, platies, or zebra danios.",
  },
  {
    id: "guppy-care",
    category: "Guppy Care",
    title: "Keeping Fancy Guppies Thriving",
    summary: "Water cleanliness, balanced feeding and plant cover tips for vibrant livebearers.",
    image: px(36426327),
    videoUrl: "https://www.youtube.com/watch?v=Kv2Ib_ttIMc",
    readTime: "3 min read",
    steps: [
      "Keep guppies in peaceful community setups without aggressive fin-nippers.",
      "Provide floating or dense aquatic plants to give fry and females safe hiding spots.",
      "Feed small portions twice daily using high-protein flakes or live Moina culture.",
      "Perform regular partial water changes using dechlorinated, temperature-matched water.",
    ],
    tip: "Avoid overfeeding — uneaten food quickly lowers water quality.",
  },
  {
    id: "betta-care",
    category: "Betta Care",
    title: "Dedicated Betta Fish Setup",
    summary: "Flow control, tankmates and resting leaf essentials for flowing-fin bettas.",
    image: px(2564496),
    readTime: "3 min read",
    steps: [
      "House male bettas individually to prevent stress and territorial fighting.",
      "Use gentle filtration so long flowing fins are never pushed by strong currents.",
      "Add broad-leaf plants near the surface where bettas can rest comfortably.",
      "Keep a secure lid — bettas are capable jumpers when startled.",
    ],
    tip: "A calm, planted tank brings out natural fin posture and richer colouration.",
  },
  {
    id: "feeding-live-moina",
    category: "Feeding Guide",
    title: "Live Moina & Artemia Nutrition",
    summary: "Why natural live food accelerates fry growth and conditions breeding adults.",
    image: px(37431486),
    videoUrl: "https://www.youtube.com/watch?v=NDsRFq-HTw4",
    readTime: "4 min read",
    steps: [
      "Offer small portions of rinsed live Moina to guppy, betta, and zebra fry.",
      "Hatch Peqon Artemia capsules cleanly with aeration and separate shells before feeding.",
      "Alternate live feeds with balanced Spirulina and Artemia flakes for complete nutrition.",
      "Watch our Malayalam papaya-leaf Moina tutorial on YouTube for easy home culturing.",
    ],
    tip: "Never pour culture water directly into your display aquarium — strain gently first.",
  },
  {
    id: "water-quality",
    category: "Maintenance",
    title: "Simple Weekly Water Maintenance",
    summary: "A calm routine for crystal-clear water and stress-free fish year-round.",
    image: px(38852348),
    readTime: "3 min read",
    steps: [
      "Change 20–30% of the water weekly instead of replacing 100% at once.",
      "Rinse mechanical filter sponges in removed tank water to protect beneficial bacteria.",
      "Trim decaying plant leaves and siphon visible debris from the substrate surface.",
      "Check fish activity and appetite daily — early observation prevents issues.",
    ],
    tip: "Consistent small maintenance beats infrequent deep cleans.",
  },
  {
    id: "shrimp-care",
    category: "Shrimp Care",
    title: "Moss-Rich Freshwater Shrimp Tanks",
    summary: "Keeping ornamental shrimps safe, grazing and breeding comfortably.",
    image: px(33445023),
    readTime: "3 min read",
    steps: [
      "Avoid housing dwarf shrimps with larger predatory or aggressive fish.",
      "Add aquatic mosses and driftwood to create natural biofilm grazing surfaces.",
      "Cover filter intakes with fine sponge guards so baby shrimp stay safe.",
      "Acclimate shrimps slowly — they are sensitive to sudden water parameter shifts.",
    ],
    tip: "Stable water conditions matter more than frequent chemical adjustments.",
  },
];
