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
  { id: "cbse12", title: "CBSE Class 12 Boards", date: "Feb 15, 2026", daysLeft: 42, icon: "GraduationCap" },
  { id: "jee2026", title: "JEE Main (Session 1)", date: "Jan 24, 2026", daysLeft: 64, icon: "Zap" },
  { id: "neet2026", title: "NEET UG 2026", date: "May 03, 2026", daysLeft: 118, icon: "Activity" },
  { id: "cbse10", title: "CBSE Class 10 Boards", date: "Feb 18, 2026", daysLeft: 45, icon: "BookOpen" }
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
    icon: "Zap",
    textbook: "NCERT Physics Class XII (Part 1 & 2)",
    publisher: "NCERT Editorial Board",
    pagesIndexed: 480,
    chunkCount: 3920,
    status: "Indexed",
    lastIndexed: "1 hour ago",
    materials: [
      { id: "m1", title: "NCERT Physics Part 1 Textbook PDF", type: "textbook", pages: "1-280", size: "18.4 MB" },
      { id: "m2", title: "NCERT Physics Part 2 Textbook PDF", type: "textbook", pages: "281-480", size: "16.1 MB" },
      { id: "m3", title: "SL Arora High-Yield Derivations Guide", type: "guide", pages: "1-95", size: "8.2 MB" },
      { id: "m4", title: "10-Year Solved Board Papers (2015-2024)", type: "pyq", pages: "1-140", size: "12.5 MB" }
    ],
    chapters: [
      { id: "phy-ch1", title: "Chapter 1 — Electric Charges and Fields", startPage: 1, endPage: 50, weightage: "6 Marks", formulasCount: 8, pyqsCount: 14, summary: "Coulomb's Law, Electric Dipole, Gauss's Law and its applications to infinite line charge and planar sheets." },
      { id: "phy-ch2", title: "Chapter 2 — Electrostatic Potential and Capacitance", startPage: 51, endPage: 98, weightage: "7 Marks", formulasCount: 10, pyqsCount: 16, summary: "Potential due to point charge, equipotential surfaces, parallel plate capacitors, dielectric insertion." },
      { id: "phy-ch3", title: "Chapter 3 — Current Electricity", startPage: 99, endPage: 145, weightage: "7 Marks", formulasCount: 12, pyqsCount: 18, summary: "Drift velocity, Ohm's law, resistivity, Kirchhoff's rules, Wheatstone bridge principle." },
      { id: "phy-ch4", title: "Chapter 4 — Moving Charges and Magnetism", startPage: 146, endPage: 195, weightage: "6 Marks", formulasCount: 9, pyqsCount: 15, summary: "Biot-Savart Law, Ampere's Circuital Law, Solenoid, Force between two parallel current-carrying wires." },
      { id: "phy-ch6", title: "Chapter 6 — Electromagnetic Induction (Lenz's Law)", startPage: 205, endPage: 235, weightage: "8 Marks (High Yield)", formulasCount: 7, pyqsCount: 22, summary: "Magnetic flux, Faraday's experiments, Lenz's law and energy conservation, motional EMF, eddy currents." },
      { id: "phy-ch7", title: "Chapter 7 — Alternating Current", startPage: 236, endPage: 275, weightage: "7 Marks", formulasCount: 11, pyqsCount: 19, summary: "LCR series resonance circuit, phasor diagrams, power factor, step-up and step-down transformers." },
      { id: "phy-ch9", title: "Chapter 9 — Ray Optics and Optical Instruments", startPage: 310, endPage: 375, weightage: "9 Marks (Crucial)", formulasCount: 14, pyqsCount: 25, summary: "Reflection, refraction, total internal reflection, Lens Maker's formula, compound microscope, telescope." },
      { id: "phy-ch14", title: "Chapter 14 — Semiconductor Electronics", startPage: 440, endPage: 480, weightage: "7 Marks", formulasCount: 5, pyqsCount: 17, summary: "Intrinsic and extrinsic semiconductors, p-n junction diode, half/full wave rectifier, logic gates." }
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
        text: "### Lenz's Law Statement\nAccording to **Lenz's Law**, the polarity of the induced electromotive force (emf) is such that it produces a current whose magnetic field opposes the change in magnetic flux that produces it. [1]\n\n$$ℰ = -(dΦ_B / dt)$$\n\n### Conservation of Energy Breakdown\n1. When the North pole of a bar magnet is moved towards a closed coil, the induced current flows in an anticlockwise direction, making that face a **North pole** to repel the approaching magnet. [2]\n2. Mechanical work must be done against this repulsive force to move the magnet.\n3. This mechanical work is converted into electrical energy (induced current) and subsequently into thermal energy ($I²Rt$).\n4. If the induced polarity attracted the magnet instead, the magnet would accelerate without any external work, creating energy from nothing and violating the **First Law of Thermodynamics**. Hence, Lenz's law is a direct consequence of the **Conservation of Energy**. [3]\n\n💡 Board Exam Tip: In CBSE 3-Mark questions, always draw the magnetic dipole direction and mention that work done against the magnetic repulsive force is converted into electrical energy.",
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
    icon: "FlaskConical",
    textbook: "NCERT Chemistry Class XII (Part 1 & 2)",
    publisher: "NCERT Editorial Board",
    pagesIndexed: 520,
    chunkCount: 4210,
    status: "Indexed",
    lastIndexed: "3 hours ago",
    materials: [
      { id: "m5", title: "NCERT Chemistry Part 1 Textbook PDF", type: "textbook", pages: "1-260", size: "17.2 MB" },
      { id: "m6", title: "NCERT Chemistry Part 2 (Organic) Textbook PDF", type: "textbook", pages: "261-520", size: "19.5 MB" },
      { id: "m7", title: "Name Reactions & Mechanisms Handbook", type: "guide", pages: "1-80", size: "6.8 MB" },
      { id: "m8", title: "CBSE Chemistry 10-Year Question Bank", type: "pyq", pages: "1-135", size: "11.9 MB" }
    ],
    chapters: [
      { id: "chem-ch1", title: "Chapter 1 — Solutions (Raoult's Law)", startPage: 1, endPage: 45, weightage: "7 Marks", formulasCount: 9, pyqsCount: 15, summary: "Raoult's law, colligative properties, Van 't Hoff factor, ideal vs non-ideal solutions." },
      { id: "chem-ch2", title: "Chapter 2 — Electrochemistry (Nernst Eq)", startPage: 46, endPage: 92, weightage: "9 Marks (High Yield)", formulasCount: 11, pyqsCount: 24, summary: "Electrochemical cells, Nernst equation, Kohlrausch's law of independent migration, molar conductivity." },
      { id: "chem-ch3", title: "Chapter 3 — Chemical Kinetics (Arrhenius Eq)", startPage: 93, endPage: 135, weightage: "7 Marks", formulasCount: 8, pyqsCount: 18, summary: "Rate of reaction, zero and first order integrated rate laws, activation energy, Arrhenius equation." },
      { id: "chem-ch8", title: "Chapter 8 — Aldehydes, Ketones & Carboxylic Acids", startPage: 280, endPage: 335, weightage: "8 Marks (Board Favorite)", formulasCount: 6, pyqsCount: 26, summary: "Aldol condensation, Cannizzaro reaction, Clemmensen reduction, nucleophilic addition mechanism." },
      { id: "chem-ch9", title: "Chapter 9 — Amines & Diazonium Salts", startPage: 336, endPage: 375, weightage: "6 Marks", formulasCount: 5, pyqsCount: 16, summary: "Hoffmann bromamide degradation, carbylamine test, diazonium salt coupling reactions." },
      { id: "chem-ch10", title: "Chapter 10 — Biomolecules", startPage: 376, endPage: 410, weightage: "7 Marks", formulasCount: 4, pyqsCount: 15, summary: "Structure of glucose, peptide linkage, primary/secondary protein structures, DNA and RNA nucleotides." }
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
        text: "### Aldol Condensation Reaction\nAldehydes and ketones having **at least one α-hydrogen** undergo a reaction in the presence of dilute alkali (such as dilute NaOH or Ba(OH)₂) as catalyst to form β-hydroxy aldehydes (aldol) or β-hydroxy ketones (ketol). [1]\n\n$$2 CH₃CHO ──[dil. NaOH]──> CH₃-CH(OH)-CH₂-CHO ──[Δ, -H₂O]──> CH₃-CH=CH-CHO$$\n*(Ethanal → 3-Hydroxybutanal (Aldol) → But-2-enal (Crotonaldehyde))*\n\n### Step-by-Step Mechanism\n1. **Enolate Ion Formation**: The base (OH⁻) removes an acidic α-hydrogen from acetaldehyde to form a resonance-stabilized enolate carbanion (:CH₂CHO). [2]\n2. **Nucleophilic Attack**: The enolate ion attacks the electrophilic carbonyl carbon of a second acetaldehyde molecule.\n3. **Protonation**: The alkoxide ion captures a proton from water to form 3-hydroxybutanal (Aldol).\n4. **Dehydration on Heating**: On heating with acid or base, it undergoes elimination of water to yield an α,β-unsaturated aldehyde (**But-2-enal**). [3]",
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
        excerpt: "The enolate ion acts as a nucleophile attacking the carbonyl carbon of another molecule, forming a new carbon-carbon bond.",
        fullText: "Mechanism of Aldol: Hydroxide ion abstracts an acidic proton from the alpha position, creating a resonance-stabilized enolate anion. This carbanion attacks the electrophilic carbonyl carbon of an unreacted aldehyde, yielding an alkoxide intermediate which picks up a proton from water.",
        contextHeader: "NCERT Class 12 Chemistry > Chapter 8 > §12.4.2 Reaction Mechanism"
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
        excerpt: "Upon heating with dilute acid or base, the aldol undergoes dehydration with loss of a water molecule to give an α,β-unsaturated carbonyl compound.",
        fullText: "The aldol and ketol readily lose water on heating to form alpha-beta unsaturated carbonyl compounds (aldol condensation product). For instance, 3-hydroxybutanal gives but-2-enal.",
        contextHeader: "NCERT Class 12 Chemistry > Chapter 8 > §12.4.2 Dehydration"
      }
    ]
  },
  {
    id: "math12",
    grade: "12",
    gradeLabel: "Class 12th",
    courseId: "ncert.class12.mathematics",
    unitId: "u7-integrals",
    title: "Mathematics",
    code: "MATH-12",
    topic: "Calculus & 3D Geometry",
    subjectColor: "maths",
    icon: "Ruler",
    textbook: "NCERT Mathematics Class XII (Part 1 & 2)",
    publisher: "NCERT Editorial Board",
    pagesIndexed: 580,
    chunkCount: 4650,
    status: "Indexed",
    lastIndexed: "4 hours ago",
    materials: [
      { id: "m9", title: "NCERT Mathematics Part 1 Textbook PDF", type: "textbook", pages: "1-290", size: "19.0 MB" },
      { id: "m10", title: "NCERT Mathematics Part 2 Textbook PDF", type: "textbook", pages: "291-580", size: "21.3 MB" },
      { id: "m11", title: "3D Geometry & Vector Theorems Handbook", type: "guide", pages: "1-65", size: "5.5 MB" },
      { id: "m12", title: "CBSE Mathematics 10-Year Solved Papers", type: "pyq", pages: "1-160", size: "14.2 MB" }
    ],
    chapters: [
      { id: "math-ch1", title: "Chapter 1 — Relations and Functions", startPage: 1, endPage: 40, weightage: "5 Marks", formulasCount: 6, pyqsCount: 12, summary: "Equivalence relations, reflexive/symmetric/transitive, bijective functions, composition and inverse." },
      { id: "math-ch5", title: "Chapter 5 — Continuity and Differentiability", startPage: 140, endPage: 190, weightage: "8 Marks", formulasCount: 12, pyqsCount: 20, summary: "Chain rule, logarithmic differentiation, parametric differentiation, second order derivatives." },
      { id: "math-ch7", title: "Chapter 7 — Integrals (Integration by Parts)", startPage: 290, endPage: 360, weightage: "9 Marks (High Yield)", formulasCount: 16, pyqsCount: 28, summary: "ILATE rule, partial fractions, trigonometric integrals, definite integral limit of sum and properties." },
      { id: "math-ch10", title: "Chapter 10 — Vector Algebra", startPage: 420, endPage: 460, weightage: "5 Marks", formulasCount: 9, pyqsCount: 14, summary: "Dot product, cross product, projection of vector, area of parallelogram and triangle." },
      { id: "math-ch11", title: "Chapter 11 — Three Dimensional Geometry", startPage: 461, endPage: 510, weightage: "8 Marks (Guaranteed 5M)", formulasCount: 10, pyqsCount: 22, summary: "Direction cosines and ratios, skew lines shortest distance, angle between two lines." },
      { id: "math-ch13", title: "Chapter 13 — Probability (Bayes' Theorem)", startPage: 530, endPage: 580, weightage: "7 Marks", formulasCount: 7, pyqsCount: 18, summary: "Conditional probability, multiplication theorem, law of total probability, Bayes' theorem." }
    ],
    messages: [
      {
        id: "m-math-1",
        sender: "user",
        timestamp: "11:00 AM",
        text: "What is Integration by Parts formula, the ILATE rule, and evaluate ∫ x · sin(x) dx?"
      },
      {
        id: "m-math-2",
        sender: "assistant",
        timestamp: "11:00 AM",
        grounded: true,
        confidence: "high",
        model: "qwen2.5:3b (Mathematics)",
        text: "### Integration by Parts & ILATE Rule\nThe integral of the product of two differentiable functions $u(x)$ and $v(x)$ is evaluated using **Integration by Parts**: [1]\n\n$$∫ u · v \\, dx = u · ∫ v \\, dx - ∫ [ (du/dx) · ∫ v \\, dx ] \\, dx$$\n\n### The ILATE Rule for Priority:\n1. **I**: Inverse Trigonometric ($\sin⁻¹ x, \\cos⁻¹ x$)\n2. **L**: Logarithmic ($\ln x, \log x$)\n3. **A**: Algebraic ($x, x², 3x$)\n4. **T**: Trigonometric ($\sin x, \\cos x$)\n5. **E**: Exponential ($e^x, a^x$)\n\n### Step-by-Step for $∫ x · \\sin(x) \\, dx$:\n1. Choose $u = x$ (Algebraic) and $v = \\sin(x)$ (Trigonometric) per **ILATE rule**.\n2. Differentiating $u$: $u' = 1$; integrating $v$: $∫ \\sin(x) \\, dx = -\\cos(x)$.\n3. Applying formula: [2]\n$$∫ x · \\sin(x) \\, dx = x · (-\\cos x) - ∫ [ 1 · (-\\cos x) ] \\, dx = -x \\cos x + \\sin x + C$$\n\n💡 Board Exam Tip: In CBSE 4-Mark Calculus questions, always explicitly state the ILATE priority order and never forget the integration constant $+ C$!",
        citations: [
          { id: 1, sourceId: "math-src-1", page: "330" },
          { id: 2, sourceId: "math-src-2", page: "331" }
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
        excerpt: "Integration by parts formula: The integral of the product of two functions is equal to (First function) × (Integral of second) - Integral of [(Derivative of first) × (Integral of second)].",
        fullText: "Section 7.6 Integration by parts: Let u and v be two differentiable functions of x. By product rule of differentiation, d(uv)/dx = u dv/dx + v du/dx. Integrating both sides yields uv = ∫ u dv/dx dx + ∫ v du/dx dx, which reorganizes to ∫ u v dx = u ∫ v dx - ∫ [u' ∫ v dx] dx.",
        contextHeader: "NCERT Class 12 Maths > Chapter 7: Integrals > §7.6 Integration by Parts"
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
        similarityScore: 0.95,
        excerpt: "The choice of first function is governed by the mnemonic ILATE: Inverse trigonometric, Logarithmic, Algebraic, Trigonometric, and Exponential functions.",
        fullText: "Section 7.6.1 The ILATE rule: It provides the order of preference for selecting the first function u(x) to ensure that the resulting integral is simpler than the original expression.",
        contextHeader: "NCERT Class 12 Maths > Chapter 7: Integrals > §7.6.1 ILATE Criterion"
      }
    ]
  },
  {
    id: "bio12",
    grade: "12",
    gradeLabel: "Class 12th",
    courseId: "ncert.class12.biology",
    unitId: "u7-evolution",
    title: "Biology",
    code: "BIO-12",
    topic: "Genetics, Evolution & Biotechnology",
    subjectColor: "biology",
    icon: "HeartPulse",
    textbook: "NCERT Biology Class XII",
    publisher: "NCERT Editorial Board",
    pagesIndexed: 340,
    chunkCount: 3100,
    status: "Indexed",
    lastIndexed: "5 hours ago",
    materials: [
      { id: "m13", title: "NCERT Biology Class XII Complete PDF", type: "textbook", pages: "1-340", size: "22.5 MB" },
      { id: "m14", title: "Genetics & Recombinant DNA Flowcharts", type: "guide", pages: "1-55", size: "7.1 MB" },
      { id: "m15", title: "NEET & CBSE Biology 10-Year PYQ Bank", type: "pyq", pages: "1-120", size: "10.4 MB" }
    ],
    chapters: [
      { id: "bio-ch2", title: "Chapter 2 — Sexual Reproduction in Flowering Plants", startPage: 20, endPage: 45, weightage: "6 Marks", formulasCount: 3, pyqsCount: 16, summary: "Microsporogenesis, megasporogenesis, double fertilization, endosperm development." },
      { id: "bio-ch5", title: "Chapter 5 — Principles of Inheritance & Variation", startPage: 70, endPage: 110, weightage: "8 Marks", formulasCount: 4, pyqsCount: 22, summary: "Mendel's laws, monohybrid and dihybrid cross, linkage, sex determination, chromosomal disorders." },
      { id: "bio-ch6", title: "Chapter 6 — Molecular Basis of Inheritance", startPage: 111, endPage: 155, weightage: "9 Marks", formulasCount: 5, pyqsCount: 25, summary: "DNA structure, replication fork, transcription, genetic code, translation, lac operon." },
      { id: "bio-ch7", title: "Chapter 7 — Evolution (Hardy-Weinberg Principle)", startPage: 156, endPage: 190, weightage: "6 Marks", formulasCount: 4, pyqsCount: 18, summary: "Origin of life, Darwinian selection, Hardy-Weinberg equilibrium, adaptive radiation." },
      { id: "bio-ch11", title: "Chapter 11 — Biotechnology Principles and Processes", startPage: 240, endPage: 275, weightage: "7 Marks", formulasCount: 3, pyqsCount: 17, summary: "Restriction enzymes, cloning vectors, pBR322 plasmid, PCR steps, bioreactors." }
    ],
    messages: [
      {
        id: "m-bio-1",
        sender: "user",
        timestamp: "11:20 AM",
        text: "Explain the regulation of the Lac Operon in E. coli in the absence and presence of lactose."
      },
      {
        id: "m-bio-2",
        sender: "assistant",
        timestamp: "11:20 AM",
        grounded: true,
        confidence: "high",
        model: "qwen2.5:3b (Biology)",
        text: "### Lac Operon Regulation (Jacob & Monod)\nThe **lac operon** in *E. coli* is an inducible polycistronic operon consisting of a regulatory *i* gene, promoter (*p*), operator (*o*), and three structural genes (*z*, *y*, *a*). [1]\n\n$$Repressor + Inducer (Lactose) ──> Inactive Repressor ──> Transcription ON$$\n\n### Switching Mechanism\n1. **In Absence of Inducer (Switched OFF)**: The *i* gene constitutively synthesizes active repressor protein, which binds to the operator region and blocks RNA polymerase from transcribing the structural genes. [1]\n2. **In Presence of Inducer (Switched ON)**: Lactose (allolactose) binds to the repressor and alters its conformation so it can no longer bind the operator. RNA polymerase transcribes *lacZ* (β-galactosidase), *lacY* (permease), and *lacA* (transacetylase). [2]\n\n💡 Board Exam Tip: Always label the *i* gene as the inhibitor/regulator gene (not 'inducer') and clearly state that regulation by the repressor is called negative regulation.",
        citations: [
          { id: 1, sourceId: "bio-src-1", page: "116" },
          { id: 2, sourceId: "bio-src-2", page: "117" }
        ]
      }
    ],
    sources: [
      {
        id: "bio-src-1",
        citationNum: 1,
        page: "Page 116",
        book: "NCERT Biology Class XII",
        chapter: "Chapter 6 — Molecular Basis of Inheritance",
        author: "NCERT Editorial Board",
        confidence: "high",
        verified: true,
        similarityScore: 0.97,
        excerpt: "In the absence of an inducer, the repressor binds to the operator region of the operon and prevents RNA polymerase from transcribing the operon.",
        fullText: "Section 6.8.1 The Lac operon: Elucidation of the lac operon was a result of a close association between geneticist Francois Jacob and biochemist Jacque Monod. The i gene synthesises the repressor of the lac operon. In absence of lactose, the repressor binds to the operator and switches transcription off.",
        contextHeader: "NCERT Class 12 Biology > Chapter 6 > §6.8.1 The Lac Operon"
      },
      {
        id: "bio-src-2",
        citationNum: 2,
        page: "Page 117",
        book: "NCERT Biology Class XII",
        chapter: "Chapter 6 — Molecular Basis of Inheritance",
        author: "NCERT Editorial Board",
        confidence: "high",
        verified: true,
        similarityScore: 0.94,
        excerpt: "In the presence of an inducer such as lactose or allolactose, the repressor is inactivated by interaction with the inducer, allowing RNA polymerase access to the promoter.",
        fullText: "The z gene codes for beta-galactosidase, y gene codes for permease, and a gene encodes a transacetylase. Lactose acts as the substrate for beta-galactosidase and regulates switching on and off of the operon.",
        contextHeader: "NCERT Class 12 Biology > Chapter 6 > §6.8.1 Inducible Transcription"
      }
    ]
  },
  {
    id: "cs12",
    grade: "12",
    gradeLabel: "Class 12th",
    courseId: "tnboard.class12.cs",
    unitId: "tnboard.class12.cs.reema_ed2.u1",
    title: "Computer Science",
    code: "CS-12",
    topic: "Python, Data Structures, SQL & Networks",
    subjectColor: "cs",
    icon: "Code2",
    textbook: "NCERT & State Board Computer Science Class XII",
    publisher: "NCERT / State Board",
    pagesIndexed: 360,
    chunkCount: 2940,
    status: "Indexed",
    lastIndexed: "45 mins ago",
    materials: [
      { id: "m19", title: "NCERT Computer Science Class XII PDF", type: "textbook", pages: "1-340", size: "15.6 MB" },
      { id: "m20", title: "Python File Handling & Stack Programs", type: "guide", pages: "1-60", size: "5.2 MB" },
      { id: "m21", title: "SQL Joins & Networking 10-Yr PYQs", type: "pyq", pages: "1-95", size: "8.7 MB" }
    ],
    chapters: [
      { id: "cs-ch1", title: "Chapter 1 — Functions, Subroutines & Abstraction", startPage: 7, endPage: 36, weightage: "8 Marks", formulasCount: 4, pyqsCount: 14, summary: "Parameters vs arguments, interface vs implementation, pure/impure functions, Big-O time complexity." },
      { id: "cs-ch3", title: "Chapter 3 — File Handling in Python", startPage: 55, endPage: 82, weightage: "7 Marks", formulasCount: 3, pyqsCount: 19, summary: "Text, binary (pickle), and CSV file operations using with open(), readlines(), seek(), and tell()." },
      { id: "cs-ch4", title: "Chapter 4 — Data Structures: Stacks", startPage: 85, endPage: 112, weightage: "6 Marks", formulasCount: 3, pyqsCount: 16, summary: "LIFO stack operations (push, pop, peek), Python list implementation, overflow/underflow checks." },
      { id: "cs-ch8", title: "Chapter 8 — Structured Query Language (SQL)", startPage: 195, endPage: 240, weightage: "12 Marks (High Yield)", formulasCount: 5, pyqsCount: 26, summary: "DDL/DML commands, aggregate functions, GROUP BY with HAVING, equi-joins and natural joins." },
      { id: "cs-ch11", title: "Chapter 11 — Computer Networks & Security", startPage: 270, endPage: 325, weightage: "10 Marks", formulasCount: 4, pyqsCount: 21, summary: "Topologies, switching techniques, TCP/IP, HTTP/HTTPS, firewalls and network protocols." }
    ],
    messages: [
      {
        id: "m-cs-1",
        sender: "user",
        timestamp: "10:40 AM",
        text: "What are the essential characteristics of an algorithm and how is worst-case complexity expressed?"
      },
      {
        id: "m-cs-2",
        sender: "assistant",
        timestamp: "10:40 AM",
        grounded: true,
        confidence: "high",
        model: "qwen2.5:3b (Computer Science)",
        text: "### Essential Characteristics of an Algorithm\nAn algorithm is a finite sequence of unambiguous instructions that solves a problem. Every valid algorithm must satisfy five core properties: [1]\n\n1. **Input & Output**: Accepts zero or more external inputs and produces at least one output.\n2. **Finiteness**: Terminates after a finite number of steps.\n3. **Definiteness**: Every step is clear and unambiguous.\n4. **Correctness & Effectiveness**: Produces accurate results using basic executable operations.\n\n### Worst-Case Complexity (Big-O Notation)\nTime complexity quantifies execution duration as a function of input size $n$. **Big-O notation** ($O(n)$) represents the asymptotic upper bound on running time in the worst-case scenario. [2]\n\n$$T(n) = O(f(n)) \\iff T(n) \\le c \\cdot f(n) \\text{ for } n \\ge n_0$$\n\n💡 Board Exam Tip: When comparing search algorithms, contrast Linear Search $O(n)$ against Binary Search $O(\\log n)$ on sorted arrays.",
        citations: [
          { id: 1, sourceId: "cs-src-1", page: "31" },
          { id: 2, sourceId: "cs-src-2", page: "32" }
        ]
      }
    ],
    sources: [
      {
        id: "cs-src-1",
        citationNum: 1,
        page: "Page 31",
        book: "Computer Science 12th Std — State & NCERT",
        chapter: "Unit 1 — Algorithmic Strategies",
        author: "Curriculum Editorial Board",
        confidence: "high",
        verified: true,
        similarityScore: 0.98,
        excerpt: "An algorithm must possess Input, Output, Finiteness, Definiteness, and Correctness.",
        fullText: "Section 4.2 Characteristics of an Algorithm: An algorithm is a finite set of instructions to accomplish a particular task. It must take zero or more inputs, produce at least one output, terminate after finite steps (finiteness), have unambiguous instructions (definiteness), and remain error-free (correctness).",
        contextHeader: "Class 12 Computer Science > Unit 1 > §4.2 Characteristics of an Algorithm"
      },
      {
        id: "cs-src-2",
        citationNum: 2,
        page: "Page 32",
        book: "Computer Science 12th Std — State & NCERT",
        chapter: "Unit 1 — Algorithmic Strategies",
        author: "Curriculum Editorial Board",
        confidence: "high",
        verified: true,
        similarityScore: 0.95,
        excerpt: "Big-O notation, denoted as O(n), describes the upper bound of an algorithm's running time in the worst-case scenario.",
        fullText: "Section 4.3 Asymptotic Notations: Time complexity measures execution growth as input size n increases. Big-O notation provides the upper bound (worst-case complexity), whereas Big-Omega gives the lower bound (best-case).",
        contextHeader: "Class 12 Computer Science > Unit 1 > §4.3 Big-O Notation"
      }
    ]
  },
  {
    id: "sci10",
    grade: "10",
    gradeLabel: "Class 10th",
    courseId: "ncert.class10.science",
    unitId: "u12-electricity",
    title: "Science 10th",
    code: "SCI-10",
    topic: "Physics & Chemistry Foundation",
    subjectColor: "cs",
    icon: "Atom",
    textbook: "NCERT Science Class X",
    publisher: "NCERT Editorial Board",
    pagesIndexed: 310,
    chunkCount: 2850,
    status: "Indexed",
    lastIndexed: "6 hours ago",
    materials: [
      { id: "m16", title: "NCERT Science Class X Textbook PDF", type: "textbook", pages: "1-310", size: "18.8 MB" },
      { id: "m17", title: "Class 10 Formula & Reaction Sheet", type: "guide", pages: "1-45", size: "4.9 MB" },
      { id: "m18", title: "CBSE Class 10th Board 10-Year Papers", type: "pyq", pages: "1-110", size: "9.2 MB" }
    ],
    chapters: [
      { id: "sci-ch1", title: "Chapter 1 — Chemical Reactions and Equations", startPage: 1, endPage: 25, weightage: "5 Marks", formulasCount: 4, pyqsCount: 15, summary: "Balancing equations, combination, decomposition, displacement, redox reactions." },
      { id: "sci-ch10", title: "Chapter 10 — Light: Reflection and Refraction", startPage: 160, endPage: 195, weightage: "7 Marks", formulasCount: 6, pyqsCount: 20, summary: "Spherical mirrors, mirror formula, refractive index, lens formula, magnification, power of lens." },
      { id: "sci-ch12", title: "Chapter 12 — Electricity (Ohm's Law)", startPage: 196, endPage: 230, weightage: "8 Marks", formulasCount: 8, pyqsCount: 22, summary: "Electric current, potential difference, Ohm's law, factors affecting resistance, Joule's heating." }
    ],
    messages: [
      {
        id: "m-sci10-1",
        sender: "user",
        timestamp: "04:10 PM",
        text: "State Ohm's Law and explain what happens to the resistance of a wire if its length is doubled without changing volume."
      },
      {
        id: "m-sci10-2",
        sender: "assistant",
        timestamp: "04:10 PM",
        grounded: true,
        confidence: "high",
        model: "qwen2.5:3b (Class 10 Science)",
        text: "### Ohm's Law Statement\nAt constant temperature and physical conditions, the potential difference $V$ across the ends of a metallic conductor is directly proportional to the current $I$ flowing through it. [1]\n\n$$V = I \\cdot R \\quad \\text{and} \\quad R = \\rho \\cdot \\frac{L}{A}$$\n\n### Effect of Stretching a Wire to Double Length\n1. Since total volume ($V_{vol} = A \\cdot L$) remains constant, doubling length ($L' = 2L$) halves the cross-sectional area ($A' = A / 2$). [2]\n2. Resistivity $\\rho$ depends only on the material and temperature, so it remains unchanged.\n3. Substituting into the resistance relation gives $R' = \\rho (2L) / (A/2) = 4R$. Thus, the new resistance becomes **4 times** the original resistance. [2]\n\n💡 Board Exam Tip: Always explicitly state \"provided temperature remains constant\" to secure the full 1-Mark definition credit.",
        citations: [
          { id: 1, sourceId: "sci10-src-1", page: "200" },
          { id: 2, sourceId: "sci10-src-2", page: "205" }
        ]
      }
    ],
    sources: [
      {
        id: "sci10-src-1",
        citationNum: 1,
        page: "Page 200",
        book: "NCERT Science Class X",
        chapter: "Chapter 12 — Electricity",
        author: "NCERT Editorial Board",
        confidence: "high",
        verified: true,
        similarityScore: 0.98,
        excerpt: "The potential difference V across the ends of a given metallic wire in an electric circuit is directly proportional to the current flowing through it, provided its temperature remains the same.",
        fullText: "Section 12.4 Ohm's Law: In 1827, Georg Simon Ohm found out the relationship between current I flowing in a metallic wire and the potential difference across its terminals. V / I = constant = R, where R is resistance measured in Ohms (Ω).",
        contextHeader: "NCERT Class 10 Science > Chapter 12: Electricity > §12.4 Ohm's Law"
      },
      {
        id: "sci10-src-2",
        citationNum: 2,
        page: "Page 205",
        book: "NCERT Science Class X",
        chapter: "Chapter 12 — Electricity",
        author: "NCERT Editorial Board",
        confidence: "high",
        verified: true,
        similarityScore: 0.95,
        excerpt: "The resistance of a uniform metallic conductor is directly proportional to its length (l) and inversely proportional to the area of cross-section (A).",
        fullText: "Section 12.5 Factors on which the Resistance of a Conductor Depends: R = ρ l / A, where ρ (rho) is a constant of proportionality called electrical resistivity of the material of the conductor. Its SI unit is Ω m.",
        contextHeader: "NCERT Class 10 Science > Chapter 12: Electricity > §12.5 Resistance & Resistivity"
      }
    ]
  }
];

