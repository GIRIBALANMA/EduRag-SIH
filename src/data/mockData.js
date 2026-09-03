import { SEED_MESSAGES, SEED_SOURCES, SEED_CHUNKS } from "./seedDataset.js";
export { SEED_MESSAGES, SEED_SOURCES, SEED_CHUNKS };

export const INITIAL_COURSES = [
  {
    id: "cs-12",
    // § Stage 1 / §3.1 scoping identifiers
    courseId: "tnboard.class12.cs",
    unitId: "tnboard.class12.cs.reema_ed2.u1",
    title: "Computer Science (Class 12)",
    code: "CS-12th",
    topic: "Core Python & Algorithmic Strategies",
    icon: "terminal",
    textbook: "Computer Science 12th Std — Govt. of Tamil Nadu",
    pdfPath: "textbooks/Class_12_Computer_Science.pdf",
    pagesIndexed: 360,
    chunkCount: SEED_CHUNKS.length,
    chapters: [
      { title: "Unit 1 - Lesson 1: Function & Subroutines", startPage: 7, endPage: 16 },
      { title: "Unit 1 - Lesson 2: Data Abstraction", startPage: 17, endPage: 30 },
      { title: "Unit 1 - Lesson 4: Algorithmic Strategies", startPage: 31, endPage: 52 },
      { title: "Unit 2 - Lesson 5: Python Variables, Operators & Functions", startPage: 53, endPage: 70 }
    ],
    messages: SEED_MESSAGES,
    sources: SEED_SOURCES
  },
  {
    id: "chem-12-v1",
    courseId: "tnboard.class12.chem",
    unitId: null,
    title: "Chemistry (Class 12) - Volume 1",
    code: "CHEM-12-V1",
    topic: "Solid State & Electrochemistry",
    icon: "science",
    textbook: "Chemistry 12th Std Vol 1 — Govt. of Tamil Nadu",
    pdfPath: "edurag-dataset/raw/chemistry/Class_12_Chemistry_Vol_1.pdf",
    pagesIndexed: 296,
    chunkCount: 0,
    chapters: [
      { title: "Unit 1 - Solid State", startPage: 1, endPage: 28 },
      { title: "Unit 2 - Solutions", startPage: 29, endPage: 60 },
      { title: "Unit 3 - Electrochemistry", startPage: 61, endPage: 98 },
      { title: "Unit 4 - Chemical Kinetics", startPage: 99, endPage: 135 }
    ],
    messages: [],
    sources: []
  },
  {
    id: "chem-12-v2",
    courseId: "tnboard.class12.chem",
    unitId: null,
    title: "Chemistry (Class 12) - Volume 2",
    code: "CHEM-12-V2",
    topic: "Organic Compounds & Polymers",
    icon: "biotech",
    textbook: "Chemistry 12th Std Vol 2 — Govt. of Tamil Nadu",
    pdfPath: "edurag-dataset/raw/chemistry/Class_12_Chemistry_Vol_2.pdf",
    pagesIndexed: 328,
    chunkCount: 0,
    chapters: [
      { title: "Unit 8 - d and f Block Elements", startPage: 1, endPage: 38 },
      { title: "Unit 9 - Coordination Chemistry", startPage: 39, endPage: 82 },
      { title: "Unit 10 - Haloalkanes & Haloarenes", startPage: 83, endPage: 125 }
    ],
    messages: [],
    sources: []
  },
  {
    id: "phy-12-v1",
    courseId: "tnboard.class12.phy",
    unitId: null,
    title: "Physics (Class 12) - Volume 1",
    code: "PHY-12-V1",
    topic: "Electrostatics & Magnetism",
    icon: "bolt",
    textbook: "Physics 12th Std Vol 1 — Govt. of Tamil Nadu",
    pdfPath: "edurag-dataset/raw/physics/Class_12_Physics_Vol_1.pdf",
    pagesIndexed: 352,
    chunkCount: 0,
    chapters: [
      { title: "Unit 1 - Electrostatics", startPage: 1, endPage: 50 },
      { title: "Unit 2 - Current Electricity", startPage: 51, endPage: 95 },
      { title: "Unit 3 - Magnetism & Magnetic Effects", startPage: 96, endPage: 150 }
    ],
    messages: [],
    sources: []
  },
  {
    id: "phy-12-v2",
    courseId: "tnboard.class12.phy",
    unitId: null,
    title: "Physics (Class 12) - Volume 2",
    code: "PHY-12-V2",
    topic: "Optics, Dual Nature & Quantum Physics",
    icon: "lightbulb",
    textbook: "Physics 12th Std Vol 2 — Govt. of Tamil Nadu",
    pdfPath: "edurag-dataset/raw/physics/Class_12_Physics_Vol_2.pdf",
    pagesIndexed: 296,
    chunkCount: 0,
    chapters: [
      { title: "Unit 6 - Optics", startPage: 1, endPage: 65 },
      { title: "Unit 7 - Dual Nature of Radiation & Matter", startPage: 66, endPage: 105 },
      { title: "Unit 8 - Atomic & Nuclear Physics", startPage: 106, endPage: 160 }
    ],
    messages: [],
    sources: []
  }
];

export const USER_PROFILE = {
  name: "Academic Researcher",
  role: "EduRAG Learning Administrator",
  institution: "State Board Education Department",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
};
