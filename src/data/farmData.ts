// Data mirrored from https://github.com/tkyaseen/midhula (src/data/farmData.ts)
export const WHATSAPP_NUMBER = "918129120437";
export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
export const buildFishEnquiryMessage = (fishName: string) =>
  `Hello Midhula Farm Hut, I am interested in ${fishName}. Could you please share current availability, price and delivery details?`;

export const BRAND = {
  name: "Midhula Farm Hut",
  tagline: "Ornamental Fish Farm & Live Feeds · Thrissur, Kerala",
  founderHandle: "@t_a_l_l___b_u_d_d_y",
  founderInstagramUrl: "https://www.instagram.com/t_a_l_l___b_u_d_d_y/",
  storyQuote:
    "While others saw just fish, I saw my future. What started as a passion has now grown into my home, my dream, and my identity. Named with love in honor of my sister, Midhula, today that dream proudly stands as Midhula Farm Hut.",
  storyQuoteUrl: "https://www.youtube.com/post/Ugkxcpnm6u7WU8VyqiUPWY3wn8XP0TBix8P1",
  address: "Nooluvally, Mupliyam–Chembuchira Road, Chembuchira, Thrissur – 680684, Kerala, India",
  shortLocation: "Nooluvally, Chembuchira · Thrissur, Kerala",
  primaryPhoneDisplay: "+91 81291 20437",
  primaryPhoneHref: "tel:+918129120437",
  secondaryPhoneDisplay: "+91 86064 28768",
  secondaryPhoneHref: "tel:+918606428768",
  email: "midhulafarmhut@gmail.com",
  emailHref: "mailto:midhulafarmhut@gmail.com",
  googleMapsUrl: "https://maps.app.goo.gl/p2U7QPN2D6KcnkoA9",
  googleBusinessUrl: "https://g.page/midhula-farm-hut",
  hours: "Open 24 hours · Monday – Sunday",
  ratings: { google: "4.7/5 · 120 reviews", justdial: "4.6/5 · 121 ratings" },
  shippingNote:
    "Live ornamental fish are packed with oxygen for Kerala & All-India courier dispatch. Exact dispatch days, minimum order requirements, courier charges, and live-arrival / DOA handling terms are confirmed directly via WhatsApp (+91 81291 20437) prior to dispatch.",
  social: {
    youtube: { url: "https://www.youtube.com/channel/UCUtYMR_G5RFADsxhUkESfoQ", handle: "@Midhula_Farm_Hut", subscribers: "91.6K", videos: "729" },
    instagram: { url: "https://www.instagram.com/midhula_farm_hut/", handle: "@midhula_farm_hut", followers: "28.7K+", posts: "1,591" },
    facebook: { url: "https://www.facebook.com/people/Midhula-Farm-Hut/100064083908669/", followers: "28K+" },
  },
};

export const TRUST_HIGHLIGHTS = [
  { id: "kerala-farm", label: "Thrissur, Kerala", value: "Nooluvally Farm", detail: "Ornamental & edible fish breeding farm in Chembuchira (680684)" },
  { id: "youtube", label: "YouTube Community", value: "91.6K Subscribers", detail: "729 Malayalam fish care, breeding & live-feed guides on @Midhula_Farm_Hut" },
  { id: "instagram", label: "Instagram & Facebook", value: "28.7K+ Followers", detail: "Regular farm updates, breeding reels & community posts on @midhula_farm_hut" },
  { id: "whatsapp", label: "Live Batch Support", value: "Direct WhatsApp", detail: "Real-time batch photos, pricing & stock confirmation on +91 81291 20437" },
  { id: "delivery", label: "Delivery Coverage", value: "Kerala & All-India", detail: "Oxygen-packed live fish courier; dispatch schedule confirmed on enquiry" },
];

export type FishCategory = "All" | "Guppies" | "Platies" | "Cichlids" | "Swordtails" | "Shrimp" | "Live Food & Feeds" | "Bettas & Zebras" | "Monster & Edible Fish";
export const FISH_CATEGORIES: FishCategory[] = ["All", "Guppies", "Platies", "Cichlids", "Swordtails", "Shrimp", "Live Food & Feeds", "Bettas & Zebras", "Monster & Edible Fish"];

const px = (id: number, w = 900) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export interface FishItem { id: string; name: string; category: Exclude<FishCategory, "All">; shortDescription: string; careNote: string; availabilityLabel: string; imageSrc: string; imageAlt: string; }

