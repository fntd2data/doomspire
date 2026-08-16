import { SiteConfig } from "./types";

export const GAME_CONFIG: SiteConfig = {
  password: "DOOMSPIRAL",
  info: {
    name: "DOOMSPIRAL",
    description: "An upcoming dark fantasy action RPG descending into the abyss.",
    version: "v1.2.0",
  },
  categories: [
    {
      id: "general-lore",
      title: "World & Lore",
      version: "v1.0.0",
      order: 1,
      frames: [
        {
          id: "the-abyss",
          title: "The Infinite Abyss",
          version: "v1.0.0",
          content: [
            "The world is a spiraling descent into darkness. The higher levels are barren and cold, while the deepest depths are boiling with unstable void energy.",
            "Few return from the lower levels, and those who do are forever changed."
          ]
        },
        {
          id: "new-region-core",
          title: "The Fractured Core",
          version: "v1.2.0",
          content: [
            "A newly discovered region pulsing with unstable void energy. The geometry here defies logic, shifting when you look away.",
            "Enter at your own peril. Recommended level: 50+."
          ]
        }
      ]
    },
    {
      id: "characters",
      title: "Characters & Entities",
      version: "v1.1.0",
      order: 2,
      frames: [
        {
          id: "protagonist",
          title: "The Wanderer",
          version: "v1.0.0",
          content: [
            "The main playable character. A soul bound to a shattered blade.",
            "They remember nothing but the urge to descend."
          ]
        },
        {
          id: "void-king",
          title: "The Void King (Boss)",
          version: "v1.2.0",
          content: [
            "A newly added endgame boss with devastating dark magic attacks.",
            "Defeating him unlocks the True Ending sequence."
          ]
        }
      ]
    },
    {
      id: "mechanics",
      title: "New Gameplay Mechanics",
      version: "v1.2.0",
      order: 3,
      frames: [
        {
          id: "void-dash",
          title: "Void Dash",
          version: "v1.2.0",
          content: [
            "Allows the player to phase through solid dark matter walls.",
            "Consumes 20 Void Energy per use."
          ]
        }
      ]
    }
  ]
};
