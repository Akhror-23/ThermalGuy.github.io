// ============================================================
//  SITE CONTENT — edit this file to update the website.
//  The page (index.html) builds itself from this data.
//  After editing: save, refresh the browser to check locally,
//  then commit + push to publish (see README.md).
// ============================================================

const SITE_DATA = {
  // ---------- identity / hero ----------
  name: "Akhrorbek Narmatov",
  logoText: "Narmatovʼ26",
  heroTitle: { name: "Narmatov", year: "ʼ26" },
  heroMeta: ["FEB 2025 — PRESENT", "ROLLA · MISSOURI"],
  headline: "AI-driven safety for underground mining",
  tagline: "Making mines safer<br/>for everyone",

  // ---------- about ----------
  about: {
    statement:
      "PhD candidate in Mining &amp; Explosives Engineering at Missouri S&amp;T, building " +
      "<em>AI-driven frameworks for underground mining safety</em> — integrating thermal " +
      "imaging, LiDAR and 3D photogrammetry for hazard detection and spatial analysis. " +
      "MSc in Earth Resources Engineering from Kyushu University, with a focus on the " +
      "intersection of machine learning, autonomous UAV/UGV systems, and next-generation " +
      "exploration — from deep mines to deep space.",
    interests: [
      "Rock engineering, geotechnical analysis & mining design",
      "Machine learning, AI, remote sensing & numerical modeling",
      "Image processing — sensor imagery from drones & satellites",
      "Space engineering & space mining",
    ],
    currently:
      "Research Assistant on a NIOSH-funded project on autonomous drone technologies " +
      "and real-time monitoring for mine safety, advised by Assoc. Prof. Taghi Sherizadeh.",
  },

  // ---------- experience ----------
  experience: [
    {
      date: "2025 — PRESENT",
      role: "PhD Candidate / Research Assistant",
      org: "Missouri University of Science and Technology — Rolla, MO, USA",
      bullets: [
        "Computer vision and deep learning models detecting loose rocks, unstable ground and damaged support systems in underground mines.",
        "UAV-mounted thermal cameras and LiDAR for underground mine mapping, hazard assessment and geospatial data collection.",
        "NIOSH research project on mine safety through autonomous drones and real-time monitoring.",
      ],
    },
    {
      date: "2025 — PRESENT",
      role: "Teaching Assistant",
      org: "Missouri University of Science and Technology — Rolla, MO, USA",
      bullets: [
        "Rock mechanics and surveying courses: grading, laboratory support and student mentoring.",
        "Evaluated assignments, lab reports and examinations with constructive academic feedback.",
      ],
    },
    {
      date: "2024 — 2025",
      role: "Technical Engineer",
      org: "Uzspace Agency — Tashkent, Uzbekistan",
      bullets: [
        "Satellite systems and optical payload modeling in Savoir for full-country coverage.",
        "Geospatial image processing in Python — GDAL, GeoPandas, NumPy, Matplotlib.",
        "Hyperspectral / radar drone sensing for mining (VNIR, SWIR, InSAR).",
        "Technical coordination with international partners — Tyvak International, Creotech, Dragonfly Aerospace.",
      ],
    },
    {
      date: "2022 — 2024",
      role: "Graduate Researcher",
      org: "Kyushu University — Fukuoka, Japan",
      bullets: [
        "Collaborative geotechnical projects between Angren coal mine and Kyushu University.",
        "FLAC3D test design for the transition from open-pit to underground mining; identified high-risk deformation zones.",
        "Geomechanical classification — UCS, RQD, RMR — and geochemical analysis on XRF / XRD.",
      ],
    },
    {
      date: "2019 — 2021",
      role: "Research Assistant",
      org: "National University of Science Laboratory — Tashkent, Uzbekistan",
      bullets: [
        "Spatial analysis, geocoding and network analysis in ArcGIS.",
        "Field surveys, geological mapping, and laboratory analysis of rock and soil samples.",
      ],
    },
  ],

  // ---------- education ----------
  education: [
    {
      degree: "PhD",
      school: "Missouri University of Science and Technology",
      country: "USA",
      field: "Mining & Explosives Engineering — Supervisor: Assoc. Prof. Taghi Sherizadeh",
      date: "2025 — PRESENT",
    },
    {
      degree: "MSc",
      school: "Kyushu University",
      country: "Japan",
      field: "Rock Engineering & Mining Machinery — Supervisor: Assoc. Prof. Takashi Sasaoka",
      date: "2022 — 2024",
    },
    {
      degree: "Research",
      school: "Kyushu University",
      country: "Japan",
      field: "Research student, Rock Engineering & Mining Machinery",
      date: "2021 — 2022",
    },
    {
      degree: "BSc",
      school: "National University of Uzbekistan",
      country: "Uzbekistan",
      field: "Geology & GIS — Supervisor: Head of Dept. Abdulla Kushakov",
      date: "2017 — 2021",
    },
  ],

  // ---------- publications ----------
  publications: [
    {
      title:
        "AI-Driven Frameworks for Mitigating Rockfall Hazards, Unstable Ground Condition and Improving Safety in Underground Mine Through Thermal Imaging",
      venue: "2nd Annual Miners Solving for Tomorrow Research Conference — Rolla, MO, USA, 2026",
    },
    {
      title: "Transition from Open Pit Coal Mine to the Underground Mine in Soft Rocks",
      venue: "EPRA International Journal of Multidisciplinary Research, Vol 9 (6), pp. 98–103, 2023",
    },
    {
      title: "Slope Stability Analysis Considering the Principle of Strength Reduction Method",
      venue: "International Scientific Conference “Interdisciplinary Science Studies”, Issue 3 — Dublin, Ireland, 2023",
    },
  ],

  // ---------- recognition / awards / memberships ----------
  recognition: [
    {
      year: "2022 — 2024",
      title: "JICA Scholarship Award",
      text: "Fully funded scholarship for the Master's program, Government of Japan.",
    },
    {
      year: "2024",
      title: "NASA Space Apps Challenge — Judge & Mentor",
      text: "Official judge and mentor for the local stage of the world's largest hackathon.",
    },
    {
      year: "2026",
      title: "Phi Kappa Phi",
      text: "Invited member of the USA's oldest all-discipline honor society — top 10% of graduate students.",
    },
    {
      year: "2017 — 2021",
      title: "National University Scholarship",
      text: "Undergraduate award supporting thesis research.",
    },
    {
      year: "2024",
      title: "JICA Development Studies Program",
      text: "Completed courses on research capacity and the Japanese development experience.",
    },
    {
      year: "2025 — PRESENT",
      title: "M-SAT · Mars Rover Design Team · SME",
      text: "Satellite research, rover design and mining societies at Missouri S&T.",
    },
  ],

  // ---------- skills ----------
  skills: [
    {
      group: "Numerical Modeling",
      items: ["Itasca FLAC3D / 3DEC", "Rocscience RS2 / RS3", "Finite element analysis"],
    },
    {
      group: "Geospatial & Design",
      items: ["Esri ArcGIS", "Autodesk CAD", "Savoir / STK Mission Engineering"],
    },
    {
      group: "Code & Data",
      items: ["Python — GDAL, GeoPandas", "NumPy, Matplotlib", "Image processing & computer vision"],
    },
    {
      group: "Laboratory",
      items: ["Uniaxial Compressive Strength (UCS)", "X-ray fluorescence (XRF) / XRD", "Rock mechanics testing"],
    },
  ],

  languages: [
    { lang: "English", level: "Fluent" },
    { lang: "Russian", level: "Native" },
    { lang: "Uzbek", level: "Native" },
    { lang: "Kazakh", level: "Intermediate" },
    { lang: "Japanese", level: "Elementary" },
  ],

  // ---------- contact ----------
  contact: {
    ctaText: "Letʼs talk",
    emails: ["akhrorbeknarmatov@gmail.com", "angk4@mst.edu"],
    phone: { label: "+1 (573) 537-4618", tel: "+15735374618" },
    linkedin: "https://www.linkedin.com/in/akhror-narmatov",
    footer: {
      copyright: "© 2026 Akhrorbek Narmatov",
      places: "Rolla · Fukuoka · Tashkent",
    },
  },
};
