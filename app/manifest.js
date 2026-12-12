export default function manifest() {
  return {
    name: "Desa Jelajah",
    short_name: "Desa Jelajah",
    description: "Rural & sustainable travel - GDGoC IPB",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#F4F1E8",
    theme_color: "#183B52",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
    ],
  };
}
