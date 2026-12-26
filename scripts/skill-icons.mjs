// Generate the external SVG symbols once to keep path data out of the HTML and RSC payload.
import { writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FaJava } from "react-icons/fa";
import * as icons from "react-icons/si";

const names = [
  "SiOpenjdk",
  "SiPython",
  "SiJavascript",
  "SiTypescript",
  "SiHtml5",
  "SiCss",
  "SiReact",
  "SiNextdotjs",
  "SiTailwindcss",
  "SiThreedotjs",
  "SiFastapi",
  "SiNodedotjs",
  "SiExpress",
  "SiLanggraph",
  "SiScikitlearn",
  "SiPostgresql",
  "SiRedis",
  "SiFirebase",
  "SiMongodb",
  "SiMysql",
  "SiGit",
  "SiGithub",
  "SiDocker",
  "SiLinux",
  "SiPostman",
  "SiKubernetes",
];
const symbols = names.map((name) => {
  const svg = renderToStaticMarkup(createElement(icons[name]));
  return svg
    .replace(/<svg[^>]*>/, '<symbol viewBox="0 0 24 24" id="' + name + '">')
    .replace("</svg>", "</symbol>");
});
const java = renderToStaticMarkup(createElement(FaJava));
symbols.push(
  java
    .replace(/<svg[^>]*>/, '<symbol viewBox="0 0 384 512" id="FaJava">')
    .replace("</svg>", "</symbol>"),
);
writeFileSync(
  "public/icons/skills.svg",
  '<svg xmlns="http://www.w3.org/2000/svg">' + symbols.join("\n") + "</svg>",
);
