import { createFileRoute } from "@tanstack/react-router";
import AlpineAscents from "@/components/alpine/AlpineAscents";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Alpine Ascents — Mountain craft, history & field guide" },
      { name: "description", content: "An approachable field guide to mountaineering: climbing styles, skills, shelter, safety, history, and mountain community." },
      { property: "og:title", content: "Alpine Ascents — Mountain craft, history & field guide" },
      { property: "og:description", content: "Explore the craft, culture, and care behind a life in the mountains." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2400&q=88" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2400&q=88" },
    ],
  }),
});

function Index() {
  return <AlpineAscents />;
}