export const GLOSSARY_KEYWORDS = {
  "Lenz's Law": {
    term: "Lenz's Law",
    subject: "Physics",
    chapter: "Chapter 6: Electromagnetic Induction",
    definition: "The polarity of induced electromotive force (emf) is always such that it tends to produce a current whose magnetic field opposes the change in magnetic flux that produces it (ℰ = -dΦ_B/dt).",
    explanation: "Named after Heinrich Lenz (1834). It acts as an electromagnetic analogue to inertia. When a magnet approaches a loop, the loop induces a like magnetic pole to repel it. Mechanical work done against this opposition is converted into electrical energy.",
    cbseKey: "CBSE Marking Key: Always emphasize that Lenz's law is a direct consequence of the Conservation of Energy.",
    formula: "ℰ = -dΦ_B / dt"
  },
  "magnetic flux": {
    term: "Magnetic Flux",
    subject: "Physics",
    chapter: "Chapter 6: Electromagnetic Induction",
    definition: "The total number of magnetic field lines passing perpendicularly through a given closed area: Φ_B = B · A · cos(θ).",
    explanation: "Measured in Webers (Wb) or Tesla-meter² (T·m²). When the flux through a conductor changes with time (via changing B, area A, or orientation angle θ), an electromotive force is induced.",
    cbseKey: "Scalar product: Φ = B · A · cos θ. Pay strict attention to angle θ with the normal to the surface.",
    formula: "Φ_B = ∫ B · dA = B A cos θ"
  },
  "Conservation of Energy": {
    term: "Conservation of Energy",
    subject: "Physics",
    chapter: "Chapter 6: Electromagnetic Induction",
    definition: "Fundamental physical law stating that energy can neither be created nor destroyed, only transformed from one form to another.",
    explanation: "In electromagnetic induction, the mechanical work performed by an external agent pushing a magnet against magnetic repulsion is precisely transformed into electrical energy (induced current) and thermal energy (I²Rt).",
    cbseKey: "Guaranteed 3-Mark question: Explain why Lenz's law obeys the 1st law of thermodynamics.",
    formula: "W_mechanical = E_electrical = I² R t"
  },
  "First Law of Thermodynamics": {
    term: "First Law of Thermodynamics",
    subject: "Physics & Chemistry",
    chapter: "Thermodynamics & Energy Balance",
    definition: "The change in internal energy of a closed system equals heat added minus work done: ΔU = q + w.",
    explanation: "Guarantees no perpetual motion machine of the first kind is possible. Energy output must strictly equal energy input.",
    cbseKey: "Standard thermodynamic sign convention: w is positive when work is done on the system.",
    formula: "ΔU = q + w"
  },
  "Aldol Condensation": {
    term: "Aldol Condensation",
    subject: "Chemistry",
    chapter: "Chapter 8: Aldehydes & Ketones",
    definition: "Reaction where aldehydes/ketones having at least one α-hydrogen react in presence of dilute alkali to yield β-hydroxyaldehydes (aldols), which upon heating eliminate water to form α,β-unsaturated aldehydes.",
    explanation: "Requires a base (dilute NaOH) to abstract an acidic α-proton. If an aldehyde lacks α-hydrogens (e.g. HCHO, C₆H₅CHO), it undergoes Cannizzaro reaction instead.",
    cbseKey: "Reagent condition is strictly 'dilute NaOH'. Heating yields conjugated double bond (But-2-enal).",
    formula: "2 CH₃CHO ──[dil. NaOH]──> CH₃-CH(OH)-CH₂-CHO ──[Δ, -H₂O]──> CH₃-CH=CH-CHO"
  },
  "enolate ion": {
    term: "Enolate Ion",
    subject: "Chemistry",
    chapter: "Chapter 8: Aldehydes & Ketones",
    definition: "A resonance-stabilized carbanion (:CH₂-CHO ⟷ CH₂=CH-O⁻) formed when a base removes an acidic α-hydrogen from a carbonyl compound.",
    explanation: "Acts as a potent carbon nucleophile that attacks the electrophilic carbonyl carbon of a neighboring aldehyde molecule during aldol addition.",
    cbseKey: "Acidity of α-hydrogen is due to resonance stabilization with carbonyl oxygen.",
    formula: "CH₃CHO + OH⁻ ⇌ [:CH₂CHO ⟷ CH₂=CH-O⁻] + H₂O"
  },
  "But-2-enal": {
    term: "But-2-enal (Crotonaldehyde)",
    subject: "Chemistry",
    chapter: "Chapter 8: Aldehydes & Ketones",
    definition: "An α,β-unsaturated aldehyde (CH₃-CH=CH-CHO) formed by elimination of a water molecule from 3-hydroxybutanal (aldol) upon heating.",
    explanation: "The conjugated system of the carbon-carbon double bond with the carbonyl double bond gives extra thermodynamic stability to the dehydration product.",
    cbseKey: "IUPAC Name: But-2-en-1-al. Common name: Crotonaldehyde.",
    formula: "CH₃-CH(OH)-CH₂-CHO ──[Δ, -H₂O]──> CH₃-CH=CH-CHO"
  },
  "ILATE rule": {
    term: "ILATE Rule",
    subject: "Mathematics",
    chapter: "Chapter 7: Integrals",
    definition: "Priority guideline for choosing the first function u(x) in Integration by Parts: Inverse Trig (I) > Logarithmic (L) > Algebraic (A) > Trigonometric (T) > Exponential (E).",
    explanation: "Helps choose u(x) such that its derivative du/dx simplifies the subsequent integral ∫ (du/dx · ∫ v dx) dx.",
    cbseKey: "Always write down the chosen priority before applying the formula for step marks.",
    formula: "∫ u · v dx = u ∫ v dx - ∫ [ u' ∫ v dx ] dx"
  },
  "Integration by Parts": {
    term: "Integration by Parts",
    subject: "Mathematics",
    chapter: "Chapter 7: Integrals",
    definition: "Calculus technique for integrating the product of two functions: ∫ u · v dx = u · ∫ v dx - ∫ (u' · ∫ v dx) dx.",
    explanation: "Derived from the product rule of differentiation d(uv)/dx = u'v + uv'.",
    cbseKey: "Do not forget the constant of integration + C in indefinite integrals!",
    formula: "∫ u v dx = u ∫ v dx - ∫ [ (du/dx) ∫ v dx ] dx"
  },
  "Skew Lines": {
    term: "Skew Lines",
    subject: "Mathematics",
    chapter: "Chapter 11: 3D Geometry",
    definition: "Lines in three-dimensional space that are neither parallel nor intersecting and lie in different planes.",
    explanation: "The shortest distance is along the unique line perpendicular to both given skew lines.",
    cbseKey: "Guaranteed 5-Mark CBSE question. Formula uses scalar triple product divided by magnitude of cross product.",
    formula: "d = | (a₂ - a₁) · (b₁ × b₂) | / | b₁ × b₂ |"
  },
  "Nernst Equation": {
    term: "Nernst Equation",
    subject: "Chemistry",
    chapter: "Chapter 2: Electrochemistry",
    definition: "Electrochemical equation relating the reduction potential of an electrochemical reaction to standard electrode potential, temperature, and activities of species.",
    explanation: "At 298 K, simplified to E_cell = E°_cell - (0.0591 / n) · log₁₀(Q). Shows how cell voltage decreases as reactants are consumed.",
    cbseKey: "Pure solids have concentration = 1. n is the number of moles of electrons transferred.",
    formula: "E_cell = E°_cell - (0.0591 / n) · log₁₀([Anode] / [Cathode])"
  },
  "Coulomb's Law": {
    term: "Coulomb's Law",
    subject: "Physics",
    chapter: "Chapter 1: Electric Charges & Fields",
    definition: "The electrostatic force between two stationary point charges is directly proportional to product of charges and inversely proportional to square of distance: F = k · |q₁ · q₂| / r².",
    explanation: "Operates along the line joining the centers of the charges. The proportionality constant in vacuum is 1/(4πε₀) ≈ 8.99 × 10⁹ N·m²/C².",
    cbseKey: "State the law strictly for point charges in vacuum or dielectric medium with dielectric constant K.",
    formula: "F = (1 / 4πε₀) · (|q₁ · q₂| / r²)"
  },
  "Gauss's Law": {
    term: "Gauss's Law",
    subject: "Physics",
    chapter: "Chapter 1: Electric Charges & Fields",
    definition: "The total electric flux passing through any closed Gaussian surface equals 1/ε₀ times total enclosed charge: ∮ E · dA = q_enclosed / ε₀.",
    explanation: "Extremely useful for calculating symmetric electric fields (spheres, infinite wires, planar sheets).",
    cbseKey: "Draw the cylindrical or spherical Gaussian surface clearly with area vectors for full marks.",
    formula: "∮ E · dA = q_enclosed / ε₀"
  },
  "Lens Maker's Formula": {
    term: "Lens Maker's Formula",
    subject: "Physics",
    chapter: "Chapter 9: Ray Optics",
    definition: "Formula relating the focal length of a thin lens to its refractive index and radii of curvature: 1/f = (μ - 1) · (1/R₁ - 1/R₂).",
    explanation: "Used by opticians to manufacture lenses of specified focal power from glass of known refractive index.",
    cbseKey: "5-Mark derivation in CBSE Boards. Follow Cartesian sign conventions strictly (R₁ is positive for convex lens, R₂ is negative).",
    formula: "1/f = (μ - 1) · (1/R₁ - 1/R₂)"
  },
  "Ohm's Law": {
    term: "Ohm's Law",
    subject: "Physics (Class 10 & 12)",
    chapter: "Current Electricity",
    definition: "The electric current flowing through a conductor is directly proportional to potential difference across its ends, provided temperature remains constant: V = I · R.",
    explanation: "Resistance R depends on the material's resistivity ρ, length L, and cross-sectional area A: R = ρ · (L/A).",
    cbseKey: "Mention the condition 'at constant temperature' for 1-Mark definition.",
    formula: "V = I · R   and   R = ρ · (L / A)"
  },
  "lac operon": {
    term: "Lac Operon",
    subject: "Biology",
    chapter: "Chapter 6: Molecular Basis of Inheritance",
    definition: "An inducible polycistronic operon in E. coli consisting of regulatory gene (i), promoter (p), operator (o), and structural genes (z, y, a) that metabolize lactose.",
    explanation: "Lactose acts as an inducer by binding and inactivating the repressor protein, enabling RNA polymerase to transcribe lacZ, lacY, and lacA.",
    cbseKey: "Specify that repressor-mediated control of the lac operon is an example of negative regulation.",
    formula: "i gene → Repressor + Lactose (Inducer) → Transcription ON"
  },
  "Big-O notation": {
    term: "Big-O Notation",
    subject: "Computer Science",
    chapter: "Unit 1: Algorithmic Strategies",
    definition: "Asymptotic notation O(f(n)) representing the worst-case upper bound on an algorithm's running time or space growth as input size n grows.",
    explanation: "Helps compare algorithm scalability independent of hardware, e.g., Binary Search runs in O(log n) while Linear Search runs in O(n).",
    cbseKey: "Always distinguish O(n) worst-case upper bound from Ω(n) best-case lower bound.",
    formula: "T(n) = O(f(n))  ⟺  T(n) ≤ c · f(n)"
  }
};

