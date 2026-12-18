import { createFileRoute } from "@tanstack/react-router";
import Experience from "@/components/experience/Experience";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Metaconsciência — A Engenharia do Teatro Social" },
      {
        name: "description",
        content:
          "Um ensaio digital em cinco atos. Observe a atenção, reconheça os papéis e descubra a possibilidade de escolher.",
      },
      { property: "og:title", content: "Metaconsciência — A Engenharia do Teatro Social" },
      {
        property: "og:description",
        content: "Você também está no palco. Uma jornada sobre percepção, identidade e escolha.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Experience,
});
