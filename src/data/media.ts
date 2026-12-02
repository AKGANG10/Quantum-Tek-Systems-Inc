/** Photos and clips that are public domain or CC0. Sources are listed on /credits. */
type Credit = { title: string; author: string; license: "CC0" | "Public domain"; source: string; note?: string };
type Item = { src: string; alt: string; width: number; height: number; credit: Credit };

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`;

export const photos = {
  servers: { src: "/media/servers.webp", alt: "A technician working on a laptop beside a rack of servers", width: 1600, height: 1063, credit: { title: "Technician with laptop working on server rack", author: "Derrick Coetzee", license: "CC0", source: commons("Technician with laptop working on server rack at NERSC.jpg") } },
  programmer: { src: "/media/programmer.webp", alt: "Hands typing on a laptop that shows code", width: 1600, height: 1159, credit: { title: "Programmer at work", author: "Crew", license: "CC0", source: commons("Programmer at work (Unsplash).jpg") } },
  code: { src: "/media/code.webp", alt: "Lines of code on a laptop screen", width: 1600, height: 1067, credit: { title: "Lines of code", author: "Artem Sapegin", license: "CC0", source: commons("Lines of code (Unsplash).jpg") } },
  typing: { src: "/media/typing.webp", alt: "A person typing on a laptop at a wooden table", width: 1600, height: 1067, credit: { title: "Man typing on laptop", author: "Alejandro Escamilla", license: "CC0", source: commons("Man typing on laptop (Unsplash).jpg") } },
  room: { src: "/media/meeting-room.webp", alt: "A bright meeting room with a long table and tall windows", width: 1600, height: 1067, credit: { title: "Minimalist meeting room", author: "Breather", license: "CC0", source: commons("Minimalist meeting room (Unsplash).jpg") } },
  handshake: { src: "/media/handshake.webp", alt: "Two people shaking hands across a table", width: 1360, height: 1050, credit: { title: "Business agreement handshake at coffee shop", author: "rawpixel.com", license: "CC0", source: commons("Business agreement handshake at coffee shop.jpg"), note: "Cropped" } },
  liberty: { src: "/media/liberty.webp", alt: "The Statue of Liberty against a deep blue sky", width: 1600, height: 899, credit: { title: "Statue of Liberty head", author: "Ronile", license: "CC0", source: commons("Statue of liberty head 2013-10-28.jpg") } },
  houston: { src: "/media/houston.webp", alt: "The Houston, Texas skyline in the evening", width: 1600, height: 869, credit: { title: "Houston, Texas", author: "Carol M. Highsmith", license: "Public domain", source: commons("Houston,Texas by Carol M. Highsmith.jpg") } },
  usnight: { src: "/media/usnight.webp", alt: "City lights across the United States at night, seen from space", width: 1600, height: 1066, credit: { title: "United States at night", author: "NASA Earth Observatory / NOAA NGDC", license: "Public domain", source: commons("United States at night.jpg") } },
} satisfies Record<string, Item>;

export const clips = {
  iss: { src: "/media/iss.mp4", poster: "/media/iss-poster.webp", alt: "Clip: city lights and clouds on Earth, seen from space", width: 1280, height: 720, credit: { title: "Ocean Moon Glint and City Night Lights", author: "NASA", license: "Public domain", source: commons("Ocean Moon Glint and City Night Lights in 4K.webm"), note: "Shortened" } },
  flags: { src: "/media/flags.mp4", poster: "/media/flags-poster.webp", alt: "Clip: American flags waving in front of tall buildings", width: 1280, height: 720, credit: { title: "American flags outside the Renaissance Center in Detroit", author: "Yourusernamewillbepublic2", license: "CC0", source: commons("American Flags swaying in slow motion outside the renaissance center in Detroit Michigan.webm"), note: "Shortened, sound removed" } },
  marble: { src: "/media/marble.mp4", poster: "/media/marble-poster.webp", alt: "Clip: Earth turning at night with city lights", width: 960, height: 640, credit: { title: "Night Lights 2012, The Black Marble", author: "NASA Earth Observatory, animation by Robert Simmon", license: "Public domain", source: commons("Night Lights 2012 - The Black Marble.webm"), note: "Shortened and cropped" } },
} satisfies Record<string, Item & { poster: string }>;

export type PhotoName = keyof typeof photos;
export type ClipName = keyof typeof clips;
