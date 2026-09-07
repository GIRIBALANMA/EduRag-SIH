import { SEED_CHUNKS } from "./seedDataset.js";
export { SEED_CHUNKS };

export const USER_PROFILE = {
  name: "Dhanu Ragavi",
  role: "Class 12th Student",
  institution: "Senior Secondary School",
  targetExam: "CBSE Boards 2026 & JEE Main",
  grade: "Class 12",
  streakDays: 14,
  xpPoints: 3850,
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
};

export const EXAM_COUNTDOWNS = [
  { id: "cbse12", title: "CBSE Class 12 Boards", date: "Feb 15, 2026", daysLeft: 42, icon: "assignment", color: "from-rose-500 to-red-600" },
  { id: "jee2026", title: "JEE Main (Session 1)", date: "Jan 24, 2026", daysLeft: 64, icon: "bolt", color: "from-blue-600 to-indigo-600" },
  { id: "neet2026", title: "NEET UG 2026", date: "May 03, 2026", daysLeft: 118, icon: "medical_services", color: "from-emerald-500 to-teal-600" },
  { id: "cbse10", title: "CBSE Class 10 Boards", date: "Feb 18, 2026", daysLeft: 45, icon: "school", color: "from-amber-500 to-orange-600" }
];

export const INITIAL_COURSES = [
  {
    id: "phy12",
    grade: "12",
    gradeLabel: "Class 12th",
    courseId: "ncert.class12.physics",
    unitId: "u4-emi-ac",
    title: "Physics",
    code: "PHY-12",
    topic: "Electromagnetic Induction & Alternating Current",
    subjectColor: "physics",
    icon: "electric_bolt",
    textbook: "NCERT Physics Class XII (Part 1 & 2)",
    publisher: "NCERT & SL Arora",
    pagesIndexed: 480,
    chunkCount: 3920,
    status: "Indexed",
    lastIndexed: "1 hour ago",
    chapters: [
      { title: "Chapter 1 — Electric Charges and Fields", startPage: 1, endPage: 50, weightage: "6 Marks" },
      { title: "Chapter 2 — Electrostatic Potential and Capacitance", startPage: 51, endPage: 98, weightage: "7 Marks" },
      { title: "Chapter 3 — Current Electricity", startPage: 99, endPage: 145, weightage: "7 Marks" },
      { title: "Chapter 4 — Moving Charges and Magnetism", startPage: 146, endPage: 195, weightage: "6 Marks" },
      { title: "Chapter 6 — Electromagnetic Induction (Lenz's Law)", startPage: 205, endPage: 235, weightage: "8 Marks (High Yield)" },
      { title: "Chapter 7 — Alternating Current", startPage: 236, endPage: 275, weightage: "7 Marks" },
      { title: "Chapter 9 — Ray Optics and Optical Instruments", startPage: 310, endPage: 375, weightage: "9 Marks (Crucial)" },
      { title: "Chapter 14 — Semiconductor Electronics", startPage: 440, endPage: 480, weightage: "7 Marks" }
    ],
    messages: [
      {
        id: "m-phy-1",
        sender: "user",
        timestamp: "09:30 AM",
        text: "State Lenz's law and explain why it is a consequence of the law of conservation of energy with NCERT citation."
      },
      {
        id: "m-phy-2",
        sender: "assistant",
        timestamp: "09:30 AM",
        grounded: true,
        confidence: "high",
        model: "qwen2.5:3b (High School Physics)",
        text: "### Lenz's Law Statement\nAccording to **Lenz's Law**, the polarity of the induced electromotive force (emf) is such that it produces a current whose magnetic field opposes the change in magnetic flux that produces it. [1]\n\n$$\\mathcal{E} = -\\frac{d\\Phi_B}{dt}$$\n\n### Conservation of Energy Breakdown\n1. When the North pole of a bar magnet is moved towards a closed coil, the induced current flows in an anticlockwise direction, making that face a **North pole** to repel the approaching magnet. [2]\n2. Mechanical work must be done against this repulsive force to move the magnet.\n3. This mechanical work is converted into electrical energy (induced current) and subsequently into thermal energy ($I^2Rt$).\n4. If the induced polarity attracted the magnet instead, the magnet would accelerate without any external work, creating energy from nothing and violating the **First Law of Thermodynamics**. Hence, Lenz's law is a direct consequence of the **Conservation of Energy**. [3]\n\n💡 Board Exam Tip: In CBSE 3-Mark questions, always draw the magnetic dipole direction and mention that work done against the magnetic repulsive force is converted into electrical energy.",
        citations: [
          { id: 1, sourceId: "phy-src-1", page: "210" },
          { id: 2, sourceId: "phy-src-2", page: "211" },
          { id: 3, sourceId: "phy-src-3", page: "212" }
        ]
      }
    ],
    sources: [
      {
        id: "phy-src-1",
        citationNum: 1,
        page: "Page 210",
        book: "NCERT Physics Class XII (Part 1)",
        chapter: "Chapter 6 — Electromagnetic Induction",
        author: "NCERT Editorial Board",
        confidence: "high",
        verified: true,
        similarityScore: 0.98,
        excerpt: "The polarity of induced emf is such that it tends to produce a current which opposes the change in magnetic flux that produces it (Heinrich Friedrich Lenz, 1834).",
        fullText: "Section 6.4 Lenz's Law and Conservation of Energy: In 1834, German physicist Heinrich Friedrich Lenz deduced a rule, known as Lenz’s law, which gives the polarity of the induced emf in a clear and concise manner. The statement of the law is: The polarity of induced emf is such that it tends to produce a current which opposes the change in magnetic flux that produces it.",
        contextHeader: "NCERT Class 12 Physics > Chapter 6: EMI > §6.4 Lenz's Law"
      },
      {
        id: "phy-src-2",
        citationNum: 2,
        page: "Page 211",
        book: "NCERT Physics Class XII (Part 1)",
        chapter: "Chapter 6 — Electromagnetic Induction",
        author: "NCERT Editorial Board",
        confidence: "high",
        verified: true,
        similarityScore: 0.95,
        excerpt: "To understand Lenz's law, consider bringing the north-pole of a bar magnet towards a closed coil. The induced current creates a magnetic field directed opposite to the increase in flux, making the near face a North pole.",
        fullText: "Suppose the north pole of a bar magnet is pushed towards a loop. The magnetic flux through the loop increases as the magnet approaches. To oppose this increase, a magnetic dipole moment is induced in the loop pointing towards the oncoming magnet. Thus, the face of the coil towards the magnet becomes a north pole, causing a repulsive force.",
        contextHeader: "NCERT Class 12 Physics > Chapter 6: EMI > §6.4.1 Magnetic Dipole Alignment"
      },
      {
        id: "phy-src-3",
        citationNum: 3,
        page: "Page 212",
        book: "NCERT Physics Class XII (Part 1)",
        chapter: "Chapter 6 — Electromagnetic Induction",
        author: "NCERT Editorial Board",
        confidence: "high",
        verified: true,
        similarityScore: 0.92,
        excerpt: "The work done in moving the magnet against the repulsive force is what provides the energy for the induced electric current. Lenz's law is therefore a direct manifestation of the law of conservation of energy.",
        fullText: "Section 6.4.2 Energy Conservation: If the induced current did not oppose the cause, a slight push on a magnet would cause it to continuously accelerate, producing kinetic and electrical energy without any input of work. This perpetual motion of the first kind is impossible. The mechanical work done by the external agent in moving the magnet is precisely converted into electrical energy in the coil.",
        contextHeader: "NCERT Class 12 Physics > Chapter 6: EMI > §6.4.2 Energy Balance"
      }
    ]
  },
  {
    id: "chem12",
    grade: "12",
    gradeLabel: "Class 12th",
    courseId: "ncert.class12.chemistry",
    unitId: "u8-aldehydes",
    title: "Chemistry",
    code: "CHEM-12",
    topic: "Organic Chemistry: Aldehydes, Ketones & Carboxylic Acids",
    subjectColor: "chemistry",
    icon: "science",
    textbook: "NCERT Chemistry Class XII (Part 1 & 2)",
    publisher: "NCERT & OP Tandon",
    pagesIndexed: 520,
    chunkCount: 4210,
    status: "Indexed",
    lastIndexed: "3 hours ago",
    chapters: [
      { title: "Chapter 1 — Solutions (Raoult's Law, Colligative Properties)", startPage: 1, endPage: 45, weightage: "7 Marks" },
      { title: "Chapter 2 — Electrochemistry (Nernst Eq, Kohlrausch Law)", startPage: 46, endPage: 92, weightage: "9 Marks (High Yield)" },
      { title: "Chapter 3 — Chemical Kinetics (Rate Laws & Arrhenius Eq)", startPage: 93, endPage: 135, weightage: "7 Marks" },
      { title: "Chapter 8 — Aldehydes, Ketones and Carboxylic Acids", startPage: 280, endPage: 335, weightage: "8 Marks (Board Favorite)" },
      { title: "Chapter 9 — Amines & Diazonium Salts", startPage: 336, endPage: 375, weightage: "6 Marks" },
      { title: "Chapter 10 — Biomolecules (Glucose, Proteins, DNA/RNA)", startPage: 376, endPage: 410, weightage: "7 Marks" }
    ],
    messages: [
      {
        id: "m-chem-1",
        sender: "user",
        timestamp: "10:15 AM",
        text: "Explain Aldol Condensation with reaction mechanism and conditions for Class 12 Boards."
      },
      {
        id: "m-chem-2",
        sender: "assistant",
        timestamp: "10:15 AM",
        grounded: true,
        confidence: "high",
        model: "qwen2.5:3b (Organic Chemistry)",
        text: "### Aldol Condensation Reaction\nAldehydes and ketones having **at least one $\\alpha$-hydrogen** undergo a reaction in the presence of dilute alkali (such as dilute $\\text{NaOH}$ or $\\text{Ba(OH)}_2$) as catalyst to form $\\beta$-hydroxy aldehydes (aldol) or $\\beta$-hydroxy ketones (ketol). [1]\n\n$$\\text{2 CH}_3\\text{CHO} \\xrightarrow{\\text{dil. NaOH}} \\text{CH}_3-\\text{CH(OH)}-\\text{CH}_2-\\text{CHO} \\xrightarrow{\\Delta, -\\text{H}_2\\text{O}} \\text{CH}_3-\\text{CH}=\\text{CH}-\\text{CHO}$$\n*(Ethanal $\\rightarrow$ 3-Hydroxybutanal (Aldol) $\\rightarrow$ But-2-enal (Crotonaldehyde))*\n\n### Step-by-Step Mechanism\n1. **Enolate Ion Formation**: The base ($\\text{OH}^-$) removes an acidic $\\alpha$-hydrogen from acetaldehyde to form a resonance-stabilized enolate carbanion ($:\\text{CH}_2\\text{CHO}$). [2]\n2. **Nucleophilic Attack**: The enolate ion attacks the electrophilic carbonyl carbon of a second acetaldehyde molecule.\n3. **Protonation**: The alkoxide ion captures a proton from water to form 3-hydroxybutanal (Aldol).\n4. **Dehydration on Heating**: On heating with acid or base, it undergoes elimination of water to yield an $\\alpha,\\beta$-unsaturated aldehyde (But-2-enal). [3]",
        citations: [
          { id: 1, sourceId: "chem-src-1", page: "365" },
          { id: 2, sourceId: "chem-src-2", page: "366" },
          { id: 3, sourceId: "chem-src-3", page: "367" }
        ]
      }
    ],
    sources: [
      {
        id: "chem-src-1",
        citationNum: 1,
        page: "Page 365",
        book: "NCERT Chemistry Class XII (Part 2)",
        chapter: "Chapter 8 — Aldehydes, Ketones & Carboxylic Acids",
        author: "NCERT Editorial Board",
        confidence: "high",
        verified: true,
        similarityScore: 0.97,
        excerpt: "Aldehydes and ketones having at least one α-hydrogen atom undergo condensation in the presence of dilute alkali to form β-hydroxyaldehydes (aldol) or β-hydroxyketones (ketol).",
        fullText: "Section 12.4.2 Reactions due to α-hydrogen: Acidity of α-hydrogens of aldehydes and ketones is due to the strong electron-withdrawing effect of the carbonyl group and resonance stabilization of the conjugate base. Aldehydes and ketones having at least one α-hydrogen undergo aldol condensation.",
        contextHeader: "NCERT Class 12 Chemistry > Chapter 8 > §12.4.2 Aldol Condensation"
      },
      {
        id: "chem-src-2",
        citationNum: 2,
        page: "Page 366",
        book: "NCERT Chemistry Class XII (Part 2)",
        chapter: "Chapter 8 — Aldehydes, Ketones & Carboxylic Acids",
        author: "NCERT Editorial Board",
        confidence: "high",
        verified: true,
        similarityScore: 0.94,
        excerpt: "The name aldol is derived from the names of the two functional groups, aldehyde and alcohol, present in the products. The aldol readily loses water on heating to give α,β-unsaturated carbonyl compounds.",
        fullText: "The aldol and ketol readily lose water on heating or in the presence of dilute acids to give α,β-unsaturated carbonyl compounds which are aldol condensation products and the reaction is called Aldol Condensation.",
        contextHeader: "NCERT Class 12 Chemistry > Chapter 8 > §12.4.2 Dehydration"
      },
      {
        id: "chem-src-3",
        citationNum: 3,
        page: "Page 367",
        book: "NCERT Chemistry Class XII (Part 2)",
        chapter: "Chapter 8 — Aldehydes, Ketones & Carboxylic Acids",
        author: "NCERT Editorial Board",
        confidence: "high",
        verified: true,
        similarityScore: 0.91,
        excerpt: "When aldol condensation is carried out between two different aldehydes and / or ketones, it is called Cross Aldol Condensation, yielding a mixture of four possible products.",
        fullText: "Section 12.4.3 Cross Aldol Condensation: If both reactants contain α-hydrogen atoms, a mixture of four condensation products is obtained. When benzaldehyde reacts with acetophenone in the presence of dilute NaOH at 293 K, 1,3-diphenylprop-2-en-1-one is obtained in 77% yield.",
        contextHeader: "NCERT Class 12 Chemistry > Chapter 8 > §12.4.3 Cross Aldol"
      }
    ]
  },
  {
    id: "math12",
    grade: "12",
    gradeLabel: "Class 12th",
    courseId: "ncert.class12.maths",
    unitId: "u7-integrals",
    title: "Mathematics",
    code: "MATH-12",
    topic: "Integral Calculus & Vectors 3D",
    subjectColor: "maths",
    icon: "calculate",
    textbook: "NCERT Mathematics Class XII (Part 1 & 2)",
    publisher: "NCERT & RD Sharma",
    pagesIndexed: 560,
    chunkCount: 4480,
    status: "Indexed",
    lastIndexed: "Yesterday",
    chapters: [
      { title: "Chapter 3 & 4 — Matrices & Determinants", startPage: 55, endPage: 140, weightage: "10 Marks" },
      { title: "Chapter 5 — Continuity and Differentiability", startPage: 141, endPage: 195, weightage: "9 Marks" },
      { title: "Chapter 7 — Integrals (Definite & Indefinite)", startPage: 285, endPage: 360, weightage: "12 Marks (Highest Yield)" },
      { title: "Chapter 8 — Applications of Integrals (Area under curves)", startPage: 361, endPage: 390, weightage: "6 Marks" },
      { title: "Chapter 9 — Differential Equations", startPage: 391, endPage: 430, weightage: "7 Marks" },
      { title: "Chapter 10 & 11 — Vector Algebra & 3D Geometry", startPage: 431, endPage: 505, weightage: "14 Marks (Guaranteed Section D)" },
      { title: "Chapter 13 — Probability (Bayes' Theorem)", startPage: 530, endPage: 560, weightage: "8 Marks" }
    ],
    messages: [
      {
        id: "m-math-1",
        sender: "user",
        timestamp: "11:00 AM",
        text: "What is Integration by Parts formula, ILATE rule, and how do we solve ∫ x · sin(x) dx?"
      },
      {
        id: "m-math-2",
        sender: "assistant",
        timestamp: "11:00 AM",
        grounded: true,
        confidence: "high",
        model: "qwen2.5:3b (Senior Mathematics)",
        text: "### Integration by Parts Formula\nFor two differentiable functions $u(x)$ and $v(x)$, the integral of the product of two functions is given by: [1]\n\n$$\\int u \\cdot v \\, dx = u \\int v \\, dx - \\int \\left( \\frac{du}{dx} \\int v \\, dx \\right) dx$$\n\n### The ILATE Rule for Priority of $u(x)$ (First Function)\nChoose the first function $u(x)$ based on the precedence: [2]\n1. **I** — **I**nverse Trigonometric ($\sin^{-1} x, \tan^{-1} x$)\n2. **L** — **L**ogarithmic ($\ln x, \log x$)\n3. **A** — **A**lgebraic ($x, x^2, 3x+1$)\n4. **T** — **T**rigonometric ($\sin x, \cos x$)\n5. **E** — **E**xponential ($e^x, a^x$)\n\n### Step-by-Step Solution for $\\int x \\sin(x) \\, dx$\n1. Let $u = x$ (Algebraic) and $v = \\sin(x)$ (Trigonometric).\n2. Differentiating $u$: $\\frac{du}{dx} = 1$.\n3. Integrating $v$: $\\int \\sin(x) \\, dx = -\\cos(x)$.\n4. Applying the formula: [3]\n\n$$\\int x \\sin(x) \\, dx = x(-\\cos(x)) - \\int (1)(-\\cos(x)) \\, dx$$\n$$= -x \\cos(x) + \\int \\cos(x) \\, dx$$\n$$= -x \\cos(x) + \\sin(x) + C$$",
        citations: [
          { id: 1, sourceId: "math-src-1", page: "330" },
          { id: 2, sourceId: "math-src-2", page: "331" },
          { id: 3, sourceId: "math-src-3", page: "332" }
        ]
      }
    ],
    sources: [
      {
        id: "math-src-1",
        citationNum: 1,
        page: "Page 330",
        book: "NCERT Mathematics Class XII (Part 2)",
        chapter: "Chapter 7 — Integrals",
        author: "NCERT Editorial Board",
        confidence: "high",
        verified: true,
        similarityScore: 0.98,
        excerpt: "Theorem: If u and v are two functions of x, then the integral of the product of two functions = (first function) × (integral of second function) - integral of [(derivative of first) × (integral of second)].",
        fullText: "Section 7.6 Integration by Parts: Let u and v be two differentiable functions of a single variable x. By product rule of differentiation: d/dx(uv) = u dv/dx + v du/dx. Integrating both sides with respect to x gives the integration by parts formula.",
        contextHeader: "NCERT Class 12 Maths > Chapter 7 > §7.6 Integration by Parts"
      },
      {
        id: "math-src-2",
        citationNum: 2,
        page: "Page 331",
        book: "NCERT Mathematics Class XII (Part 2)",
        chapter: "Chapter 7 — Integrals",
        author: "NCERT Editorial Board",
        confidence: "high",
        verified: true,
        similarityScore: 0.93,
        excerpt: "The order of precedence for choosing the first function is given by the word ILATE (Inverse, Logarithmic, Algebraic, Trigonometric, Exponential).",
        fullText: "Remark on Choice of Functions: It is worth mentioning that in integration by parts, the first function is chosen as the one which comes first in the word ILATE. Functions like e^x or sin x are easily integrated and chosen as second function.",
        contextHeader: "NCERT Class 12 Maths > Chapter 7 > §7.6.1 ILATE Rule"
      },
      {
        id: "math-src-3",
        citationNum: 3,
        page: "Page 332",
        book: "NCERT Mathematics Class XII (Part 2)",
        chapter: "Chapter 7 — Integrals",
        author: "NCERT Editorial Board",
        confidence: "high",
        verified: true,
        similarityScore: 0.95,
        excerpt: "Example 17: Find ∫ x cos x dx. Solution: Taking x as first function and cos x as second function, ∫ x cos x dx = x sin x - ∫ 1·sin x dx = x sin x + cos x + C.",
        fullText: "Example 17 & 18 Worked Examples: Step-by-step applications demonstrating product reduction for standard polynomial-trigonometric integrals with constant of integration C.",
        contextHeader: "NCERT Class 12 Maths > Chapter 7 > Examples 17-20"
      }
    ]
  },
  {
    id: "bio12",
    grade: "12",
    gradeLabel: "Class 12th",
    courseId: "ncert.class12.biology",
    unitId: "u2-genetics",
    title: "Biology",
    code: "BIO-12",
    topic: "Genetics, Evolution & Biotechnology",
    subjectColor: "biology",
    icon: "biotech",
    textbook: "NCERT Biology Class XII",
    publisher: "NCERT & Trueman",
    pagesIndexed: 340,
    chunkCount: 3120,
    status: "Indexed",
    lastIndexed: "2 days ago",
    chapters: [
      { title: "Chapter 2 — Sexual Reproduction in Flowering Plants", startPage: 19, endPage: 40, weightage: "7 Marks" },
      { title: "Chapter 3 — Human Reproduction", startPage: 41, endPage: 60, weightage: "7 Marks" },
      { title: "Chapter 5 — Principles of Inheritance and Variation", startPage: 69, endPage: 94, weightage: "10 Marks (NEET Top Weightage)" },
      { title: "Chapter 6 — Molecular Basis of Inheritance (DNA/RNA, Replication)", startPage: 95, endPage: 125, weightage: "12 Marks (High Yield)" },
      { title: "Chapter 11 — Biotechnology: Principles and Processes (rDNA)", startPage: 191, endPage: 206, weightage: "9 Marks" }
    ],
    messages: [],
    sources: []
  },
  {
    id: "cs12",
    grade: "12",
    gradeLabel: "Class 12th",
    courseId: "ncert.class12.cs",
    unitId: "u1-python-sql",
    title: "Computer Science",
    code: "CS-12",
    topic: "Python Data Structures, SQL & Networking",
    subjectColor: "cs",
    icon: "terminal",
    textbook: "NCERT / Sumita Arora Computer Science XII",
    publisher: "NCERT & Dhanpat Rai",
    pagesIndexed: 410,
    chunkCount: 3650,
    status: "Indexed",
    lastIndexed: "3 hours ago",
    chapters: [
      { title: "Chapter 1 — Python Revision Tour & Functions", startPage: 1, endPage: 55, weightage: "10 Marks" },
      { title: "Chapter 2 — File Handling (Text, Binary, CSV)", startPage: 56, endPage: 110, weightage: "12 Marks" },
      { title: "Chapter 3 — Data Structures (Linear Lists, Stacks)", startPage: 111, endPage: 160, weightage: "8 Marks" },
      { title: "Chapter 4 — Computer Networks (Topologies, Protocols)", startPage: 161, endPage: 210, weightage: "10 Marks" },
      { title: "Chapter 5 — Database Management & SQL Queries", startPage: 211, endPage: 280, weightage: "20 Marks (Highest Scoring)" }
    ],
    messages: [],
    sources: []
  },
  {
    id: "sci10",
    grade: "10",
    gradeLabel: "Class 10th",
    courseId: "ncert.class10.science",
    unitId: "u1-sci10",
    title: "Science (Class 10)",
    code: "SCI-10",
    topic: "Light, Electricity & Carbon Compounds",
    subjectColor: "physics",
    icon: "auto_stories",
    textbook: "NCERT Science Class X",
    publisher: "NCERT",
    pagesIndexed: 310,
    chunkCount: 2890,
    status: "Indexed",
    lastIndexed: "4 days ago",
    chapters: [
      { title: "Chapter 1 — Chemical Reactions and Equations", startPage: 1, endPage: 16, weightage: "6 Marks" },
      { title: "Chapter 4 — Carbon and its Compounds", startPage: 58, endPage: 78, weightage: "8 Marks" },
      { title: "Chapter 6 — Life Processes", startPage: 93, endPage: 115, weightage: "9 Marks" },
      { title: "Chapter 10 — Light — Reflection and Refraction", startPage: 160, endPage: 188, weightage: "10 Marks" },
      { title: "Chapter 12 — Electricity (Ohm's Law, Joule's Heating)", startPage: 199, endPage: 220, weightage: "9 Marks" }
    ],
    messages: [],
    sources: []
  },
  {
    id: "math10",
    grade: "10",
    gradeLabel: "Class 10th",
    courseId: "ncert.class10.maths",
    unitId: "u1-math10",
    title: "Mathematics (Class 10)",
    code: "MATH-10",
    topic: "Trigonometry, Quadratic Equations & Real Numbers",
    subjectColor: "maths",
    icon: "square_foot",
    textbook: "NCERT Mathematics Class X",
    publisher: "NCERT",
    pagesIndexed: 350,
    chunkCount: 2950,
    status: "Indexed",
    lastIndexed: "5 days ago",
    chapters: [
      { title: "Chapter 1 — Real Numbers (Euclid's & Fundamental Theorem)", startPage: 1, endPage: 20, weightage: "6 Marks" },
      { title: "Chapter 4 — Quadratic Equations", startPage: 70, endPage: 92, weightage: "8 Marks" },
      { title: "Chapter 8 — Introduction to Trigonometry", startPage: 173, endPage: 194, weightage: "10 Marks" },
      { title: "Chapter 9 — Some Applications of Trigonometry (Heights & Distances)", startPage: 195, endPage: 206, weightage: "6 Marks" }
    ],
    messages: [],
    sources: []
  }
];