export const FISH_COLLECTION: FishItem[] = [
  { id: "fancy-guppies", name: "Fancy Guppies", category: "Guppies", shortDescription: "Multiple fancy guppy varieties and healthy fry raised in natural Thrissur outdoor and tank conditions.", careNote: "Peaceful community livebearer · Beginner friendly", availabilityLabel: "Confirm current strains on WhatsApp", imageSrc: px(36426327), imageAlt: "Colorful fancy guppies swimming in a planted aquarium" },
  { id: "red-platy-varieties", name: "Red Platy & Varieties", category: "Platies", shortDescription: "Hardy, active platies including rich Red Platy batches suited for planted tanks and home aquariums.", careNote: "Peaceful community fish · Thrives in groups", availabilityLabel: "Confirm current batch on WhatsApp", imageSrc: px(36531347), imageAlt: "Vibrant red and pink platies in a home aquarium" },
  { id: "polar-blue-cichlids", name: "Polar Blue Parrot & Cichlids", category: "Cichlids", shortDescription: "Featured farm varieties including Polar Blue Parrot Cichlid, Green Terror, Red Jewel, and periodic baby combo batches.", careNote: "Semi-aggressive · Best kept with compatible tankmates", availabilityLabel: "Confirm current batch on WhatsApp", imageSrc: px(38852348), imageAlt: "Cichlids swimming in a lush planted freshwater aquarium" },
  { id: "swordtails", name: "Swordtails", category: "Swordtails", shortDescription: "Graceful livebearers recognized by their vivid coloration and elongated lower tail sword fin.", careNote: "Active swimmer · Ideal for spacious planted tanks", availabilityLabel: "Confirm current batch on WhatsApp", imageSrc: px(21847410), imageAlt: "Vibrant swordtail fish among green aquatic plants" },
  { id: "freshwater-shrimp-crayfish", name: "Freshwater Shrimps, Crayfish & Crabs", category: "Shrimp", shortDescription: "Freshwater ornamental shrimps (including ₹30 budget varieties), crayfish and crabs suited for moss-rich planted tanks and hobby setups.", careNote: "Keep shrimps apart from larger predatory fish", availabilityLabel: "Confirm current batch on WhatsApp", imageSrc: px(33445023), imageAlt: "Freshwater shrimp grazing on aquatic moss" },
  { id: "monster-edible-fish", name: "Monster & Edible Fish", category: "Monster & Edible Fish", shortDescription: "Alligator Gar, Redtail Catfish, Koi Carp and edible fish breeding — for monster-fish keepers, pond owners and food-fish farmers.", careNote: "Large setups only · Ask us for tank/pond sizing advice", availabilityLabel: "Confirm current stock on WhatsApp", imageSrc: px(32072434), imageAlt: "Koi carp swimming among lily pads in a pond" },
  { id: "widow-tetra", name: "Widow Tetra & Community Fish", category: "Bettas & Zebras", shortDescription: "Peaceful schooling community fish including Widow Tetra — a lively addition to planted community tanks alongside zebras and bettas.", careNote: "Peaceful schooler · Best in groups of 6+", availabilityLabel: "Confirm current batch on WhatsApp", imageSrc: px(36851956), imageAlt: "Neon tetras swimming among driftwood and aquatic plants" },
  { id: "moina-live-culture", name: "Moina Live Culture", category: "Live Food & Feeds", shortDescription: "Nutrient-rich live Moina starter culture for raising guppy fry, bettas, and small ornamental fish — paired with our papaya-leaf guide.", careNote: "Natural high-protein live food for fry & adults", availabilityLabel: "Confirm culture batch on WhatsApp", imageSrc: px(37431486), imageAlt: "Live food culture alongside green aquatic plants" },
  { id: "artemia-spirulina-feeds", name: "Artemia Capsules & Spirulina Flakes", category: "Live Food & Feeds", shortDescription: "Peqon Artemia (brine shrimp) hatching capsules alongside Artemia and Spirulina flakes for vibrant color and healthy growth.", careNote: "Easy fry hatching & daily conditioning diet", availabilityLabel: "Enquire anytime on WhatsApp", imageSrc: px(14379626), imageAlt: "Small ornamental fish schooling in a planted tank" },
  { id: "green-zebra-fish", name: "Green Zebra / Glow Zebra Fish", category: "Bettas & Zebras", shortDescription: "Active, glowing Green Zebra danios — subject of Midhula Farm Hut's most-watched Malayalam breeding tutorial (235K+ views).", careNote: "Peaceful active schooler · Thrives in groups", availabilityLabel: "Confirm current batch on WhatsApp", imageSrc: px(16060331), imageAlt: "Schooling green zebra danios in a planted tank" },
  { id: "betta-fish", name: "Ornamental Betta Fish", category: "Bettas & Zebras", shortDescription: "Showy, flowing-fin Betta varieties showcased across our farm updates — calm centerpiece fish for dedicated planted setups.", careNote: "Keep male Bettas solo · Gentle filtration preferred", availabilityLabel: "Confirm current batch on WhatsApp", imageSrc: px(2564496), imageAlt: "Ornamental betta fish with flowing colorful fins" },
];

