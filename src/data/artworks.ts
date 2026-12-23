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
    status: "Available" | "Sold" | "Reserved" | "Private Collection";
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
      id: "watching-the-garden",
      title: "Watching the Garden",
      image: "/images/hero-cat2.JPG",
      size: "40 x 40 cm",
      price: "€350",
      medium: "Oil on canvas",
      description: "Description coming soon.",
      aspectRatio: 1,
      collection: "Free Spirit",
      status: "Available",
    },
    {
      id: "hunting-fox",
      title: "Hunting Fox",
      image: "/images/hunting-fox.jpeg",
      size: "13 x 18 cm",
      price: "Sold",
      medium: "Oil on panel",
      description: "Description coming soon.",
      aspectRatio: 13 / 18,
      collection: "Wild Animals",
      status: "Sold",
    },
    {
        id: "minding-own-business",
        title: "Minding Own Business",
        image: "/images/hero-cat.jpg",
        size: "40 x 40 cm",
        price: "€350",
        medium: "Oil on canvas",
        description: "Description coming soon.",
        aspectRatio: 1,
        collection: "Free Spirit",
        status: "Available",
      },
      {
        id: "commission_kotucho",
        title: "Kotucho",
        image: "/images/Commission_kotucho.jpeg",
        size: "40 x 40 cm",
        price: "Sold",
        medium: "Oil on canvas",
        description: "Description coming soon.",
        aspectRatio: 1,
        collection: "Commissions",
        status: "Sold",
      },
      {
        id: "commission_kotucho2",
        title: "Kotucho with the Portrait",
        image: "/images/Commission_kotucho2.jpeg",
        size: "40 x 40 cm",
        price: "Sold",
        medium: "Oil on canvas",
        description: "Description coming soon.",
        aspectRatio: 1,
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
        description: "Description coming soon.",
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
        description: "Description coming soon.",
        aspectRatio: 24 / 30,
        collection: "Commissions",
        status: "Sold",
      },
      {
        id: "commission_forFabienne",
        title: "Family portrait of Smokey, Punky and Tinus",
        image: "/images/Commission_forFabienne.jpeg",
        size: "24 x 30 cm",
        price: "Sold",
        medium: "Oil on canvas board",
        description: "Description coming soon.",
        aspectRatio: 24 / 30,
        collection: "Commissions",
        status: "Sold",
      },
  ];