export const HIGH_SCHOOL_FORMULAS = [
  {
    id: "f1",
    subject: "Physics",
    grade: "12",
    title: "Coulomb's Law",
    formula: "F = (1 / 4πε₀) · (|q₁ · q₂| / r²)",
    description: "Force between two stationary point charges in vacuum. Constant k = 1/(4πε₀) = 8.99 × 10⁹ N·m²/C².",
    chapter: "Chapter 1: Electric Charges & Fields",
    ncertPage: "Page 10"
  },
  {
    id: "f2",
    subject: "Physics",
    grade: "12",
    title: "Faraday-Lenz Law of EMI",
    formula: "ℰ = -N · (dΦ_B / dt) = -N · d(B · A · cos θ) / dt",
    description: "Magnitude and direction of induced electromotive force in a coil with N turns opposing flux change.",
    chapter: "Chapter 6: Electromagnetic Induction",
    ncertPage: "Page 208"
  },
  {
    id: "f3",
    subject: "Physics",
    grade: "12",
    title: "Lens Maker's Formula",
    formula: "1/f = (μ - 1) · (1/R₁ - 1/R₂)",
    description: "Relates focal length f with refractive index μ and radii of curvature R₁ & R₂.",
    chapter: "Chapter 9: Ray Optics",
    ncertPage: "Page 326"
  },
  {
    id: "f4",
    subject: "Physics",
    grade: "12",
    title: "Gauss's Law for Line Charge",
    formula: "E = λ / (2πε₀r)",
    description: "Electric field at distance r from an infinitely long straight wire with linear charge density λ.",
    chapter: "Chapter 1: Electric Charges & Fields",
    ncertPage: "Page 35"
  },
  {
    id: "f5",
    subject: "Chemistry",
    grade: "12",
    title: "Nernst Equation",
    formula: "E_cell = E°_cell - (0.0591 / n) · log₁₀([Anode] / [Cathode])   (at 298 K)",
    description: "Calculates cell potential at 298 K under non-standard concentration conditions.",
    chapter: "Chapter 2: Electrochemistry",
    ncertPage: "Page 70"
  },
  {
    id: "f6",
    subject: "Chemistry",
    grade: "12",
    title: "Arrhenius Rate Equation",
    formula: "k = A · e^(-Ea / RT)  ⟹  log₁₀(k₂ / k₁) = (Ea / 2.303R) · [(T₂ - T₁) / (T₁ · T₂)]",
    description: "Temperature dependence of reaction rate constant k and activation energy Ea.",
    chapter: "Chapter 3: Chemical Kinetics",
    ncertPage: "Page 112"
  },
  {
    id: "f7",
    subject: "Mathematics",
    grade: "12",
    title: "Integration by Parts (ILATE)",
    formula: "∫ u · v dx = u · ∫ v dx - ∫ [ (du/dx) · ∫ v dx ] dx",
    description: "Standard technique for integrating products of two functions using ILATE priority order.",
    chapter: "Chapter 7: Integrals",
    ncertPage: "Page 330"
  },
  {
    id: "f8",
    subject: "Mathematics",
    grade: "12",
    title: "Shortest Distance between 2 Skew Lines",
    formula: "d = | (a₂ - a₁) · (b₁ × b₂) | / | b₁ × b₂ |",
    description: "Distance between lines r = a₁ + λb₁ and r = a₂ + μb₂ in 3D Space (Guaranteed 5M CBSE Question).",
    chapter: "Chapter 11: 3D Geometry",
    ncertPage: "Page 475"
  },
  {
    id: "f9",
    subject: "Biology",
    grade: "12",
    title: "Hardy-Weinberg Equilibrium",
    formula: "p² + 2pq + q² = 1   and   p + q = 1",
    description: "Allele (p, q) and genotype (p², 2pq, q²) frequencies remain constant across generations.",
    chapter: "Chapter 7: Evolution",
    ncertPage: "Page 137"
  },
  {
    id: "f10",
    subject: "Physics",
    grade: "10",
    title: "Ohm's Law & Resistance",
    formula: "V = I · R   and   R = ρ · (L / A)",
    description: "Potential difference V, current I, resistance R, and resistivity ρ with length L and area A.",
    chapter: "Chapter 12: Electricity (Class 10)",
    ncertPage: "Page 200"
  },
  {
    id: "f11",
    subject: "Physics",
    grade: "10",
    title: "Mirror & Lens Formula (Class 10)",
    formula: "1/f = 1/v + 1/u (Mirror)   |   1/f = 1/v - 1/u (Lens)   |   m = -v/u = h'/h",
    description: "Focal length f, object distance u, image distance v, and linear magnification m.",
    chapter: "Chapter 10: Light — Reflection & Refraction",
    ncertPage: "Page 165"
  }
];

