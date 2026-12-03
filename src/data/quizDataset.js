// src/data/quizDataset.js
// Structured questions across 4 Marks Tiers: MCQs (1M), Short Answer (2M), Conceptual (3M), Long/Numerical (5M)

export const QUIZ_SUBJECTS = ["Physics", "Chemistry", "Mathematics", "Computer Science", "Biology"];

export const QUIZ_SCOPE_TREE = {
  Physics: {
    "Unit 1: Electrostatics & Potential": [
      "Lesson 1.1: Coulomb's Law & Electric Dipoles",
      "Lesson 1.2: Gauss's Law & Applications",
      "Lesson 1.3: Capacitors & Dielectrics"
    ],
    "Unit 2: Electrodynamics & Magnetism": [
      "Lesson 2.1: Current Electricity & Kirchhoff's Laws",
      "Lesson 2.2: Biot-Savart & Ampere's Circuital Law",
      "Lesson 2.3: Faraday's & Lenz's Law of Induction",
      "Lesson 2.4: Alternating Currents & Resonance"
    ],
    "Unit 3: Optics & Modern Physics": [
      "Lesson 3.1: Wave Optics & Interference",
      "Lesson 3.2: Dual Nature of Matter & Radiation",
      "Lesson 3.3: Semiconductor Diodes & Logic Gates"
    ]
  },
  Chemistry: {
    "Unit 1: Physical Chemistry": [
      "Lesson 1.1: Solutions & Colligative Properties",
      "Lesson 1.2: Electrochemistry & Nernst Equation",
      "Lesson 1.3: Chemical Kinetics & Rate Laws"
    ],
    "Unit 2: Organic Chemistry": [
      "Lesson 2.1: Haloalkanes & Haloarenes",
      "Lesson 2.2: Alcohols, Phenols & Ethers",
      "Lesson 2.3: Aldehydes, Ketones & Aldol Reactions",
      "Lesson 2.4: Amines & Diazonium Salts"
    ],
    "Unit 3: Inorganic Chemistry": [
      "Lesson 3.1: Coordination Compounds & Crystal Field Theory",
      "Lesson 3.2: d- and f-Block Elements"
    ]
  },
  Mathematics: {
    "Unit 1: Calculus": [
      "Lesson 1.1: Continuity & Differentiability",
      "Lesson 1.2: Applications of Derivatives",
      "Lesson 1.3: Indefinite & Definite Integrals",
      "Lesson 1.4: Differential Equations"
    ],
    "Unit 2: Algebra & Vectors": [
      "Lesson 2.1: Matrices & Determinants",
      "Lesson 2.2: Vector Algebra & Dot/Cross Products",
      "Lesson 2.3: Three-Dimensional Geometry"
    ],
    "Unit 3: Probability": [
      "Lesson 3.1: Conditional Probability & Bayes' Theorem"
    ]
  },
  "Computer Science": {
    "Unit 1: Computational Thinking & Programming": [
      "Lesson 1.1: Python Functions & Recursion",
      "Lesson 1.2: File Handling (Text, Binary & CSV)",
      "Lesson 1.3: Data Structures (Stacks & Queues)"
    ],
    "Unit 2: Computer Networks": [
      "Lesson 2.1: Network Devices & Topologies",
      "Lesson 2.2: Transmission Media & Protocols",
      "Lesson 2.3: Network Security & Web Services"
    ],
    "Unit 3: Database Management": [
      "Lesson 3.1: Relational Data Model & Keys",
      "Lesson 3.2: SQL Queries, Joins & Grouping",
      "Lesson 3.3: Python Database Connectivity (PyMySQL)"
    ]
  },
  Biology: {
    "Unit 1: Genetics & Molecular Inheritance": [
      "Lesson 1.1: Mendelian Inheritance & Variations",
      "Lesson 1.2: DNA Replication & Lac Operon"
    ],
    "Unit 2: Evolution & Biotechnology": [
      "Lesson 2.1: Hardy-Weinberg Principle & Natural Selection",
      "Lesson 2.2: Recombinant DNA, PCR & Cloning Vectors"
    ]
  }
};

export const QUIZ_LESSONS = {
  Physics: [
    "Lesson 1.1: Coulomb's Law & Electric Dipoles",
    "Lesson 1.2: Gauss's Law & Applications",
    "Lesson 1.3: Capacitors & Dielectrics",
    "Lesson 2.1: Current Electricity & Kirchhoff's Laws",
    "Lesson 2.2: Biot-Savart & Ampere's Circuital Law",
    "Lesson 2.3: Faraday's & Lenz's Law of Induction",
    "Lesson 2.4: Alternating Currents & Resonance",
    "Lesson 3.1: Wave Optics & Interference",
    "Lesson 3.2: Dual Nature of Matter & Radiation",
    "Lesson 3.3: Semiconductor Diodes & Logic Gates"
  ],
  Chemistry: [
    "Lesson 1.1: Solutions & Colligative Properties",
    "Lesson 1.2: Electrochemistry & Nernst Equation",
    "Lesson 1.3: Chemical Kinetics & Rate Laws",
    "Lesson 2.1: Haloalkanes & Haloarenes",
    "Lesson 2.2: Alcohols, Phenols & Ethers",
    "Lesson 2.3: Aldehydes, Ketones & Aldol Reactions",
    "Lesson 2.4: Amines & Diazonium Salts",
    "Lesson 3.1: Coordination Compounds & Crystal Field Theory",
    "Lesson 3.2: d- and f-Block Elements"
  ],
  Mathematics: [
    "Lesson 1.1: Continuity & Differentiability",
    "Lesson 1.2: Applications of Derivatives",
    "Lesson 1.3: Indefinite & Definite Integrals",
    "Lesson 1.4: Differential Equations",
    "Lesson 2.1: Matrices & Determinants",
    "Lesson 2.2: Vector Algebra & Dot/Cross Products",
    "Lesson 2.3: Three-Dimensional Geometry",
    "Lesson 3.1: Conditional Probability & Bayes' Theorem"
  ],
  "Computer Science": [
    "Lesson 1.1: Python Functions & Recursion",
    "Lesson 1.2: File Handling (Text, Binary & CSV)",
    "Lesson 1.3: Data Structures (Stacks & Queues)",
    "Lesson 2.1: Network Devices & Topologies",
    "Lesson 2.2: Transmission Media & Protocols",
    "Lesson 2.3: Network Security & Web Services",
    "Lesson 3.1: Relational Data Model & Keys",
    "Lesson 3.2: SQL Queries, Joins & Grouping",
    "Lesson 3.3: Python Database Connectivity (PyMySQL)"
  ],
  Biology: [
    "Lesson 1.1: Mendelian Inheritance & Variations",
    "Lesson 1.2: DNA Replication & Lac Operon",
    "Lesson 2.1: Hardy-Weinberg Principle & Natural Selection",
    "Lesson 2.2: Recombinant DNA, PCR & Cloning Vectors"
  ]
};