export const DELIVERY_STEPS = [
  { stepNumber: "01", title: "Choose Your Varieties", description: "Browse fish varieties, freshwater invertebrates, or live food cultures. Use the quick WhatsApp button or build a combined Enquiry List." },
  { stepNumber: "02", title: "Contact the Farm Directly", description: "Message Midhula Farm Hut on WhatsApp (+91 81291 20437) with your selection and delivery city or pin code in Kerala or across India." },
  { stepNumber: "03", title: "Confirm Stock, Packing & Dispatch", description: "We share current batch availability, pricing, oxygen-packing dispatch days, courier fees, and handling terms with you before confirming your order." },
];

export const YOUTUBE_GUIDES = [
  { id: "green-zebra-breeding", videoId: "QX29cm7MyLs", topic: "Fish Breeding", title: "Green Zebra Breeding Guide (Malayalam)", viewsLabel: "235K+ views", url: "https://www.youtube.com/watch?v=QX29cm7MyLs", summary: "Step-by-step Malayalam breeding setup and egg-care tips for Green Zebra / Glow Zebra fish." },
  { id: "moina-papaya-leaf", videoId: "NDsRFq-HTw4", topic: "Moina Culture", title: "Moina Live Culture Using Papaya Leaf", viewsLabel: "185K+ views", url: "https://www.youtube.com/watch?v=NDsRFq-HTw4", summary: "Practical natural way to grow thriving Moina live food for healthy guppy and ornamental fry." },
  { id: "artemia-hatching", videoId: "gBHRU-Lm16I", topic: "Artemia Hatching", title: "Peqon Artemia Capsule & Correct Hatching Method", viewsLabel: "136K+ views", url: "https://www.youtube.com/watch?v=gBHRU-Lm16I", summary: "Reliable brine shrimp hatching steps for beginner and experienced breeders." },
  { id: "guppy-buying-guide", videoId: "Kv2Ib_ttIMc", topic: "Guppy Care", title: "Guppy Buying & Tank Selection Guide", viewsLabel: "Malayalam Guide", url: "https://www.youtube.com/watch?v=Kv2Ib_ttIMc", summary: "What beginners should inspect before buying guppies and preparing a healthy tank." },
  { id: "artemia-spirulina-flakes", videoId: "fe6TWzJuCHg", topic: "Fish Feeds", title: "Artemia & Spirulina Flakes Fish Food Guide", viewsLabel: "14.8K+ views", url: "https://www.youtube.com/watch?v=fe6TWzJuCHg", summary: "Overview of balanced daily flake nutrition for guppies and small ornamental fish." },
  { id: "multi-species-showcase", videoId: "6mtpcGiUBJE", topic: "Farm Varieties", title: "Platy, Betta, Zebra, Swordtail & Polar Blue Showcase", viewsLabel: "18.3K+ views", url: "https://www.youtube.com/watch?v=6mtpcGiUBJE", summary: "Multi-species care and management walkthrough across Midhula Farm Hut varieties." },
];

export const COMMUNITY_HIGHLIGHTS = [
  { id: "post-origin-story", platform: "YouTube Community", title: "Named with love in honor of Midhula", excerpt: "\"What started as a passion has now grown into my home, my dream, and my identity...\"", url: "https://www.youtube.com/post/Ugkxcpnm6u7WU8VyqiUPWY3wn8XP0TBix8P1", ctaLabel: "Read original post" },
  { id: "post-farm-updates", platform: "YouTube", title: "Farm Updates: Guppy, Shrimps, Platy & Crayfish", excerpt: "Direct tank & outdoor pond updates showcasing freshly hatched fry, shrimps, and platies.", url: "https://www.youtube.com/watch?v=okVYBoPCxpM", ctaLabel: "Watch farm update" },
  { id: "post-new-farm", platform: "YouTube", title: "New Farm Setup with Lots of Fishes", excerpt: "Walkthrough of expanded breeding setups for guppies, platies, and live Moina culture.", url: "https://www.youtube.com/watch?v=mbYrTBN6lGs", ctaLabel: "Watch walkthrough" },
  { id: "post-all-india-courier", platform: "YouTube Community", title: "All-India Live Fish Courier Updates", excerpt: "Community announcement sharing live ornamental fish courier enquiries across India.", url: "https://www.youtube.com/post/UgkxSqtsuYdqYSjSiaY-O4sERXnPWJdiUuoP", ctaLabel: "View community post" },
  { id: "post-tank-short", platform: "YouTube Shorts", title: "Breeding Tank Moments (#shorts)", excerpt: "Quick real-time glimpse from our breeding tanks shared with the YouTube Shorts community.", url: "https://www.youtube.com/shorts/M_rtnUbnCVU", ctaLabel: "Watch Short" },
  { id: "post-facebook-reel", platform: "Facebook", title: "Farm Reel: Freshwater Crab Update", excerpt: "Short reel directly from Midhula Farm Hut's official Facebook page (28K+ followers).", url: "https://www.facebook.com/reel/1502279191833245/", ctaLabel: "View on Facebook" },
];
