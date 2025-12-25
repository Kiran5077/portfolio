import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaJava,
  FaPython,
  FaGithub,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMongodb,
  SiExpress,
  SiFirebase,
     SiFlask,// ✅ FIXED
} from "react-icons/si";

export const skills = {
  frontend: [
    { name: "HTML", icon: FaHtml5, level: 90 },
    { name: "CSS", icon: FaCss3Alt, level: 85 },
    { name: "JavaScript", icon: SiJavascript, level: 80 },
    { name: "React", icon: FaReact, level: 85 },
  ],

  backend: [
    { name: "Node.js", icon: FaNodeJs, level: 75 },
    { name: "Express.js", icon: SiExpress, level: 70 },
     { name: "Flask", icon: SiFlask, level: 75 },
    { name: "MongoDB", icon: SiMongodb, level: 70 },
  ],

  programming: [
    { name: "Java", icon: FaJava, level: 85 },
    { name: "Python", icon: FaPython, level: 75 },
  ],

  tools: [
    { name: "GitHub", icon: FaGithub, level: 80 },
    { name: "Firebase", icon: SiFirebase, level: 70 },
  ],
};