export const HIGH_SCHOOL_FORMULAS = [
  {
    id: "f1",
    subject: "Physics",
    grade: "12",
    title: "Coulomb's Electrostatic Force",
    formula: "F = (1 / 4πε₀) · (|q₁ · q₂| / r²)",
    description: "Force between two stationary point charges in vacuum.",
    chapter: "Chapter 1: Electric Charges & Fields",
    ncertPage: "Page 10",
    variables: [
      { symbol: "F", name: "Electrostatic Force", unit: "Newtons (N)" },
      { symbol: "q₁, q₂", name: "Point Charges", unit: "Coulombs (C)" },
      { symbol: "r", name: "Distance between charges", unit: "Meters (m)" },
      { symbol: "ε₀", name: "Permittivity of free space", unit: "8.854 × 10⁻¹² C²/N·m²" }
    ],
    examTip: "CBSE numericals strictly require converting cm or mm to standard SI meters before squaring r."
  },
  {
    id: "f2",
    subject: "Physics",
    grade: "12",
    title: "Faraday-Lenz Law of EMI",
    formula: "ℰ = -N · (dΦ_B / dt) = -N · d(B · A · cos θ) / dt",
    description: "Magnitude and direction of induced electromotive force opposing change in magnetic flux.",
    chapter: "Chapter 6: Electromagnetic Induction",
    ncertPage: "Page 208",
    variables: [
      { symbol: "ℰ", name: "Induced EMF", unit: "Volts (V)" },
      { symbol: "N", name: "Number of turns in coil", unit: "dimensionless" },
      { symbol: "Φ_B", name: "Magnetic Flux (B · A)", unit: "Webers (Wb)" },
      { symbol: "t", name: "Time interval", unit: "Seconds (s)" }
    ],
    examTip: "The negative sign carries 0.5 mark in marking scheme for representing Lenz's law."
  },
  {
    id: "f3",
    subject: "Physics",
    grade: "12",
    title: "Lens Maker's Formula",
    formula: "1/f = (μ - 1) · (1/R₁ - 1/R₂)",
    description: "Relates focal length f with refractive index μ and radii of curvature R₁ & R₂.",
    chapter: "Chapter 9: Ray Optics",
    ncertPage: "Page 326",
    variables: [
      { symbol: "f", name: "Focal length", unit: "Meters (m)" },
      { symbol: "μ", name: "Relative Refractive Index (μ₂ / μ₁)", unit: "dimensionless" },
      { symbol: "R₁, R₂", name: "Radii of spherical surfaces", unit: "Meters (m)" }
    ],
    examTip: "For equiconvex lens: R₁ = +R and R₂ = -R, so 1/f = 2(μ - 1)/R."
  },
  {
    id: "f4",
    subject: "Physics",
    grade: "12",
    title: "Gauss's Law for Line Charge",
    formula: "E = λ / (2πε₀r)",
    description: "Electric field at distance r from an infinitely long straight wire with linear charge density λ.",
    chapter: "Chapter 1: Electric Charges & Fields",
    ncertPage: "Page 35",
    variables: [
      { symbol: "E", name: "Electric Field Intensity", unit: "N/C or V/m" },
      { symbol: "λ", name: "Linear Charge Density (q/L)", unit: "Coulomb/meter (C/m)" },
      { symbol: "r", name: "Perpendicular radial distance", unit: "Meters (m)" }
    ],
    examTip: "Show cylindrical Gaussian surface with zero flux through circular planar end caps."
  },
  {
    id: "f5",
    subject: "Chemistry",
    grade: "12",
    title: "Nernst Equation (at 298 K)",
    formula: "E_cell = E°_cell - (0.0591 / n) · log₁₀([Anode] / [Cathode])",
    description: "Calculates cell electromotive force under non-standard molar concentrations.",
    chapter: "Chapter 2: Electrochemistry",
    ncertPage: "Page 70",
    variables: [
      { symbol: "E_cell", name: "Cell potential", unit: "Volts (V)" },
      { symbol: "E°_cell", name: "Standard cell potential (E°_cathode - E°_anode)", unit: "Volts (V)" },
      { symbol: "n", name: "Number of electrons transferred", unit: "moles of e⁻" },
      { symbol: "[M]", name: "Molar concentration", unit: "mol/L (M)" }
    ],
    examTip: "Pure solid electrode elements have unit concentration ([M(s)] = 1) and are omitted from quotient."
  },
  {
    id: "f6",
    subject: "Chemistry",
    grade: "12",
    title: "Arrhenius Rate Equation",
    formula: "log₁₀(k₂ / k₁) = (E_a / 2.303R) · [(T₂ - T₁) / (T₁ · T₂)]",
    description: "Temperature dependence of chemical reaction rate constant k and activation energy E_a.",
    chapter: "Chapter 3: Chemical Kinetics",
    ncertPage: "Page 112",
    variables: [
      { symbol: "k₁, k₂", name: "Rate constants at T₁, T₂", unit: "s⁻¹ or M⁻¹s⁻¹" },
      { symbol: "E_a", name: "Activation Energy", unit: "Joules/mole (J/mol)" },
      { symbol: "R", name: "Gas constant (8.314 J/K·mol)", unit: "J/K·mol" },
      { symbol: "T₁, T₂", name: "Temperatures in Kelvin", unit: "Kelvin (K)" }
    ],
    examTip: "Always convert Celsius to Kelvin (K = °C + 273.15) before calculating!"
  },
  {
    id: "f7",
    subject: "Mathematics",
    grade: "12",
    title: "Integration by Parts (ILATE)",
    formula: "∫ u · v dx = u · ∫ v dx - ∫ [ (du/dx) · ∫ v dx ] dx",
    description: "Standard technique for integrating products of two functions using ILATE priority order.",
    chapter: "Chapter 7: Integrals",
    ncertPage: "Page 330",
    variables: [
      { symbol: "u(x)", name: "First function (higher ILATE priority)", unit: "mathematical function" },
      { symbol: "v(x)", name: "Second function (easier to integrate)", unit: "mathematical function" },
      { symbol: "C", name: "Constant of integration", unit: "arbitrary constant" }
    ],
    examTip: "Never forget the constant + C in indefinite integrals!"
  },
  {
    id: "f8",
    subject: "Mathematics",
    grade: "12",
    title: "Shortest Distance Between Skew Lines",
    formula: "d = | (a₂ - a₁) · (b₁ × b₂) | / | b₁ × b₂ |",
    description: "Distance between lines r = a₁ + λb₁ and r = a₂ + μb₂ in 3D Space (Guaranteed 5M CBSE).",
    chapter: "Chapter 11: 3D Geometry",
    ncertPage: "Page 475",
    variables: [
      { symbol: "a₁, a₂", name: "Position vectors of points on lines", unit: "vectors in ℝ³" },
      { symbol: "b₁, b₂", name: "Direction vectors of lines", unit: "vectors in ℝ³" },
      { symbol: "d", name: "Shortest distance", unit: "units" }
    ],
    examTip: "Compute cross product b₁ × b₂ with 3×3 determinant and check if |b₁ × b₂| ≠ 0."
  },
  {
    id: "f9",
    subject: "Physics",
    grade: "10",
    title: "Ohm's Law & Resistance",
    formula: "V = I · R   and   R = ρ · (L / A)",
    description: "Potential difference V, current I, resistance R, and resistivity ρ with length L and area A.",
    chapter: "Chapter 12: Electricity (Class 10)",
    ncertPage: "Page 200",
    variables: [
      { symbol: "V", name: "Potential difference", unit: "Volts (V)" },
      { symbol: "I", name: "Current", unit: "Amperes (A)" },
      { symbol: "R", name: "Resistance", unit: "Ohms (Ω)" },
      { symbol: "ρ", name: "Resistivity", unit: "Ohm-meter (Ω·m)" }
    ],
    examTip: "If wire is stretched to double length, its area halves, so new resistance becomes 4R."
  },
  {
    id: "f10",
    subject: "Biology",
    grade: "12",
    title: "Hardy-Weinberg Equilibrium",
    formula: "p² + 2pq + q² = 1   and   p + q = 1",
    description: "Relates allele frequencies (p, q) to genotype frequencies in a large, randomly mating population without evolutionary forces.",
    chapter: "Chapter 7: Evolution",
    ncertPage: "Page 136",
    variables: [
      { symbol: "p", name: "Frequency of dominant allele (A)", unit: "proportion (0–1)" },
      { symbol: "q", name: "Frequency of recessive allele (a)", unit: "proportion (0–1)" },
      { symbol: "2pq", name: "Heterozygous carrier frequency (Aa)", unit: "proportion (0–1)" }
    ],
    examTip: "Always solve for q = √(q²) from the homozygous recessive phenotype first, then find p = 1 - q."
  },
  {
    id: "f11",
    subject: "Physics",
    grade: "10",
    title: "Mirror & Lens Formula",
    formula: "1/f = 1/v + 1/u (Mirror)   |   1/f = 1/v - 1/u (Lens)",
    description: "Connects object distance u, image distance v, and focal length f using the New Cartesian Sign Convention.",
    chapter: "Chapter 10: Light — Reflection & Refraction",
    ncertPage: "Page 169",
    variables: [
      { symbol: "f", name: "Focal length", unit: "Meters (m) or cm" },
      { symbol: "u", name: "Object distance (always negative)", unit: "Meters (m) or cm" },
      { symbol: "v", name: "Image distance", unit: "Meters (m) or cm" }
    ],
    examTip: "Power of a lens P = 1/f(m) is measured in Dioptres (D); always convert f from cm to meters first."
  }
];

