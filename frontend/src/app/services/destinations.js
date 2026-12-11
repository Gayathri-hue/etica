const dummy = [
  {
    id: 1,
    title: "Churieto Pagoda",
    description: "Japan Beautiful view of mountain fuji and Chureito pagoda",
    image: "/images/destination1.jpg",
  },
  {
    id: 2,
    title: "Colosseum,Rome Italy",
    description: "Most iconic and recognizable landmarks in the world",
    image: "/images/destination2.jpg",
  },
  {
    id: 3,
    title: "The London Eye",
    description:
      "One of the most unmistakable structures in the London skyline",
    image: "/images/destination3.jpg",
  },
  {
    id: 4,
    title: "Churieto Pagoda",
    description: "Japan Beautiful view of mountain fuji and Chureito pagoda",
    image: "/images/destination4.jpg",
  },
];

export async function getDestinations() {
  const api = process.env.NEXT_PUBLIC_API_URL;
  if (!api) return dummy;

  try {
    const res = await fetch(`${api}/destinations`, { cache: "no-store" });
    return res.ok ? await res.json() : dummy;
  } catch {
    return dummy;
  }
}
