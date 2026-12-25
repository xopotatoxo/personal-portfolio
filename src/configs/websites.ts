import type { WebsitesData } from "~/types";

const websites: WebsitesData = {
  favorites: {
    title: "Amandeep's Links",
    sites: [
      { id: "github", title: "GitHub", img: "img/sites/github.svg", link: "https://github.com/xopotatoxo" },
      { id: "linkedin", title: "LinkedIn", img: "img/sites/linkedin.svg", link: "https://www.linkedin.com/in/amandeepkaur8/" },
      { id: "portfolio-projects", title: "Projects", img: "img/icons/launchpad.png", link: "https://github.com/xopotatoxo?tab=repositories" },
      { id: "university", title: "University of Calgary", img: "img/sites/google-scholar.svg", link: "https://www.ucalgary.ca/" }
    ]
  },
  freq: {
    title: "Useful Links",
    sites: [
      { id: "github", title: "GitHub", img: "img/sites/github.svg", link: "https://github.com/xopotatoxo" },
      { id: "linkedin", title: "LinkedIn", img: "img/sites/linkedin.svg", link: "https://www.linkedin.com/in/amandeepkaur8/" },
      { id: "ucalgary", title: "University of Calgary", img: "img/sites/google-scholar.svg", link: "https://www.ucalgary.ca/" }
    ]
  }
};

export default websites;