export const QUESTION_BANK = [
  {
    id: "qb1",
    subject: "Physics",
    grade: "12",
    chapter: "Chapter 6: Electromagnetic Induction",
    year: "CBSE 2024",
    marksType: "3 Marks",
    marksNumber: 3,
    type: "Conceptual Reasoning",
    difficulty: "Medium",
    question: "State Lenz's law in electromagnetic induction. Predict the direction of induced current in a metal ring when the north pole of a bar magnet approaches it from above. Explain how this obeys conservation of energy.",
    solutionSummary: "1. Lenz's law statement (1 Mark): Polarity of induced emf is such that it opposes the flux change causing it (ℰ = -dΦ/dt).\n2. Ring prediction (1 Mark): As North pole approaches from above, the top face of the ring develops North polarity to repel it, creating an anticlockwise induced current when viewed from above.\n3. Conservation of energy (1 Mark): Mechanical work done by the external agent in moving the magnet against magnetic repulsion is converted into electrical energy.",
    ncertReference: "NCERT Class 12 Physics §6.4 (Page 210-212)"
  },
  {
    id: "qb2",
    subject: "Physics",
    grade: "12",
    chapter: "Chapter 1: Electric Charges and Fields",
    year: "CBSE 2023",
    marksType: "5 Marks",
    marksNumber: 5,
    type: "Derivation & Numerical",
    difficulty: "Hard",
    question: "(a) Using Gauss's law, obtain an expression for electric field due to an infinitely long straight uniformly charged wire of linear charge density λ.\n(b) An infinite line charge produces a field of 9 × 10⁴ N/C at a distance of 2 cm. Calculate the linear charge density.",
    solutionSummary: "Part (a) [3.5 Marks]:\n1. Cylindrical Gaussian surface of radius r and length L coaxial with wire.\n2. Flux through two circular end caps = 0 (E ⊥ dA).\n3. Flux through curved surface = E · (2πrL).\n4. Total enclosed charge q = λL.\n5. Applying Gauss's law: E(2πrL) = λL / ε₀ ⟹ E = λ / (2πε₀r).\n\nPart (b) [1.5 Marks]:\nλ = E · 2πε₀ · r = (9 × 10⁴) × [1 / (2 × 9 × 10⁹)] × 0.02 = 10 × 10⁻⁸ C/m = 0.1 μC/m.",
    ncertReference: "NCERT Class 12 Physics §1.15.1 (Page 35-37)"
  },
  {
    id: "qb3",
    subject: "Chemistry",
    grade: "12",
    chapter: "Chapter 8: Aldehydes, Ketones & Carboxylic Acids",
    year: "CBSE 2024",
    marksType: "3 Marks",
    marksNumber: 3,
    type: "Name Reaction & Mechanism",
    difficulty: "Medium",
    question: "Explain the mechanism of Aldol condensation of Ethanal (acetaldehyde) in the presence of dilute NaOH. Write the IUPAC name and structure of the product obtained when the aldol is heated.",
    solutionSummary: "1. Formation of enolate ion (1 Mark): OH⁻ removes acidic α-hydrogen from CH₃CHO to form :CH₂-CHO.\n2. Nucleophilic attack (1 Mark): :CH₂-CHO attacks carbonyl carbon of 2nd CH₃CHO to give alkoxide ion, which protonates to 3-hydroxybutanal (Aldol).\n3. Dehydration on heating (1 Mark): Loss of H₂O produces But-2-en-1-al (CH₃-CH=CH-CHO, Crotonaldehyde).",
    ncertReference: "NCERT Class 12 Chemistry §12.4.2 (Page 365-367)"
  },
  {
    id: "qb4",
    subject: "Chemistry",
    grade: "12",
    chapter: "Chapter 2: Electrochemistry",
    year: "CBSE 2023",
    marksType: "5 Marks",
    marksNumber: 5,
    type: "Numerical & Concept",
    difficulty: "Hard",
    question: "Represent the cell in which the following reaction takes place:\nMg(s) + 2Ag⁺(0.0001 M) → Mg²⁺(0.130 M) + 2Ag(s)\nCalculate its E_cell at 298 K if E°_cell = 3.17 V.",
    solutionSummary: "1. Cell Representation (1 Mark): Mg(s) | Mg²⁺(0.130 M) || Ag⁺(0.0001 M) | Ag(s).\n2. Nernst Equation (1 Mark): E_cell = E°_cell - (0.0591 / n) · log₁₀([Mg²⁺] / [Ag⁺]²).\n3. Electron count (0.5 Mark): n = 2.\n4. Calculation (2.5 Marks):\nE_cell = 3.17 - (0.0591 / 2) · log₁₀(0.130 / (10⁻⁴)²)\n= 3.17 - 0.02955 · log₁₀(0.130 × 10⁸) = 3.17 - 0.02955 · (7.114) = 3.17 - 0.21 = 2.96 V.",
    ncertReference: "NCERT Class 12 Chemistry §2.2.1 (Page 71-73)"
  },
  {
    id: "qb5",
    subject: "Mathematics",
    grade: "12",
    chapter: "Chapter 11: 3D Geometry",
    year: "CBSE 2024",
    marksType: "5 Marks",
    marksNumber: 5,
    type: "Vector 3D Geometry",
    difficulty: "Hard",
    question: "Find the shortest distance between the lines whose vector equations are:\n$\vec{r} = (\hat{i} + 2\hat{j} + 3\hat{k}) + λ(\hat{i} - 3\hat{j} + 2\hat{k})$\n$\vec{r} = (4\hat{i} + 5\hat{j} + 6\hat{k}) + μ(2\hat{i} + 3\hat{j} + \hat{k})$",
    solutionSummary: "1. Identify coordinates (1 Mark): a₁ = i+2j+3k, b₁ = i-3j+2k, a₂ = 4i+5j+6k, b₂ = 2i+3j+k.\n2. Vector difference (1 Mark): a₂ - a₁ = 3i + 3j + 3k.\n3. Cross product (1.5 Marks):\nb₁ × b₂ = |i j k; 1 -3 2; 2 3 1| = i(-3-6) - j(1-4) + k(3-(-6)) = -9i + 3j + 9k.\nMagnitude |b₁ × b₂| = √((-9)² + 3² + 9²) = √(81 + 9 + 81) = √171 = 3√19.\n4. Dot Product (1 Mark): (a₂ - a₁) · (b₁ × b₂) = 3(-9) + 3(3) + 3(9) = -27 + 9 + 27 = 9.\n5. Shortest Distance (0.5 Mark): d = |9 / (3√19)| = 3 / √19 units.",
    ncertReference: "NCERT Class 12 Maths §11.5 (Page 475-477)"
  },
  {
    id: "qb6",
    subject: "Mathematics",
    grade: "12",
    chapter: "Chapter 7: Integrals",
    year: "CBSE 2023",
    marksType: "3 Marks",
    marksNumber: 3,
    type: "Calculus",
    difficulty: "Medium",
    question: "Evaluate the integral: $∫ x · \sec²(x) \\, dx$ using Integration by Parts.",
    solutionSummary: "1. Priority (0.5 Mark): By ILATE, u = x (Algebraic), v = sec²(x) (Trigonometric).\n2. Formula (0.5 Mark): ∫ u v dx = u ∫ v dx - ∫ [u' ∫ v dx] dx.\n3. Integrals (1 Mark): ∫ sec² x dx = tan x; u' = 1.\n4. Substitution (1 Mark): ∫ x sec² x dx = x tan x - ∫ (1 · tan x) dx = x tan x - ln|sec x| + C.",
    ncertReference: "NCERT Class 12 Maths §7.6 (Page 330)"
  },
  {
    id: "qb7",
    subject: "Physics",
    grade: "10",
    chapter: "Chapter 12: Electricity",
    year: "CBSE 2024",
    marksType: "3 Marks",
    marksNumber: 3,
    type: "Numerical & Law",
    difficulty: "Easy",
    question: "State Ohm's law. A cylindrical wire of length L and cross-sectional area A has resistance R. What will be the resistance of another wire of the same material having length 2L and cross-sectional area A/2?",
    solutionSummary: "1. Ohm's Law (1 Mark): Current flowing through a conductor is directly proportional to potential difference across it, provided temperature remains constant (V = IR).\n2. Initial resistance (1 Mark): R = ρ · (L / A).\n3. New resistance (1 Mark): R' = ρ · (2L) / (A / 2) = 4 · [ρ · (L / A)] = 4R. The new resistance is 4 times the initial resistance.",
    ncertReference: "NCERT Class 10 Science §12.2-12.4 (Page 200-205)"
  }
];

