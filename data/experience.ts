export type Experience = {
  type: "work" | "education";
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  bullets: string[];
  tech?: string[];
  color: string;
};

export const experiences: Experience[] = [
  {
    type: "work",
    role: "Software Engineer",
    company: "Desales Technology Private Ltd",
    location: "Chennai, India",
    period: "Feb 2025 – Present",
    summary: "Leading end-to-end development of Astra POS — a cross-platform salon point-of-sale system.",
    bullets: [
      "Designed full flows for customer, staff, appointment, service and billing management using React.js, Node.js, Electron.js, MySQL and SQLite",
      "Built cross-platform desktop + browser interface enabling salons to run the same system locally and on web",
      "Implemented offline-first architecture with SQLite local storage and background sync to central MySQL — 100% uptime during network outages",
      "Optimised critical POS operations (bill generation, product search, appointment calendar) improving screen response by 25–30%",
      "Developed reusable React components and shared validation logic — cut UI defects in UAT by ~20%",
      "Added gift card issue/recharge flows, version-update notifications and redesigned appointment, payments and void screens",
    ],
    tech: ["React.js", "Node.js", "Electron.js", "MySQL", "SQLite", "Express.js", "Redux"],
    color: "#F59E0B",
  },
  {
    type: "work",
    role: "Software Developer",
    company: "Promethean Software Solutions",
    location: "Chennai, India",
    period: "March 2024 – Jan 2025",
    summary: "Contributed to Medshyne healthcare web app and Hospital Management System modules.",
    bullets: [
      "Implemented student health profiles, appointment booking and online consultation features for Medshyne",
      "Worked on HMS modules — patient registration, appointment scheduling and dialysis slot booking",
      "Designed and consumed RESTful APIs with server-side validation for high-volume appointment and patient records",
      "Integrated Agora SDK for cross-platform video consultations between doctors, students and parents",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MySQL", "Agora SDK"],
    color: "#14B8A6",
  },
  {
    type: "work",
    role: "Software Engineer",
    company: "Digerati Software Development and Services LLP",
    location: "Chennai, India",
    period: "Jan 2022 – March 2024",
    summary: "Built dashboards and backend services for solar energy and oil-sector monitoring systems.",
    bullets: [
      "Developed Node.js APIs to capture inverter, meter and operations data for web-based energy reports",
      "Applied plant and asset hierarchy (company → site → inverter → string) for generation and production trend views",
      "Integrated MQTT/HTTP data ingestion with MongoDB/MySQL and cron-based email KPI reports",
      "Used Redux for state management across multi-level plant, site and equipment data in React dashboards",
    ],
    tech: ["React.js", "Redux", "Node.js", "MQTT", "MongoDB", "MySQL", "Express.js"],
    color: "#F43F5E",
  },
  {
    type: "education",
    role: "B.E. Civil Engineering",
    company: "Meenakshi College of Engineering",
    location: "Chennai, Tamil Nadu, India",
    period: "Aug 2013 – May 2017",
    summary: "Graduated with 6.01 CGPA. Transitioned into software engineering driven by a passion for building digital products.",
    bullets: [
      "CGPA: 6.01 — Meenakshi College of Engineering, Anna University affiliated",
      "Self-taught JavaScript and web fundamentals during final year; built first web projects post-graduation",
      "Career pivot into software engineering — 4 years of professional experience since 2022",
    ],
    color: "#84CC16",
  },
];
