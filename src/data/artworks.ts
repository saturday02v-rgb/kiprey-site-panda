export type ArtworkStatus =
  | "Available"
  | "Sold"
  | "Reserved"
  | "Private Collection"
  | "Please confirm";

export type Artwork = {
  id: string;
  title: string;
  image: string;
  size: string;
  price: string;
  medium: string;
  description: string;
  aspectRatio: number;
  collection: string;
  status: ArtworkStatus;
};

export const artworks: Artwork[] = [
  {
    id: "girl-with-flowers",
    title: "Girl with Flowers",
    image: "/images/girl-with-flowers.jpeg",
    size: "24 x 30 cm",
    price: "€350",
    medium: "Oil on canvas board",
    description: "Description coming soon.",
    aspectRatio: 24 / 30,
    collection: "Nostalgia",
    status: "Available",
  },
  {
    id: "fifty-years-later",
    title: "50 Years Later",
    image: "/images/50-years-later.png",
    size: "24 x 30 cm",
    price: "-",
    medium: "Oil on canvas",
    description:
      "A gift for my husband for Valentine's Day. It shows what our hands might look like in 50 years.",
    aspectRatio: 24 / 30,
    collection: "Other",
    status: "Private Collection",
  },
  {
    id: "old-man",
    title: "Old Man with a Dog",
    image: "/images/old-man.jpeg",
    size: "24 x 30 cm",
    price: "€130",
    medium: "Oil on canvas",
    description:
      "I met this older man while biking through my town in the Netherlands. It was a very peaceful, calm scene.",
    aspectRatio: 24 / 30,
    collection: "Other",
    status: "Available",
  },
  {
    id: "watching-the-garden",
    title: "Watching the Garden",
    image: "/images/hero-cat2.GPG.jpeg",
    size: "40 x 40 cm",
    price: "€290",
    medium: "Oil on canvas",
    description: "A calm, slightly sad-looking cat between garden pots.",
    aspectRatio: 40 / 40,
    collection: "Free Spirit",
    status: "Available",
  },
  {
    id: "minding-own-business",
    title: "Minding Own Business",
    image: "/images/hero-cat.jpg",
    size: "40 x 40 cm",
    price: "€290",
    medium: "Oil on canvas",
    description:
      "This painting shows my cat walking through the garden like he owns the place.",
    aspectRatio: 40 / 40,
    collection: "Free Spirit",
    status: "Available",
  },
  {
    id: "between-the-leaves",
    title: "Between the Leaves",
    image: "/images/Tina Kiprey - Free Spirit - Between the Leaves.jpg",
    size: "40 x 40 cm",
    price: "€290",
    medium: "Oil on canvas",
    description:
      "A tabby cat peers out from a lush frame of leaves, almost hidden in the garden. That gaze caught my attention, and I couldn't resist painting him!",
    aspectRatio: 40 / 40,
    collection: "Free Spirit",
    status: "Available",
  },
  {
    id: "quiet-hunter",
    title: "Quiet Hunter",
    image: "/images/Tina Kiprey - Free Spirit - Quiet Hunter.JPG",
    size: "40 x40 cm",
    price: "€290",
    medium: "Oil on canvas",
    description:
      "A reminder that your sweet couch potato is one of the world's deadliest hunters.",
    aspectRatio: 40 / 40,
    collection: "Free Spirit",
    status: "Available",
  },
  {
    id: "cinnamon-bun",
    title: "Cinnamon Bun",
    image: "/images/cinnamon-bun.jpeg",
    size: "13 x 18 cm",
    price: "€60",
    medium: "Oil on canvas board",
    description:
      "A fox curled up in the snow.",
    aspectRatio: 18 / 13,
    collection: "Wild Animals",
    status: "Available",
  },
  {
    id: "hunting-fox",
    title: "Hunting Fox",
    image: "/images/hunting-fox.jpeg",
    size: "13 x 18 cm",
    price: "Sold",
    medium: "Oil on panel",
    description:
      "Foxes can hear their prey beneath the snow. Who knows if she will succeed this time?",
    aspectRatio: 13 / 18,
    collection: "Wild Animals",
    status: "Sold",
  },
  {
    id: "lynx-on-the-stone",
    title: "Lynx on the Stone",
    image: "/images/Lynx-on-the stone.jpeg",
    size: "10 x 15",
    price: "€45",
    medium: "Oil on oil paper",
    description:
      "A lynx rests among pale branches and mossy rocks.",
    aspectRatio: 10 / 15,
    collection: "Wild Animals",
    status: "Available",
  },
  {
    id: "lynx-portrait",
    title: "Lynx Portrait",
    image: "/images/Lynx-portrait.jpeg",
    size: "20 x 20 cm",
    price: "Sold",
    medium: "Oil on canvas board",
    description:
      "A spirit animal for my buyer's child.",
    aspectRatio: 20 / 20,
    collection: "Wild Animals",
    status: "Sold",
  },
  {
    id: "as-intended",
    title: "As Intended",
    image: "/images/as-intended.jpeg",
    size: "7 x 11 cm",
    price: "€35",
    medium: "Oil on oil paper",
    description:
      "Do you know the feeling when snow falls from a tree branch onto your hat?",
    aspectRatio: 7 / 11,
    collection: "Wild Animals",
    status: "Available",
  },
  {
    id: "fox-portrait",
    title: "Fox Portrait",
    image: "/images/fox-portrait.jpeg",
    size: "10 x 15 cm",
    price: "Sold",
    medium: "Oil on oil paper",
    description:
      "A close-up portrait of a fox, focused on its pointed ears, bright eyes, and layered russet fur.",
    aspectRatio: 10 / 15,
    collection: "Wild Animals",
    status: "Sold",
  },
  {
    id: "commission_kotucho",
    title: "Kotucho",
    image: "/images/Commission_kotucho.jpeg",
    size: "40 x 40 cm",
    price: "Sold",
    medium: "Oil on canvas",
    description: "Commissioned portrait of Kotucho.",
    aspectRatio: 40 / 40,
    collection: "Commissions",
    status: "Sold",
  },
  {
    id: "commission_toepie",
    title: "Toepie",
    image: "/images/Commission_Toepie.jpg",
    size: "24 x 30 cm",
    price: "Sold",
    medium: "Oil on canvas board",
    description: "Commissioned portrait of Toepie.",
    aspectRatio: 24 / 30,
    collection: "Commissions",
    status: "Sold",
  },
  {
    id: "commission_t-rex",
    title: "T-Rex",
    image: "/images/Commission_T-Rex.jpeg",
    size: "24 x 30 cm",
    price: "Sold",
    medium: "Oil on canvas board",
    description: "Commissioned portrait of T-Rex.",
    aspectRatio: 24 / 30,
    collection: "Commissions",
    status: "Sold",
  },
  {
    id: "commission_forFabienne",
    title: "Family Portrait of Smokey, Punky and Tinus",
    image: "/images/Commission_forFabienne.jpeg",
    size: "24 x 30 cm",
    price: "Sold",
    medium: "Oil on canvas board",
    description:
      "A commissioned family portrait of Smokey, Punky, and Tinus.",
    aspectRatio: 24 / 30,
    collection: "Commissions",
    status: "Sold",
  },
];
