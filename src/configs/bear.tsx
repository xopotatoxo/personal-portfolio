import type { BearData } from "~/types";

const bear: BearData[] = [
  {
    id: "profile",
    title: "Profile",
    icon: "i-fa-solid:paw",
    md: [
      {
        id: "about-me",
        title: "About Me",
        file: "markdown/about-me.md",
        icon: "i-fa-solid:user",
        excerpt: "A Computer Science graduate interested in HCI and creative coding."
      },
      {
        id: "github-stats",
        title: "Github Stats",
        file: "markdown/github-stats.md",
        icon: "i-icon-park-outline:github",
        excerpt: "A snapshot of Amandeep's GitHub activity."
      },
      {
        id: "about-site",
        title: "About This Site",
        file: "markdown/about-site.md",
        icon: "i-octicon:browser",
        excerpt: "Something about this personal portfolio site..."
      }
    ]
  },
  {
    id: "project",
    title: "Projects",
    icon: "i-octicon:repo",
    md: [
      {
        id: "inventory-management",
        title: "Inventory Management System",
        file: "markdown/inventory-project.md",
        icon: "i-heroicons-solid:circle-stack",
        excerpt: "A Node.js and MySQL inventory management system...",
        link: "https://github.com/xopotatoxo/InventoryManagementSystem"
      },
      {
        id: "screen-unlock",
        title: "Mission Impossible — Screen Unlock",
        file: "markdown/screen-unlock-project.md",
        icon: "i-ri:gamepad-line",
        excerpt: "An interactive screen unlock concept built around six sensors...",
        link: "https://github.com/xopotatoxo/581-sensors-missionImpossible"
      },
      {
        id: "donkey-kong",
        title: "Donkey Kong on Raspberry Pi",
        file: "markdown/donkey-kong-project.md",
        icon: "i-bx:game",
        excerpt: "A C and Assembly game with framebuffer graphics...",
        link: "https://github.com/xopotatoxo/DonkeyKongC"
      }
    ]
  }
];

export default bear;
