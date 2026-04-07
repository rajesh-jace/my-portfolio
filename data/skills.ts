export type Skill = {
  name: string;
  proficiency: number;
  color: string;
};

export type SkillGroup = {
  category: string;
  emoji: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    emoji: "🎨",
    skills: [
      { name: "React.js",    proficiency: 90, color: "#61DAFB" },
      { name: "Redux",       proficiency: 85, color: "#764ABC" },
      { name: "Electron.js", proficiency: 82, color: "#47848F" },
      { name: "JavaScript",  proficiency: 92, color: "#F7DF1E" },
      { name: "HTML5",       proficiency: 95, color: "#E34F26" },
      { name: "CSS3",        proficiency: 88, color: "#1572B6" },
    ],
  },
  {
    category: "Backend",
    emoji: "⚙️",
    skills: [
      { name: "Node.js",    proficiency: 88, color: "#339933" },
      { name: "Express.js", proficiency: 87, color: "#FFFFFF" },
      { name: "REST APIs",  proficiency: 90, color: "#14B8A6" },
    ],
  },
  {
    category: "Databases",
    emoji: "🗄️",
    skills: [
      { name: "MySQL",    proficiency: 87, color: "#4479A1" },
      { name: "SQLite",   proficiency: 85, color: "#003B57" },
      { name: "MongoDB",  proficiency: 72, color: "#47A248" },
    ],
  },
  {
    category: "Tools & Cloud",
    emoji: "☁️",
    skills: [
      { name: "GitHub",          proficiency: 90, color: "#FFFFFF" },
      { name: "AWS",             proficiency: 70, color: "#FF9900" },
      { name: "VS Code",         proficiency: 95, color: "#007ACC" },
      { name: "MQTT",            proficiency: 75, color: "#660066" },
      { name: "Agora SDK",       proficiency: 70, color: "#099DFD" },
    ],
  },
];

export const extras = [
  "Agile / Scrum", "Git Branching", "Offline-first Architecture",
  "Cross-platform Desktop", "SQL Optimisation", "Cron Jobs",
  "Data Sync", "REST API Design", "UAT & Debugging", "Production Support",
];