export const QUIZ_DATASET = [
  // ═════════════════════════════════════════════════════════════
  // PHYSICS
  // ═════════════════════════════════════════════════════════════
  {
    id: "phy_01",
    subject: "Physics",
    unit: "Unit 1: Electrostatics & Potential",
    lesson: "Lesson 1.2: Gauss's Law & Applications",
    topic: "Gauss's Law",
    difficulty: "Easy",
    format: "mcq",
    type: "single",
    marks: 1,
    question: "What is the net electric flux through a closed Gaussian surface enclosing an electric dipole of charges +q and -q?",
    options: [
      { label: "A", text: "q / ε₀" },
      { label: "B", text: "2q / ε₀" },
      { label: "C", text: "Zero" },
      { label: "D", text: "-q / ε₀" }
    ],
    correct: "C",
    hint: "Recall Gauss's theorem: Φ_E = q_enclosed / ε₀. What is the net enclosed charge of a dipole?",
    explanation: "By Gauss's law, total electric flux Φ = q_enclosed / ε₀. For any dipole, the net charge is (+q) + (-q) = 0. Hence the total flux passing through the closed Gaussian surface is identically zero.",
    ncertReference: "NCERT Class 12 Physics §1.14 (Page 33)"
  },
  {
    id: "phy_02",
    subject: "Physics",
    unit: "Unit 1: Electrostatics & Potential",
    lesson: "Lesson 1.3: Capacitors & Dielectrics",
    topic: "Capacitance",
    difficulty: "Medium",
    format: "mcq",
    type: "multiple",
    marks: 1,
    question: "A parallel plate capacitor is charged by a battery and then disconnected. A dielectric slab of constant K > 1 is then inserted between the plates. Which of the following statements are TRUE?",
    options: [
      { label: "A", text: "The capacitance increases by a factor of K." },
      { label: "B", text: "The charge Q on the plates remains constant." },
      { label: "C", text: "The potential difference V across the plates increases by K." },
      { label: "D", text: "The stored electrostatic energy decreases to U₀ / K." }
    ],
    correct: ["A", "B", "D"],
    hint: "Battery is disconnected, so charge cannot escape. What happens to capacitance C' = K*C₀ and potential V' = Q/C'?",
    explanation: "Since the battery is disconnected, charge Q remains unchanged (Statement B). The capacitance becomes C' = K·C₀ (Statement A). The potential drops to V' = Q/(K·C₀) = V₀/K (Statement C is false). Stored energy becomes U' = Q²/(2C') = U₀/K, which is decreased (Statement D).",
    ncertReference: "NCERT Class 12 Physics §2.13 (Page 77-80)"
  },
  {
    id: "phy_03",
    subject: "Physics",
    unit: "Unit 1: Electrostatics & Potential",
    lesson: "Lesson 1.1: Coulomb's Law & Electric Dipoles",
    topic: "Electric Dipoles",
    difficulty: "Medium",
    format: "2m",
    type: "short",
    marks: 2,
    question: "Define the term 'electric dipole moment'. State whether it is a scalar or vector quantity and write its SI unit.",
    acceptableAnswers: ["coulomb metre", "c-m", "vector quantity", "coulomb meter"],
    solutionSummary: "Electric dipole moment p = q × 2a, directed from negative to positive charge. It is a vector quantity with SI unit Coulomb-metre (C·m).",
    markingScheme: [
      { step: "Definition and formula (p = q · 2a, from -q to +q)", marks: 1 },
      { step: "Vector quantity statement & SI unit (C·m)", marks: 1 }
    ],
    explanation: "Electric dipole moment represents the strength and orientation of a dipole. Its magnitude equals the product of charge and separation vector.",
    ncertReference: "NCERT Class 12 Physics §1.10 (Page 27)"
  },
  {
    id: "phy_04",
    subject: "Physics",
    unit: "Unit 2: Electrodynamics & Magnetism",
    lesson: "Lesson 2.3: Faraday's & Lenz's Law of Induction",
    topic: "Lenz's Law",
    difficulty: "Medium",
    format: "3m",
    type: "short",
    marks: 3,
    question: "State Lenz's law in electromagnetic induction. Predict the direction of induced current in a metal ring when the north pole of a bar magnet approaches it from above. Explain how this obeys conservation of energy.",
    solutionSummary: "Lenz's law: Induced emf polarity opposes the flux change (ℰ = -dΦ/dt). Top face develops North polarity (anticlockwise current) to repel the incoming magnet. Mechanical work against repulsion converts directly to electrical energy.",
    markingScheme: [
      { step: "Statement of Lenz's law with formula (1 Mark)", marks: 1 },
      { step: "Ring polarity and anticlockwise current prediction (1 Mark)", marks: 1 },
      { step: "Conservation of energy mechanical work transformation (1 Mark)", marks: 1 }
    ],
    explanation: "Lenz's law ensures consistency with the Law of Conservation of Energy. If the induced current assisted the motion, free energy would be created.",
    ncertReference: "NCERT Class 12 Physics §6.4 (Page 210-212)"
  },
  {
    id: "phy_05",
    subject: "Physics",
    unit: "Unit 1: Electrostatics & Potential",
    lesson: "Lesson 1.2: Gauss's Law & Applications",
    topic: "Gauss's Law Derivation",
    difficulty: "Hard",
    format: "5m",
    type: "short",
    marks: 5,
    question: "(a) Using Gauss's law, deduce an expression for the electric field due to an infinitely long straight uniformly charged wire of linear charge density λ.\n(b) An infinite line charge produces a field of 9 × 10⁴ N/C at a distance of 2 cm. Calculate the linear charge density λ.",
    solutionSummary: "Part (a): Cylindrical Gaussian surface of radius r, length L. Flux through caps = 0. Curved flux E(2πrL) = λL / ε₀ ⟹ E = λ / (2πε₀r) [3.5 Marks].\nPart (b): λ = E · 2πε₀ · r = 9×10⁴ × [1 / (2 × 9×10⁹)] × 0.02 = 10⁻⁷ C/m (0.1 μC/m) [1.5 Marks].",
    markingScheme: [
      { step: "Cylindrical Gaussian surface setup and flux analysis through ends vs curved surface", marks: 1.5 },
      { step: "Gauss's law formulation yielding E = λ / (2πε₀r)", marks: 2 },
      { step: "Numerical substitution and correct value λ = 0.1 μC/m", marks: 1.5 }
    ],
    ncertReference: "NCERT Class 12 Physics §1.15.1 (Pages 35–37)"
  },
  {
    id: "phy_06",
    subject: "Physics",
    unit: "Unit 3: Optics & Modern Physics",
    lesson: "Lesson 3.1: Wave Optics & Interference",
    topic: "Wave Optics",
    difficulty: "Easy",
    format: "mcq",
    type: "single",
    marks: 1,
    question: "In Young's double slit experiment, if the distance between the two slits is halved and the distance between the slits and screen is doubled, the fringe width becomes:",
    options: [
      { label: "A", text: "Half" },
      { label: "B", text: "Double" },
      { label: "C", text: "Four times" },
      { label: "D", text: "Remains unchanged" }
    ],
    correct: "C",
    hint: "Fringe width β = λD / d. What happens when d' = d/2 and D' = 2D?",
    explanation: "Fringe width β = λD/d. With D' = 2D and d' = d/2: β' = λ(2D)/(d/2) = 4(λD/d) = 4β.",
    ncertReference: "NCERT Class 12 Physics §10.4 (Page 365)"
  },

  // ═════════════════════════════════════════════════════════════
  // CHEMISTRY
  // ═════════════════════════════════════════════════════════════
  {
    id: "chem_01",
    subject: "Chemistry",
    unit: "Unit 1: Physical Chemistry",
    lesson: "Lesson 1.3: Chemical Kinetics & Rate Laws",
    topic: "Order of Reaction",
    difficulty: "Easy",
    format: "mcq",
    type: "single",
    marks: 1,
    question: "The rate constant of a chemical reaction has units of mol⁻¹ · L · s⁻¹. What is the overall order of the reaction?",
    options: [
      { label: "A", text: "Zero order" },
      { label: "B", text: "First order" },
      { label: "C", text: "Second order" },
      { label: "D", text: "Third order" }
    ],
    correct: "C",
    hint: "Units of rate constant for order n are (mol/L)¹⁻ⁿ · s⁻¹. Set 1 - n = -1.",
    explanation: "General formula for rate constant units is (mol/L)¹⁻ⁿ · s⁻¹. For mol⁻¹ · L · s⁻¹, 1 - n = -1 ⟹ n = 2 (Second order).",
    ncertReference: "NCERT Class 12 Chemistry §3.2 (Page 98)"
  },
  {
    id: "chem_02",
    subject: "Chemistry",
    unit: "Unit 2: Organic Chemistry",
    lesson: "Lesson 2.3: Aldehydes, Ketones & Aldol Reactions",
    topic: "Aldol Condensation",
    difficulty: "Medium",
    format: "2m",
    type: "short",
    marks: 2,
    question: "What is the structural requirement for an aldehyde or ketone to undergo Aldol condensation? Give one example of an aldehyde that does NOT give this reaction.",
    acceptableAnswers: ["alpha hydrogen", "alpha-hydrogen", "methanal", "formaldehyde", "benzaldehyde"],
    solutionSummary: "Requirement: Presence of at least one α-hydrogen atom adjacent to the carbonyl group. Formaldehyde (HCHO) or Benzaldehyde (C₆H₅CHO) lack α-hydrogen and cannot undergo Aldol condensation.",
    markingScheme: [
      { step: "Identification of α-hydrogen requirement (1 Mark)", marks: 1 },
      { step: "Valid example without α-hydrogen e.g. HCHO or C₆H₅CHO (1 Mark)", marks: 1 }
    ],
    explanation: "Base-catalyzed abstraction of acidic α-hydrogen generates the nucleophilic enolate ion necessary for aldol attack.",
    ncertReference: "NCERT Class 12 Chemistry §12.4.2 (Page 365)"
  },
  {
    id: "chem_03",
    subject: "Chemistry",
    unit: "Unit 2: Organic Chemistry",
    lesson: "Lesson 2.3: Aldehydes, Ketones & Aldol Reactions",
    topic: "Aldol Mechanism",
    difficulty: "Medium",
    format: "3m",
    type: "short",
    marks: 3,
    question: "Explain the mechanism of Aldol condensation of Ethanal (acetaldehyde) in the presence of dilute NaOH. Write the IUPAC name and structure of the product obtained when the aldol is heated.",
    solutionSummary: "1. Enolate ion generation via OH⁻ abstraction of α-H from CH₃CHO.\n2. Nucleophilic addition to 2nd CH₃CHO yielding 3-hydroxybutanal (Aldol).\n3. Dehydration upon heating yields But-2-en-1-al (CH₃-CH=CH-CHO).",
    markingScheme: [
      { step: "Base abstraction forming enolate ion (1 Mark)", marks: 1 },
      { step: "Nucleophilic addition forming 3-hydroxybutanal (1 Mark)", marks: 1 },
      { step: "Elimination of H₂O yielding But-2-en-1-al (1 Mark)", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Chemistry §12.4.2 (Pages 365–367)"
  },
  {
    id: "chem_04",
    subject: "Chemistry",
    unit: "Unit 1: Physical Chemistry",
    lesson: "Lesson 1.2: Electrochemistry & Nernst Equation",
    topic: "Nernst Equation",
    difficulty: "Hard",
    format: "5m",
    type: "short",
    marks: 5,
    question: "Represent the electrochemical cell for the reaction:\nMg(s) + 2Ag⁺(0.0001 M) → Mg²⁺(0.130 M) + 2Ag(s)\nCalculate the emf of the cell at 298 K given that E°_cell = 3.17 V.",
    solutionSummary: "Cell: Mg(s) | Mg²⁺(0.130 M) || Ag⁺(0.0001 M) | Ag(s) [1 Mark].\nNernst equation: E_cell = E° - (0.0591/n) · log([Mg²⁺]/[Ag⁺]²) with n = 2.\nE_cell = 3.17 - (0.0591/2) · log(0.130 / 10⁻⁸) = 3.17 - 0.02955 · (7.114) = 2.96 V [4 Marks].",
    markingScheme: [
      { step: "Correct cell notation with phase boundaries and concentrations", marks: 1 },
      { step: "Nernst equation statement with n = 2", marks: 1.5 },
      { step: "Logarithmic quotient evaluation log(1.3 × 10⁷)", marks: 1.5 },
      { step: "Final cell potential calculation: 2.96 V", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Chemistry §2.2.1 (Pages 71–73)"
  },
  {
    id: "chem_05",
    subject: "Chemistry",
    unit: "Unit 3: Inorganic Chemistry",
    lesson: "Lesson 3.1: Coordination Compounds & Crystal Field Theory",
    topic: "Crystal Field Theory",
    difficulty: "Medium",
    format: "mcq",
    type: "single",
    marks: 1,
    question: "In an octahedral coordination complex with a strong field ligand (Δ₀ > P), what is the electronic configuration of a central metal ion with d⁶ configuration?",
    options: [
      { label: "A", text: "t₂g⁴ eg²" },
      { label: "B", text: "t₂g⁶ eg⁰" },
      { label: "C", text: "t₂g³ eg³" },
      { label: "D", text: "t₂g⁵ eg¹" }
    ],
    correct: "B",
    hint: "Strong field ligands cause high splitting (Δ₀ > P), forcing pairing in the lower t₂g orbitals first.",
    explanation: "Because Δ₀ > P, pairing energy is lower than the splitting energy. All 6 electrons pair completely in the lower energy t₂g orbitals, giving t₂g⁶ eg⁰ (low spin, diamagnetic).",
    ncertReference: "NCERT Class 12 Chemistry §9.5.3 (Page 253)"
  },

  // ═════════════════════════════════════════════════════════════
  // MATHEMATICS
  // ═════════════════════════════════════════════════════════════
  {
    id: "math_01",
    subject: "Mathematics",
    unit: "Unit 2: Algebra & Vectors",
    lesson: "Lesson 2.1: Matrices & Determinants",
    topic: "Matrices & Determinants",
    difficulty: "Easy",
    format: "mcq",
    type: "single",
    marks: 1,
    question: "If A is a square matrix of order 3 and |A| = 5, what is the value of |adj(A)|?",
    options: [
      { label: "A", text: "5" },
      { label: "B", text: "15" },
      { label: "C", text: "25" },
      { label: "D", text: "125" }
    ],
    correct: "C",
    hint: "Use the standard theorem for determinant of adjoint: |adj(A)| = |A|ⁿ⁻¹.",
    explanation: "For an n × n matrix, |adj(A)| = |A|ⁿ⁻¹. Here n = 3, so |adj(A)| = |A|³⁻¹ = 5² = 25.",
    ncertReference: "NCERT Class 12 Maths §4.5 (Page 131)"
  },
  {
    id: "math_02",
    subject: "Mathematics",
    unit: "Unit 1: Calculus",
    lesson: "Lesson 1.3: Indefinite & Definite Integrals",
    topic: "Integration by Parts",
    difficulty: "Medium",
    format: "2m",
    type: "short",
    marks: 2,
    question: "Evaluate the indefinite integral: ∫ e^x (sin x + cos x) dx.",
    acceptableAnswers: ["e^x sin x + c", "e^x * sin(x) + c", "e^x sin(x)"],
    solutionSummary: "Using the standard form ∫ e^x [f(x) + f'(x)] dx = e^x f(x) + C. Here f(x) = sin x and f'(x) = cos x, so the answer is e^x · sin x + C.",
    markingScheme: [
      { step: "Identifying theorem ∫ e^x [f(x) + f'(x)] dx = e^x f(x) + C with f(x) = sin x", marks: 1 },
      { step: "Writing final solution e^x sin x + C", marks: 1 }
    ],
    explanation: "Differentiating e^x sin x by product rule confirms: e^x sin x + e^x cos x.",
    ncertReference: "NCERT Class 12 Maths §7.6 (Page 331)"
  },
  {
    id: "math_03",
    subject: "Mathematics",
    unit: "Unit 1: Calculus",
    lesson: "Lesson 1.3: Indefinite & Definite Integrals",
    topic: "Integration by Parts",
    difficulty: "Medium",
    format: "3m",
    type: "short",
    marks: 3,
    question: "Evaluate the integral: ∫ x · sec²(x) dx using integration by parts.",
    solutionSummary: "Let u = x (algebraic), dv = sec²(x) dx. Then du = dx, v = tan x.\n∫ x sec² x dx = x tan x - ∫ tan x dx = x tan x - ln|sec x| + C.",
    markingScheme: [
      { step: "Identification of u = x and dv = sec² x dx by ILATE (1 Mark)", marks: 1 },
      { step: "Applying by-parts formula: x tan x - ∫ tan x dx (1 Mark)", marks: 1 },
      { step: "Integrating tan x to obtain x tan x - ln|sec x| + C (1 Mark)", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Maths §7.6 (Page 330)"
  },
  {
    id: "math_04",
    subject: "Mathematics",
    unit: "Unit 2: Algebra & Vectors",
    lesson: "Lesson 2.3: Three-Dimensional Geometry",
    topic: "Shortest Distance between Skew Lines",
    difficulty: "Hard",
    format: "5m",
    type: "short",
    marks: 5,
    question: "Find the shortest distance between the lines whose vector equations are:\n$\vec{r} = (\hat{i} + 2\hat{j} + 3\hat{k}) + λ(\hat{i} - 3\hat{j} + 2\hat{k})$\n$\vec{r} = (4\hat{i} + 5\hat{j} + 6\hat{k}) + μ(2\hat{i} + 3\hat{j} + \hat{k})$",
    solutionSummary: "1. a₂ - a₁ = 3i + 3j + 3k [1 Mark].\n2. b₁ × b₂ = |i j k; 1 -3 2; 2 3 1| = -9i + 3j + 9k. |b₁ × b₂| = 3√19 [2 Marks].\n3. (a₂ - a₁) · (b₁ × b₂) = 3(-9) + 3(3) + 3(9) = 9 [1 Mark].\n4. Shortest distance d = |9 / (3√19)| = 3 / √19 units [1 Mark].",
    markingScheme: [
      { step: "Position vectors difference (a₂ - a₁)", marks: 1 },
      { step: "Cross product b₁ × b₂ and magnitude evaluation", marks: 2 },
      { step: "Scalar triple product evaluation", marks: 1 },
      { step: "Final shortest distance result 3 / √19 units", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Maths §11.5 (Pages 475–477)"
  },

  // ═════════════════════════════════════════════════════════════
  // COMPUTER SCIENCE
  // ═════════════════════════════════════════════════════════════
  {
    id: "cs_01",
    subject: "Computer Science",
    unit: "Unit 1: Computational Thinking & Programming",
    lesson: "Lesson 1.3: Data Structures (Stacks & Queues)",
    topic: "Stack Data Structure",
    difficulty: "Easy",
    format: "mcq",
    type: "single",
    marks: 1,
    question: "Which of the following operations is used to insert an element onto the top of a stack implemented via a Python list?",
    options: [
      { label: "A", text: "push()" },
      { label: "B", text: "insert(0, item)" },
      { label: "C", text: "append(item)" },
      { label: "D", text: "extend(item)" }
    ],
    correct: "C",
    hint: "Python lists don't have a native push() method; appending to the end operates in O(1) time matching LIFO behavior.",
    explanation: "In Python, a stack is traditionally implemented using a standard list. `append(item)` adds to the top in O(1) time, and `pop()` removes from the top in O(1) time.",
    ncertReference: "NCERT Class 12 Computer Science §4.3 (Page 92)"
  },
  {
    id: "cs_02",
    subject: "Computer Science",
    unit: "Unit 2: Computer Networks",
    lesson: "Lesson 2.1: Network Devices & Topologies",
    topic: "Network Hardware",
    difficulty: "Medium",
    format: "2m",
    type: "short",
    marks: 2,
    question: "Differentiate between a Hub and a Switch in computer networks with respect to traffic transmission.",
    acceptableAnswers: ["broadcast vs unicast", "hub broadcasts", "switch is intelligent", "mac address"],
    solutionSummary: "A Hub is a broadcast device that transmits incoming data packets to all connected ports indiscriminately. A Switch is an intelligent device that maintains a MAC address table and forwards packets specifically to the destination port (unicast).",
    markingScheme: [
      { step: "Hub: Layer 1 broadcast device sending data to all ports (1 Mark)", marks: 1 },
      { step: "Switch: Layer 2 device forwarding based on MAC address table (1 Mark)", marks: 1 }
    ],
    explanation: "Switches significantly reduce network collision domains compared to passive hubs.",
    ncertReference: "NCERT Class 12 Computer Science §11.2 (Page 280)"
  },
  {
    id: "cs_03",
    subject: "Computer Science",
    unit: "Unit 1: Computational Thinking & Programming",
    lesson: "Lesson 1.2: File Handling (Text, Binary & CSV)",
    topic: "Python File Handling",
    difficulty: "Medium",
    format: "3m",
    type: "short",
    marks: 3,
    question: "Write a Python function `count_words()` that reads a text file 'STORY.TXT' and displays the total count of words starting with vowels (A, E, I, O, U, case-insensitive).",
    solutionSummary: "def count_words():\n    with open('STORY.TXT', 'r') as f:\n        words = f.read().split()\n        count = sum(1 for w in words if w[0].lower() in 'aeiou')\n    print('Total vowel words:', count)",
    markingScheme: [
      { step: "Correct file open syntax using with/open in read mode (1 Mark)", marks: 1 },
      { step: "Tokenizing into words and looping through collection (1 Mark)", marks: 1 },
      { step: "Case-insensitive first character check and counter output (1 Mark)", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Computer Science §3.2 (Pages 60–65)"
  },
  {
    id: "cs_04",
    subject: "Computer Science",
    unit: "Unit 3: Database Management",
    lesson: "Lesson 3.2: SQL Queries, Joins & Grouping",
    topic: "SQL Joins & Aggregations",
    difficulty: "Hard",
    format: "5m",
    type: "short",
    marks: 5,
    question: "Given tables STUDENT (AdmNo, SName, Stream, Marks) and ACTIVITY (AdmNo, ActName, Grade). Write SQL commands for:\n(a) Display Stream and average marks for streams having more than 5 students.\n(b) Display student names participating in 'Debate' along with marks.\n(c) Increase marks by 5% for all students with grade 'A' in any activity.\n(d) List distinct streams available.",
    solutionSummary: "(a) SELECT Stream, AVG(Marks) FROM STUDENT GROUP BY Stream HAVING COUNT(*) > 5;\n(b) SELECT S.SName, S.Marks FROM STUDENT S JOIN ACTIVITY A ON S.AdmNo = A.AdmNo WHERE A.ActName = 'Debate';\n(c) UPDATE STUDENT SET Marks = Marks * 1.05 WHERE AdmNo IN (SELECT AdmNo FROM ACTIVITY WHERE Grade = 'A');\n(d) SELECT DISTINCT Stream FROM STUDENT;",
    markingScheme: [
      { step: "GROUP BY with HAVING clause for stream average", marks: 1.5 },
      { step: "INNER JOIN syntax connecting STUDENT and ACTIVITY", marks: 1.5 },
      { step: "UPDATE statement with subquery filter", marks: 1 },
      { step: "SELECT DISTINCT Stream query", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Computer Science §8.4 (Pages 210–225)"
  },
  // Additional cross-subject questions for rich mock quizzes
  {
    id: "phy_07",
    subject: "Physics",
    unit: "Unit 2: Electrodynamics & Magnetism",
    lesson: "Lesson 2.4: Alternating Currents & Resonance",
    topic: "LCR Series Resonance",
    difficulty: "Medium",
    format: "mcq",
    type: "single",
    marks: 1,
    question: "At resonance in a series LCR circuit, the phase difference between applied voltage and circuit current is:",
    options: [
      { label: "A", text: "π / 2 rad" },
      { label: "B", text: "π rad" },
      { label: "C", text: "Zero" },
      { label: "D", text: "π / 4 rad" }
    ],
    correct: "C",
    hint: "At resonance X_L = X_C, so the circuit behaves purely resistively.",
    explanation: "At resonance X_L = X_C, making impedance Z = R and tan φ = (X_L - X_C)/R = 0, so voltage and current are in phase (φ = 0).",
    ncertReference: "NCERT Class 12 Physics §7.6 (Page 247)"
  },
  {
    id: "chem_06",
    subject: "Chemistry",
    unit: "Unit 1: Physical Chemistry",
    lesson: "Lesson 1.1: Solutions & Colligative Properties",
    topic: "Raoult's Law & Azeotropes",
    difficulty: "Easy",
    format: "mcq",
    type: "single",
    marks: 1,
    question: "Which of the following mixtures forms a minimum-boiling azeotrope showing positive deviation from Raoult's law?",
    options: [
      { label: "A", text: "Nitric acid + Water" },
      { label: "B", text: "Ethanol + Water" },
      { label: "C", text: "Chloroform + Acetone" },
      { label: "D", text: "Hydrochloric acid + Water" }
    ],
    correct: "B",
    hint: "Positive deviation breaks hydrogen bonds between ethanol molecules when mixed with water.",
    explanation: "Ethanol (95%) + Water (5%) shows positive deviation from Raoult's law and forms a minimum-boiling azeotrope.",
    ncertReference: "NCERT Class 12 Chemistry §1.5 (Page 46)"
  },
  {
    id: "math_05",
    subject: "Mathematics",
    unit: "Unit 3: Probability",
    lesson: "Lesson 3.1: Conditional Probability & Bayes' Theorem",
    topic: "Independent Events",
    difficulty: "Easy",
    format: "mcq",
    type: "single",
    marks: 1,
    question: "If A and B are two independent events with P(A) = 0.3 and P(B) = 0.4, what is P(A ∩ B)?",
    options: [
      { label: "A", text: "0.70" },
      { label: "B", text: "0.12" },
      { label: "C", text: "0.10" },
      { label: "D", text: "0.58" }
    ],
    correct: "B",
    hint: "For independent events, P(A ∩ B) = P(A) · P(B).",
    explanation: "Since A and B are independent, P(A ∩ B) = 0.3 × 0.4 = 0.12.",
    ncertReference: "NCERT Class 12 Maths §13.4 (Page 548)"
  },
  {
    id: "cs_05",
    subject: "Computer Science",
    unit: "Unit 2: Computer Networks",
    lesson: "Lesson 2.2: Transmission Media & Protocols",
    topic: "Web Protocols",
    difficulty: "Easy",
    format: "mcq",
    type: "single",
    marks: 1,
    question: "Which protocol provides encrypted, secure communication over the World Wide Web using TLS/SSL?",
    options: [
      { label: "A", text: "HTTP" },
      { label: "B", text: "FTP" },
      { label: "C", text: "HTTPS" },
      { label: "D", text: "Telnet" }
    ],
    correct: "C",
    hint: "It adds an 'S' for Secure over HyperText Transfer Protocol.",
    explanation: "HTTPS uses TLS/SSL encryption to protect web traffic confidentiality and integrity.",
    ncertReference: "NCERT Class 12 Computer Science §11.5 (Page 294)"
  },
  // ═════════════════════════════════════════════════════════════
  // BIOLOGY
  // ═════════════════════════════════════════════════════════════
  {
    id: "bio_01",
    subject: "Biology",
    unit: "Unit 1: Genetics & Molecular Inheritance",
    lesson: "Lesson 1.2: DNA Replication & Lac Operon",
    topic: "Lac Operon",
    difficulty: "Easy",
    format: "mcq",
    type: "single",
    marks: 1,
    question: "In the lac operon of E. coli, which molecule acts as the inducer to switch ON transcription of structural genes?",
    options: [
      { label: "A", text: "Glucose" },
      { label: "B", text: "Lactose (Allolactose)" },
      { label: "C", text: "Galactose" },
      { label: "D", text: "RNA Polymerase" }
    ],
    correct: "B",
    hint: "The operon is named after the disaccharide substrate that inactivates the repressor.",
    explanation: "Lactose (converted to allolactose) binds the lac repressor, causing a conformational change that frees the operator so RNA polymerase can transcribe lacZ, lacY, and lacA.",
    ncertReference: "NCERT Class 12 Biology §6.8.1 (Page 117)"
  },
  {
    id: "bio_02",
    subject: "Biology",
    unit: "Unit 2: Evolution & Biotechnology",
    lesson: "Lesson 2.1: Hardy-Weinberg Principle & Natural Selection",
    topic: "Hardy-Weinberg Equilibrium",
    difficulty: "Medium",
    format: "2m",
    type: "short",
    marks: 2,
    question: "Write the Hardy-Weinberg algebraic equation for genotype frequencies and name any two factors that disturb this equilibrium.",
    acceptableAnswers: ["p^2 + 2pq + q^2 = 1", "mutation and genetic drift", "natural selection and gene flow"],
    solutionSummary: "Equation: p² + 2pq + q² = 1 (where p + q = 1). Factors disturbing equilibrium: Gene flow (migration), Genetic drift, Mutation, Genetic recombination, Natural selection.",
    markingScheme: [
      { step: "Correct equation p² + 2pq + q² = 1 with meaning of p, q (1 Mark)", marks: 1 },
      { step: "Any two evolutionary disturbing factors (1 Mark)", marks: 1 }
    ],
    explanation: "Hardy-Weinberg equilibrium serves as a null model showing when a population is evolving.",
    ncertReference: "NCERT Class 12 Biology §7.6 (Pages 136–137)"
  },
  {
    id: "bio_03",
    subject: "Biology",
    unit: "Unit 2: Evolution & Biotechnology",
    lesson: "Lesson 2.2: Recombinant DNA, PCR & Cloning Vectors",
    topic: "Polymerase Chain Reaction (PCR)",
    difficulty: "Medium",
    format: "3m",
    type: "short",
    marks: 3,
    question: "Name the three sequential steps of Polymerase Chain Reaction (PCR) and state the role of Taq polymerase.",
    solutionSummary: "1. Denaturation (~94°C): Separates dsDNA strands.\n2. Annealing (~55°C): Primers bind complementary target sequences.\n3. Extension (~72°C): Thermostable Taq polymerase (from Thermus aquaticus) synthesizes new DNA strands.",
    markingScheme: [
      { step: "Denaturation, Annealing, and Extension in sequence (1.5 Marks)", marks: 1.5 },
      { step: "Role and thermostable origin of Taq polymerase (1.5 Marks)", marks: 1.5 }
    ],
    ncertReference: "NCERT Class 12 Biology §11.3.3 (Page 202)"
  },
  {
    id: "bio_04",
    subject: "Biology",
    unit: "Unit 1: Genetics & Molecular Inheritance",
    lesson: "Lesson 1.1: Mendelian Inheritance & Variations",
    topic: "Incomplete Dominance",
    difficulty: "Hard",
    format: "5m",
    type: "short",
    marks: 5,
    question: "Explain incomplete dominance with a cross in Antirrhinum majus (snapdragon). Show the F₁ and F₂ phenotypic and genotypic ratios.",
    solutionSummary: "Crossing true-breeding red (RR) and white (rr) snapdragons produces all pink (Rr) F₁ plants. Selfing F₁ yields F₂ ratio 1 Red (RR) : 2 Pink (Rr) : 1 White (rr), so both phenotypic and genotypic ratios are 1:2:1.",
    markingScheme: [
      { step: "Definition of incomplete dominance where F₁ phenotype is intermediate (1 Mark)", marks: 1 },
      { step: "Parental cross RR × rr giving F₁ Rr (Pink) (1.5 Marks)", marks: 1.5 },
      { step: "Punnett square for F₂ generation (1.5 Marks)", marks: 1.5 },
      { step: "Phenotypic and genotypic ratio 1:2:1 (1 Mark)", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Biology §5.2.2 (Page 76)"
  }
];

export const INITIAL_QUIZ_HISTORY = [
  {
    id: "attempt_seed_phy_1",
    timestamp: "2026-12-01T16:40:00.000Z",
    config: {
      subject: "Physics",
      lessons: [
        "Lesson 1.2: Gauss's Law & Applications",
        "Lesson 2.3: Faraday's & Lenz's Law of Induction",
        "Lesson 3.1: Wave Optics & Interference"
      ],
      difficulty: "Mixed",
      targetMarks: 10,
      calculatedTotalMarks: 10
    },
    questions: [
      QUIZ_DATASET[0], // phy_01 (1M)
      QUIZ_DATASET[5], // phy_06 (1M)
      QUIZ_DATASET[2], // phy_03 (2M)
      QUIZ_DATASET[3], // phy_04 (3M)
    ],
    answers: {
      0: "C",
      1: "C",
      2: "coulomb metre",
      3: "Induced emf opposes the change in magnetic flux producing it, converting mechanical work into electrical energy."
    },
    flagged: { 3: true },
    selfScores: { 2: 2, 3: 3 },
    timeSpentSeconds: 342,
    total: 4,
    totalMarksScored: 7,
    totalMarksPossible: 7,
    percentage: 100
  },
  {
    id: "attempt_seed_chem_1",
    timestamp: "2026-11-29T18:15:00.000Z",
    config: {
      subject: "Chemistry",
      lessons: [
        "Lesson 1.3: Chemical Kinetics & Rate Laws",
        "Lesson 2.3: Aldehydes, Ketones & Aldol Reactions",
        "Lesson 3.1: Coordination Compounds & Crystal Field Theory"
      ],
      difficulty: "Medium",
      targetMarks: 7,
      calculatedTotalMarks: 7
    },
    questions: [
      QUIZ_DATASET[6], // chem_01 (1M)
      QUIZ_DATASET[10], // chem_05 (1M)
      QUIZ_DATASET[7], // chem_02 (2M)
      QUIZ_DATASET[8], // chem_03 (3M)
    ],
    answers: {
      0: "C",
      1: "A",
      2: "alpha hydrogen",
      3: "Dilute NaOH generates enolate carbanion, yielding 3-hydroxybutanal which dehydrates on heating to But-2-en-1-al."
    },
    flagged: { 1: true },
    selfScores: { 2: 2, 3: 2.5 },
    timeSpentSeconds: 418,
    total: 4,
    totalMarksScored: 5.5,
    totalMarksPossible: 7,
    percentage: 79
  },
  {
    id: "attempt_seed_cs_1",
    timestamp: "2026-11-26T11:05:00.000Z",
    config: {
      subject: "Computer Science",
      lessons: [
        "Lesson 1.2: File Handling (Text, Binary & CSV)",
        "Lesson 1.3: Data Structures (Stacks & Queues)",
        "Lesson 2.1: Network Devices & Topologies"
      ],
      difficulty: "Mixed",
      targetMarks: 6,
      calculatedTotalMarks: 6
    },
    questions: [
      QUIZ_DATASET[15], // cs_01 (1M)
      QUIZ_DATASET[16], // cs_02 (2M)
      QUIZ_DATASET[17], // cs_03 (3M)
    ],
    answers: {
      0: "C",
      1: "broadcast vs unicast",
      2: "with open('STORY.TXT','r') as f: count = sum(1 for w in f.read().split() if w[0].lower() in 'aeiou')"
    },
    flagged: {},
    selfScores: { 1: 2, 2: 3 },
    timeSpentSeconds: 265,
    total: 3,
    totalMarksScored: 6,
    totalMarksPossible: 6,
    percentage: 100
  },
  {
    id: "attempt_seed_math_1",
    timestamp: "2026-11-22T20:10:00.000Z",
    config: {
      subject: "Mathematics",
      lessons: [
        "Lesson 1.3: Indefinite & Definite Integrals",
        "Lesson 2.1: Matrices & Determinants"
      ],
      difficulty: "Medium",
      targetMarks: 6,
      calculatedTotalMarks: 6
    },
    questions: [
      QUIZ_DATASET[11], // math_01 (1M)
      QUIZ_DATASET[12], // math_02 (2M)
      QUIZ_DATASET[13], // math_03 (3M)
    ],
    answers: {
      0: "C",
      1: "e^x sin x + c",
      2: "x tan x - ln|sec x| + C using u = x and dv = sec²(x) dx."
    },
    flagged: {},
    selfScores: { 1: 2, 2: 2.5 },
    timeSpentSeconds: 310,
    total: 3,
    totalMarksScored: 5.5,
    totalMarksPossible: 6,
    percentage: 92
  }
];

const QUIZ_HISTORY_KEY = "edurag_quiz_history";

export function loadQuizHistory() {
  try {
    const stored = localStorage.getItem(QUIZ_HISTORY_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn("Failed to read quiz history from localStorage:", e);
  }
  return INITIAL_QUIZ_HISTORY;
}

export function saveQuizHistory(attempts) {
  try {
    localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(attempts));
  } catch (e) {
    console.warn("Failed to save quiz history to localStorage:", e);
  }
}