export const HIGH_SCHOOL_PYQS = [
  {
    id: "pyq1",
    subject: "Physics",
    grade: "12",
    year: "CBSE 2024 (Set 1)",
    marks: "3 Marks",
    difficulty: "Medium",
    question: "State Gauss's law in electrostatics. Using this law, derive an expression for the electric field due to an infinitely long straight uniformly charged wire.",
    chapter: "Chapter 1: Electric Charges and Fields",
    solutionSummary: "1. Gauss Law: Total electric flux through a closed surface S is q_enclosed / ε₀. 2. Cylindrical Gaussian surface of radius r and length L. 3. Flux through curved surface = E · (2πrL) = λL / ε₀. 4. E = λ / (2πε₀r)."
  },
  {
    id: "pyq2",
    subject: "Physics",
    grade: "12",
    year: "CBSE 2023 (Set 2)",
    marks: "5 Marks",
    difficulty: "Hard",
    question: "Draw a labelled ray diagram of a compound microscope for the final image formed at the near point. Derive an expression for its magnifying power.",
    chapter: "Chapter 9: Ray Optics",
    solutionSummary: "m = m_o × m_e = (-L / f_o) × (1 + D / f_e). Detailed ray diagram showing objective inverted real image in front of eyepiece acting as object."
  },
  {
    id: "pyq3",
    subject: "Chemistry",
    grade: "12",
    year: "CBSE 2024",
    marks: "3 Marks",
    difficulty: "Medium",
    question: "Write chemical equations for: (i) Cannizzaro reaction, (ii) Decarboxylation of sodium acetate, (iii) Clemmensen reduction.",
    chapter: "Chapter 8: Aldehydes & Ketones",
    solutionSummary: "(i) 2 HCHO + conc. NaOH -> HCOONa + CH3OH. (ii) CH3COONa + NaOH/CaO -> CH4 + Na2CO3. (iii) CH3COCH3 + Zn-Hg/conc. HCl -> CH3CH2CH3 + H2O."
  },
  {
    id: "pyq4",
    subject: "Mathematics",
    grade: "12",
    year: "CBSE 2023 (Set 1)",
    marks: "5 Marks",
    difficulty: "Hard",
    question: "Find the shortest distance between the lines whose vector equations are r = (i + 2j + 3k) + λ(i - 3j + 2k) and r = (4i + 5j + 6k) + μ(2i + 3j + k).",
    chapter: "Chapter 11: 3D Geometry",
    solutionSummary: "b1 x b2 = (-9i + 3j + 9k). Magnitude = sqrt(81+9+81) = sqrt(171). (a2-a1) = 3i + 3j + 3k. Dot product = 3(-9)+3(3)+3(9) = 9. Shortest distance = 9 / sqrt(171) = 3 / sqrt(19) units."
  }
];