export const QUIZ_COLLECTION = [
  {
    id: "q1",
    subject: "Physics",
    chapter: "Chapter 6: Electromagnetic Induction",
    question: "Which fundamental physical law is represented by the negative sign in Faraday-Lenz law: ℰ = -dΦ_B/dt?",
    options: [
      { label: "A", text: "Law of Conservation of Charge" },
      { label: "B", text: "Law of Conservation of Energy" },
      { label: "C", text: "Law of Conservation of Linear Momentum" },
      { label: "D", text: "Ampere's Circuital Law" }
    ],
    correct: "B",
    explanation: "The negative sign represents Lenz's law, which states that the induced emf opposes the flux change causing it. Mechanical work done against this opposition converts into electrical energy, fulfilling conservation of energy (NCERT Class 12 Physics §6.4)."
  },
  {
    id: "q2",
    subject: "Chemistry",
    chapter: "Chapter 8: Aldehydes & Ketones",
    question: "Which of the following molecules CANNOT undergo Aldol condensation?",
    options: [
      { label: "A", text: "Acetaldehyde (CH₃CHO)" },
      { label: "B", text: "Propanone (CH₃COCH₃)" },
      { label: "C", text: "Benzaldehyde (C₆H₅CHO)" },
      { label: "D", text: "Propanal (CH₃CH₂CHO)" }
    ],
    correct: "C",
    explanation: "Benzaldehyde has no α-hydrogen attached to the carbonyl carbon. Molecules without α-hydrogens undergo Cannizzaro reaction instead of Aldol condensation (NCERT Class 12 Chemistry §12.4.2)."
  },
  {
    id: "q3",
    subject: "Mathematics",
    chapter: "Chapter 7: Integrals",
    question: "According to the ILATE rule in Integration by Parts, which of these functions has highest priority to be chosen as u(x)?",
    options: [
      { label: "A", text: "Exponential function (eˣ)" },
      { label: "B", text: "Algebraic function (x²)" },
      { label: "C", text: "Inverse Trigonometric function (sin⁻¹ x)" },
      { label: "D", text: "Logarithmic function (ln x)" }
    ],
    correct: "C",
    explanation: "In 'ILATE', 'I' stands for Inverse Trigonometric functions, which have highest priority for u(x) to simplify the derivative (NCERT Class 12 Maths §7.6)."
  },
  {
    id: "q4",
    subject: "Physics",
    chapter: "Chapter 1: Electric Charges and Fields",
    question: "What is the electric flux through a Gaussian surface enclosing an electric dipole of charge +q and -q?",
    options: [
      { label: "A", text: "q / ε₀" },
      { label: "B", text: "2q / ε₀" },
      { label: "C", text: "Zero" },
      { label: "D", text: "-q / ε₀" }
    ],
    correct: "C",
    explanation: "By Gauss's law, total flux Φ = q_enclosed / ε₀. For a dipole, the net enclosed charge is (+q) + (-q) = 0, so the total electric flux is zero (NCERT Class 12 Physics §1.14)."
  },
  {
    id: "q5",
    subject: "Chemistry",
    chapter: "Chapter 2: Electrochemistry",
    question: "At 298 K, what happens to the cell potential E_cell if the concentration of anode ions is increased in a Daniell cell?",
    options: [
      { label: "A", text: "E_cell increases" },
      { label: "B", text: "E_cell decreases" },
      { label: "C", text: "E_cell remains constant" },
      { label: "D", text: "E_cell drops to zero instantly" }
    ],
    correct: "B",
    explanation: "According to the Nernst equation E_cell = E°_cell - (0.0591 / n) · log₁₀([Anode] / [Cathode]), increasing [Anode] increases the subtracted logarithmic term, causing E_cell to decrease (NCERT Class 12 Chemistry §2.2)."
  }
];
