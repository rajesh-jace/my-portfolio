export type Project = {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  tech: string[];
  category: "desktop" | "web" | "fullstack" | "dashboard";
  github: string;   // ← Add your GitHub link here
  live: string;     // ← Add your live link here
  emoji: string;
  color: string;
  featured: boolean;
  highlights: string[];
};

export const projects: Project[] = [
  {
    id: "astra-pos",
    title: "Astra POS",
    shortDesc:
      "Offline-capable salon point-of-sale system with appointment, billing, gift card and inventory management for multi-branch salons.",
    longDesc:
      "Astra POS is a cross-platform desktop + web application built for salon chains. It runs on local machines via Electron and in the browser simultaneously. An offline-first SQLite layer syncs to a central MySQL database in the background, ensuring 100% business continuity during outages. It covers the full salon workflow — customer profiles, staff management, service catalog, appointment calendar, billing, gift cards, and inventory.",
    tech: ["React.js", "Node.js", "Electron.js", "MySQL", "SQLite", "Express.js", "Redux"],
    category: "desktop",
    github: "https://github.com/yourusername/astra-pos",   // ← replace
    live:   "https://astra.myastrapos.com/login",              // ← replace
    emoji: "💈",
    color: "#F59E0B",
    featured: true,
    highlights: [
      "Offline-first SQLite → MySQL background sync — 100% uptime during network loss",
      "Reduced daily billing close time by 25% for salon staff",
      "Cut manual data-entry effort by ~40% through smart appointment flows",
      "Improved screen response times by 25–30% via SQL and API optimisation",
      "Reusable React component library cut UI defects in UAT by ~20%",
      "Gift card issue / recharge flows, version-update notifications with download links",
    ],
  },
  {
    id: "medshyne",
    title: "Medshyne",
    shortDesc:
      "Healthcare web application for schools and clinics — student health profiles, appointment booking and Agora-powered video consultations.",
    longDesc:
      "Medshyne serves schools and clinics with a unified digital health record and telemedicine platform. It handles student health profiles, appointment scheduling for doctors and nurses, and real-time video consultations between doctors, students and parents via the Agora SDK. The backend uses Node.js + Express with a MySQL database optimised for high-volume appointment entities.",
    tech: ["React.js", "Node.js", "Express.js", "MySQL", "Agora SDK", "REST API"],
    category: "web",
    github: "https://github.com/yourusername/medshyne",  // ← replace
    live:   "https://your-medshyne-link.com",             // ← replace
    emoji: "🏥",
    color: "#14B8A6",
    featured: false,
    highlights: [
      "Student health profiles, appointment booking and online consultation flows",
      "Integrated Agora SDK for cross-platform video calling (doctor ↔ student ↔ parent)",
      "Hospital Management System modules — dialysis slot booking, patient registration",
      "RESTful API design with server-side validation for high-volume appointment records",
    ],
  },
  {
    id: "hms",
    title: "Hospital Management System",
    shortDesc:
      "Modular HMS with patient registration, appointment scheduling and dialysis slot booking, reducing manual scheduling conflicts for hospital staff.",
    longDesc:
      "A modular Hospital Management System built during the Promethean engagement. The system handles patient registration, appointment scheduling across departments, and specialised dialysis slot management. Focus was on eliminating double-bookings and giving nursing staff a clear, conflict-free schedule view.",
    tech: ["React.js", "Node.js", "Express.js", "MySQL", "REST API"],
    category: "web",
    github: "https://github.com/yourusername/hms",       // ← replace
    live:   "https://your-hms-link.com",                  // ← replace
    emoji: "🗂️",
    color: "#F43F5E",
    featured: false,
    highlights: [
      "Patient registration and multi-department appointment scheduling",
      "Dialysis slot booking engine to eliminate scheduling conflicts",
      "Server-side validation for high-volume patient record operations",
    ],
  },
  {
    id: "solar-dashboard",
    title: "Solar & Oil Monitoring Dashboard",
    shortDesc:
      "Real-time IoT monitoring dashboards for solar inverters and oil-sector equipment with MQTT ingestion, cron email reports and Redux state management.",
    longDesc:
      "Built at Digerati, these dashboards give energy and oil operations teams live visibility into plant performance. Data flows in via MQTT/HTTP from inverters, meters and field sensors, is stored in MongoDB/MySQL, and is presented as generation/production trend charts. A cron-based email report system automatically shares daily KPIs with clients.",
    tech: ["React.js", "Redux", "Node.js", "MQTT", "MongoDB", "MySQL", "Cron Jobs", "Express.js"],
    category: "dashboard",
    github: "https://github.com/yourusername/solar-dashboard",  // ← replace
    live:   "https://pvbeam.in/login",             // ← replace
    emoji: "☀️",
    color: "#84CC16",
    featured: false,
    highlights: [
      "Plant & asset hierarchy — company → site → inverter/equipment → string",
      "MQTT/HTTP data ingestion pipeline into MongoDB and MySQL time-series store",
      "Automated cron-based email KPI reports distributed to clients daily",
      "Redux state management for multi-level plant, site and equipment data across components",
    ],
  },
];
