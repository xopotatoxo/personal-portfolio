import type { TerminalData } from "~/types";

const terminal: TerminalData[] = [
  {
    id: "about",
    title: "about",
    type: "folder",
    children: [
      {
        id: "about-bio",
        title: "bio.txt",
        type: "file",
        content:
          "Hi, I'm Amandeep Kaur, a Computer Science graduate from the University of Calgary focused on Human-Computer Interaction."
      },
      {
        id: "about-interests",
        title: "interests.txt",
        type: "file",
        content: "Human-Computer Interaction / Creative Coding / Web Development"
      },
      {
        id: "about-contact",
        title: "contact.txt",
        type: "file",
        content: (
          <ul className="list-disc ml-6">
            <li>
              GitHub:{" "}
              <a
                className="text-blue-300"
                href="https://github.com/xopotatoxo"
                target="_blank"
                rel="noreferrer"
              >
                @xopotatoxo
              </a>
            </li>
            <li>
              LinkedIn:{" "}
              <a
                className="text-blue-300"
                href="https://www.linkedin.com/in/amandeepkaur8/"
                target="_blank"
                rel="noreferrer"
              >
                Amandeep Kaur
              </a>
            </li>
          </ul>
        )
      }
    ]
  },
  {
    id: "about-dream",
    title: "my-dream.cpp",
    type: "file",
    content: "Keep building useful things with thoughtful people."
  }
];

export default terminal;
