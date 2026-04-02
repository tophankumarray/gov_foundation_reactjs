/* ─────────────────────────────────────────────
   DESIGN TOKENS  (matched from HTML :root)
───────────────────────────────────────────── */
export const C = {
  teal: "#2abaaf",
  tealDark: "#1f9c92",
  blue: "#1b3a6b",
  blueLight: "#2563a8",
  orange: "#f07820",
  text: "#1b2a3b",
  muted: "#5a6b7a",
  bgLight: "#f0f6fb",
};

/* ─────────────────────────────────────────────
   MOCK PRODUCTS DATA
───────────────────────────────────────────── */
export const PRODUCTS = [
  {
    id: 1,
    name: "DIGIT Urban",
    price: "Open Source",
    category: "Local Governance",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80",
    desc: "End-to-end urban local body management platform.",
  },
  {
    id: 2,
    name: "Health Stack",
    price: "Free",
    category: "Public Health",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&q=80",
    desc: "Integrated public health services and patient records.",
  },
  {
    id: 3,
    name: "DIGIT Finance",
    price: "Open Source",
    category: "Public Finance",
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&q=80",
    desc: "Transparent municipal finance and budgeting system.",
  },
  {
    id: 4,
    name: "SANGRAHA",
    price: "Open Source",
    category: "Water & Sanitation",
    image:
      "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=400&q=80",
    desc: "Water supply & sanitation management system.",
  },
  {
    id: 5,
    name: "eChallan",
    price: "Free",
    category: "Local Governance",
    image:
      "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=400&q=80",
    desc: "Digital challan issuance for urban enforcement.",
  },
  {
    id: 6,
    name: "Vaccination Platform",
    price: "Open Source",
    category: "Public Health",
    image:
      "https://media.istockphoto.com/id/679524826/photo/the-doctor-prepares-the-syringe-for-vaccination.jpg?s=612x612&w=0&k=20&c=yZdg4jlAqb4JAnynuNXRxAdmqtqlf3dTmAwkDEF2Nb4=",
    desc: "Mass vaccination drive management at scale.",
  },
  {
    id: 7,
    name: "Revenue Dashboard",
    price: "Free",
    category: "Public Finance",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
    desc: "Real-time government revenue tracking & reporting.",
  },
  {
    id: 8,
    name: "SWACHH App",
    price: "Open Source",
    category: "Water & Sanitation",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&q=80",
    desc: "Solid waste management for urban municipalities.",
  },
  {
    id: 9,
    name: "Grievance Portal",
    price: "Free",
    category: "Local Governance",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    desc: "Citizen grievance redressal & online tracking.",
  },
];

export const CATEGORIES = [
  "All",
  "Public Health",
  "Public Finance",
  "Local Governance",
  "Water & Sanitation",
];
