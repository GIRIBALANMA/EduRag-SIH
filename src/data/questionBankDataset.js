// src/data/questionBankDataset.js
// Comprehensive Question Bank & Paper Dataset for EduRAG

export const SUBJECT_CHAPTER_MAP = {
  Physics: [
    "Chapter 1: Electric Charges & Fields",
    "Chapter 2: Electrostatic Potential & Capacitance",
    "Chapter 6: Electromagnetic Induction",
    "Chapter 7: Alternating Current",
    "Chapter 10: Wave Optics",
    "Chapter 11: Dual Nature of Radiation & Matter"
  ],
  Chemistry: [
    "Chapter 2: Electrochemistry",
    "Chapter 3: Chemical Kinetics",
    "Chapter 6: Haloalkanes & Haloarenes",
    "Chapter 8: Aldehydes, Ketones & Carboxylic Acids",
    "Chapter 9: Coordination Compounds"
  ],
  Mathematics: [
    "Chapter 4: Determinants",
    "Chapter 6: Applications of Derivatives",
    "Chapter 7: Integrals",
    "Chapter 11: 3D Geometry",
    "Chapter 13: Probability"
  ],
  "Computer Science": [
    "Chapter 3: File Handling in Python",
    "Chapter 4: Data Structures: Stacks",
    "Chapter 8: Structured Query Language (SQL)",
    "Chapter 11: Computer Networks",
    "Chapter 12: Network Security"
  ],
  Biology: [
    "Chapter 5: Principles of Inheritance & Variation",
    "Chapter 6: Molecular Basis of Inheritance",
    "Chapter 7: Evolution",
    "Chapter 11: Biotechnology Principles and Processes"
  ]
};

// Aliased for backwards compatibility
export const SUBJECT_UNIT_MAP = SUBJECT_CHAPTER_MAP;

export const QUESTION_BANK_DATA = [
  // ─── PHYSICS ──────────────────────────────────────────────
  {
    id: "qb-p-01",
    subject: "Physics",
    unit: "Unit 2: Electrodynamics & Magnetism",
    chapter: "Chapter 6: Electromagnetic Induction",
    year: "2024",
    examType: "Board Exam",
    difficulty: "Medium",
    questionType: "Short Answer",
    marksNumber: 3,
    marksType: "3 Marks",
    attemptsCount: 3840,
    isTrending: true,
    question: "State Lenz's law in electromagnetic induction. Predict the direction of induced current in a metal ring when the north pole of a bar magnet approaches it from above. Explain how this obeys conservation of energy.",
    solutionSummary: "Lenz's law specifies the direction of induced emf. An approaching North pole creates a North polarity on the upper face of the ring (anticlockwise current) to oppose the approach, validating energy conservation.",
    markingScheme: [
      { step: "Statement of Lenz's Law: Induced emf opposes flux change (ℰ = -dΦ/dt)", marks: 1 },
      { step: "Predicting anticlockwise induced current viewed from above (North pole repulsion)", marks: 1 },
      { step: "Energy conservation justification: Mechanical work done against magnetic repulsion is transformed into electrical energy", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Physics §6.4 (Pages 210–212)"
  },
  {
    id: "qb-p-02",
    subject: "Physics",
    unit: "Unit 1: Electrostatics & Potential",
    chapter: "Chapter 1: Electric Charges & Fields",
    year: "2023",
    examType: "Board Exam",
    difficulty: "Hard",
    questionType: "Long Answer",
    marksNumber: 5,
    marksType: "5 Marks",
    attemptsCount: 2950,
    isTrending: true,
    question: "(a) Using Gauss's law, obtain an expression for electric field due to an infinitely long straight uniformly charged wire of linear charge density λ.\n(b) An infinite line charge produces a field of 9 × 10⁴ N/C at a distance of 2 cm. Calculate the linear charge density.",
    solutionSummary: "Cylindrical Gaussian surface yields E = λ / (2πε₀r). Substituting values yields λ = 0.1 μC/m.",
    markingScheme: [
      { step: "Setup of coaxial cylindrical Gaussian surface with flux through end caps = 0", marks: 1.5 },
      { step: "Gauss's theorem formulation: E(2πrL) = λL / ε₀ ⟹ E = λ / (2πε₀r)", marks: 2 },
      { step: "Numerical calculation: λ = (9 × 10⁴) × 2π × (8.854 × 10⁻¹²) × 0.02 = 10⁻⁷ C/m (0.1 μC/m)", marks: 1.5 }
    ],
    ncertReference: "NCERT Class 12 Physics §1.15.1 (Pages 35–37)"
  },
  {
    id: "qb-p-03",
    subject: "Physics",
    unit: "Unit 1: Electrostatics & Potential",
    chapter: "Chapter 2: Electrostatic Potential & Capacitance",
    year: "2024",
    examType: "Sample Paper",
    difficulty: "Easy",
    questionType: "MCQ",
    marksNumber: 1,
    marksType: "1 Mark",
    attemptsCount: 5210,
    isTrending: false,
    question: "A parallel plate capacitor is charged and then disconnected from the battery. If the plate separation is doubled, what happens to its stored energy?",
    solutionSummary: "Since charge Q remains constant after disconnecting, U = Q² / (2C). Doubling separation halves capacitance (C ∝ 1/d), so energy doubles.",
    markingScheme: [
      { step: "Correct option selection: Stored electrostatic energy is doubled (U' = 2U)", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Physics §2.15 (Page 82)"
  },
  {
    id: "qb-p-04",
    subject: "Physics",
    unit: "Unit 3: Optics & Modern Physics",
    chapter: "Chapter 10: Wave Optics",
    year: "2022",
    examType: "Board Exam",
    difficulty: "Medium",
    questionType: "Short Answer",
    marksNumber: 3,
    marksType: "3 Marks",
    attemptsCount: 2120,
    isTrending: false,
    question: "In Young's double slit experiment, deduce the condition for constructive and destructive interference at a point on the screen. Write the expression for fringe width.",
    solutionSummary: "Path difference Δx = nλ for maxima and Δx = (2n-1)λ/2 for minima. Fringe width β = λD/d.",
    markingScheme: [
      { step: "Path difference expression derivation Δx = yd/D", marks: 1 },
      { step: "Conditions for constructive (yd/D = nλ) and destructive interference", marks: 1 },
      { step: "Fringe width formula β = λD/d with statement of independence from order", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Physics §10.4 (Pages 363–367)"
  },
  {
    id: "qb-p-05",
    subject: "Physics",
    unit: "Unit 2: Electrodynamics & Magnetism",
    chapter: "Chapter 7: Alternating Current",
    year: "2023",
    examType: "Unit Test",
    difficulty: "Hard",
    questionType: "Numerical",
    marksNumber: 3,
    marksType: "3 Marks",
    attemptsCount: 1840,
    isTrending: false,
    question: "A series LCR circuit with R = 20 Ω, L = 1.5 H, and C = 35 μF is connected to a variable-frequency 220 V AC supply. (a) Determine the resonant frequency. (b) Calculate the impedance and current amplitude at resonance.",
    solutionSummary: "Resonant frequency ω₀ = 1/√(LC) ≈ 137.9 rad/s. At resonance Z = R = 20 Ω, I_rms = 11 A, I_peak = 15.56 A.",
    markingScheme: [
      { step: "Resonant angular frequency calculation: ω₀ = 1/√(1.5 × 35 × 10⁻⁶) = 138 rad/s (f₀ ≈ 22 Hz)", marks: 1 },
      { step: "At resonance XL = XC, so impedance Z = R = 20 Ω", marks: 1 },
      { step: "Current calculation: I_rms = 220 / 20 = 11 A, peak current I₀ = 11√2 = 15.56 A", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Physics §7.6 (Pages 246–249)"
  },
  {
    id: "qb-p-06",
    subject: "Physics",
    unit: "Unit 3: Optics & Modern Physics",
    chapter: "Chapter 11: Dual Nature of Radiation & Matter",
    year: "2021",
    examType: "Competitive Prep",
    difficulty: "Medium",
    questionType: "MCQ",
    marksNumber: 1,
    marksType: "1 Mark",
    attemptsCount: 4620,
    isTrending: true,
    question: "The de Broglie wavelength of an electron accelerated through a potential difference of V volts is given by approximately:",
    solutionSummary: "λ = h / p = 1.227 / √V nm.",
    markingScheme: [
      { step: "Correct option: λ = 1.227 / √V nm (or 12.27 / √V Å)", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Physics §11.8 (Page 400)"
  },

  // ─── CHEMISTRY ─────────────────────────────────────────────
  {
    id: "qb-c-01",
    subject: "Chemistry",
    unit: "Unit 2: Organic Chemistry",
    chapter: "Chapter 8: Aldehydes, Ketones & Carboxylic Acids",
    year: "2024",
    examType: "Board Exam",
    difficulty: "Medium",
    questionType: "Short Answer",
    marksNumber: 3,
    marksType: "3 Marks",
    attemptsCount: 4120,
    isTrending: true,
    question: "Explain the mechanism of Aldol condensation of Ethanal (acetaldehyde) in the presence of dilute NaOH. Write the IUPAC name and structure of the product obtained when the aldol is heated.",
    solutionSummary: "Dilute NaOH abstracts α-H forming enolate ion. Nucleophilic addition gives 3-hydroxybutanal. Heating eliminates water yielding But-2-en-1-al (Crotonaldehyde).",
    markingScheme: [
      { step: "Generation of enolate nucleophile by base abstraction of α-hydrogen", marks: 1 },
      { step: "Nucleophilic addition to second aldehyde molecule to yield 3-hydroxybutanal", marks: 1 },
      { step: "Dehydration step on heating yielding But-2-en-1-al (CH₃-CH=CH-CHO)", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Chemistry §12.4.2 (Pages 365–367)"
  },
  {
    id: "qb-c-02",
    subject: "Chemistry",
    unit: "Unit 1: Physical Chemistry",
    chapter: "Chapter 2: Electrochemistry",
    year: "2023",
    examType: "Board Exam",
    difficulty: "Hard",
    questionType: "Numerical",
    marksNumber: 5,
    marksType: "5 Marks",
    attemptsCount: 3100,
    isTrending: false,
    question: "Represent the cell in which the following reaction takes place:\nMg(s) + 2Ag⁺(0.0001 M) → Mg²⁺(0.130 M) + 2Ag(s)\nCalculate its E_cell at 298 K if E°_cell = 3.17 V.",
    solutionSummary: "Mg(s) | Mg²⁺(0.130 M) || Ag⁺(0.0001 M) | Ag(s). Using Nernst equation with n = 2 gives E_cell = 2.96 V.",
    markingScheme: [
      { step: "Correct cell notation: Mg(s) | Mg²⁺(0.130 M) || Ag⁺(0.0001 M) | Ag(s)", marks: 1 },
      { step: "Nernst equation formula: E_cell = E°_cell - (0.0591/n) log([Mg²⁺]/[Ag⁺]²)", marks: 1.5 },
      { step: "Substitution (n = 2, Q = 0.130 / 10⁻⁸) and logarithmic evaluation", marks: 1.5 },
      { step: "Final answer with unit: E_cell = 3.17 - 0.21 = 2.96 V", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Chemistry §2.2.1 (Pages 71–73)"
  },
  {
    id: "qb-c-03",
    subject: "Chemistry",
    unit: "Unit 3: Inorganic Chemistry",
    chapter: "Chapter 9: Coordination Compounds",
    year: "2024",
    examType: "Sample Paper",
    difficulty: "Medium",
    questionType: "Short Answer",
    marksNumber: 3,
    marksType: "3 Marks",
    attemptsCount: 2650,
    isTrending: false,
    question: "Using Crystal Field Theory, write the electronic configuration of d⁴ ion in (a) strong field ligand (Δ₀ > P) and (b) weak field ligand (Δ₀ < P) in an octahedral complex. State magnetic nature for each.",
    solutionSummary: "Strong field gives t₂g⁴ eg⁰ (diamagnetic/low spin, 2 unpaired electrons). Weak field gives t₂g³ eg¹ (paramagnetic/high spin, 4 unpaired electrons).",
    markingScheme: [
      { step: "Strong field: t₂g⁴ eg⁰ with pairing; 2 unpaired electrons (low spin paramagnetic)", marks: 1.5 },
      { step: "Weak field: t₂g³ eg¹ without pairing; 4 unpaired electrons (high spin paramagnetic)", marks: 1.5 }
    ],
    ncertReference: "NCERT Class 12 Chemistry §9.5.3 (Pages 252–255)"
  },
  {
    id: "qb-c-04",
    subject: "Chemistry",
    unit: "Unit 1: Physical Chemistry",
    chapter: "Chapter 3: Chemical Kinetics",
    year: "2022",
    examType: "Unit Test",
    difficulty: "Easy",
    questionType: "MCQ",
    marksNumber: 1,
    marksType: "1 Mark",
    attemptsCount: 4890,
    isTrending: false,
    question: "The rate constant of a first-order reaction has the dimension:",
    solutionSummary: "Unit of rate constant for an n-th order reaction is (mol/L)¹⁻ⁿ · s⁻¹. For n=1, unit is s⁻¹ (time⁻¹).",
    markingScheme: [
      { step: "Correct option: s⁻¹ (or time⁻¹)", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Chemistry §3.2 (Page 98)"
  },
  {
    id: "qb-c-05",
    subject: "Chemistry",
    unit: "Unit 2: Organic Chemistry",
    chapter: "Chapter 6: Haloalkanes & Haloarenes",
    year: "2021",
    examType: "Competitive Prep",
    difficulty: "Hard",
    questionType: "Long Answer",
    marksNumber: 5,
    marksType: "5 Marks",
    attemptsCount: 1980,
    isTrending: true,
    question: "Compare the SN1 and SN2 reaction mechanisms for alkyl halides with respect to: (a) Kinetics & order, (b) Stereochemistry of product, (c) Solvent polarity effect, (d) Carbocation rearrangement possibility, (e) Relative reactivity order of 1°, 2°, 3° alkyl halides.",
    solutionSummary: "SN1 is unimolecular, two-step, racemization, favored by polar protic solvents, 3° > 2° > 1°. SN2 is bimolecular, single-step, inversion (Walden), favored by polar aprotic solvents, 1° > 2° > 3°.",
    markingScheme: [
      { step: "Kinetics: SN1 first order vs SN2 second order", marks: 1 },
      { step: "Stereochemistry: SN1 racemization vs SN2 complete Walden inversion", marks: 1 },
      { step: "Solvents: SN1 polar protic (stabilizes carbocation) vs SN2 polar aprotic", marks: 1 },
      { step: "Rearrangements: Possible in SN1 via carbocation, absent in SN2", marks: 1 },
      { step: "Reactivity trend comparison: SN1 (3°>2°>1°) vs SN2 (1°>2°>3° due to steric hindrance)", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Chemistry §10.4 (Pages 300–306)"
  },

  // ─── MATHEMATICS ───────────────────────────────────────────
  {
    id: "qb-m-01",
    subject: "Mathematics",
    unit: "Unit 2: Algebra & Vectors",
    chapter: "Chapter 11: 3D Geometry",
    year: "2024",
    examType: "Board Exam",
    difficulty: "Hard",
    questionType: "Numerical",
    marksNumber: 5,
    marksType: "5 Marks",
    attemptsCount: 3420,
    isTrending: true,
    question: "Find the shortest distance between the skew lines whose vector equations are:\n$\vec{r} = (\hat{i} + 2\hat{j} + 3\hat{k}) + λ(\hat{i} - 3\hat{j} + 2\hat{k})$\n$\vec{r} = (4\hat{i} + 5\hat{j} + 6\hat{k}) + μ(2\hat{i} + 3\hat{j} + \hat{k})$",
    solutionSummary: "Compute (a₂ - a₁) = 3i+3j+3k and (b₁ × b₂) = -9i+3j+9k. Shortest distance d = |(a₂ - a₁) · (b₁ × b₂)| / |b₁ × b₂| = 3 / √19 units.",
    markingScheme: [
      { step: "Identifying a₁, b₁, a₂, b₂ and evaluating vector difference (a₂ - a₁) = 3i + 3j + 3k", marks: 1 },
      { step: "Determining cross product b₁ × b₂ = -9i + 3j + 9k and magnitude |b₁ × b₂| = 3√19", marks: 2 },
      { step: "Evaluating scalar triple product (a₂ - a₁) · (b₁ × b₂) = 9", marks: 1 },
      { step: "Final shortest distance: d = 9 / (3√19) = 3 / √19 units", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Maths §11.5 (Pages 475–477)"
  },
  {
    id: "qb-m-02",
    subject: "Mathematics",
    unit: "Unit 1: Calculus",
    chapter: "Chapter 7: Integrals",
    year: "2023",
    examType: "Board Exam",
    difficulty: "Medium",
    questionType: "Short Answer",
    marksNumber: 3,
    marksType: "3 Marks",
    attemptsCount: 2890,
    isTrending: false,
    question: "Evaluate the integral: $∫ x · \sec²(x) \\, dx$ using Integration by Parts.",
    solutionSummary: "Using ILATE: u = x, dv = sec²(x) dx. ∫ x sec² x dx = x tan x - ln|sec x| + C.",
    markingScheme: [
      { step: "Choice of u = x (algebraic) and dv = sec² x dx (trigonometric) by ILATE", marks: 1 },
      { step: "Application of by-parts formula: u v - ∫ v du = x tan x - ∫ tan x dx", marks: 1 },
      { step: "Evaluating ∫ tan x dx = ln|sec x| to obtain final solution + C", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Maths §7.6 (Page 330)"
  },
  {
    id: "qb-m-03",
    subject: "Mathematics",
    unit: "Unit 1: Calculus",
    chapter: "Chapter 6: Applications of Derivatives",
    year: "2024",
    examType: "Sample Paper",
    difficulty: "Hard",
    questionType: "Long Answer",
    marksNumber: 5,
    marksType: "5 Marks",
    attemptsCount: 2710,
    isTrending: true,
    question: "Show that the semi-vertical angle of a right circular cone of given surface area and maximum volume is $\sin⁻¹(1/3)$.",
    solutionSummary: "Express volume V in terms of semi-vertical angle α and surface area S. Maximizing V² with respect to sin(α) yields sin(α) = 1/3.",
    markingScheme: [
      { step: "Relating surface area S = πr² + πrl and volume V = (1/3)πr²h in terms of semi-vertical angle α", marks: 1.5 },
      { step: "Expressing V as a function of one variable and finding first derivative dV/dα = 0", marks: 1.5 },
      { step: "Solving trigonometric equation to establish sin(α) = 1/3", marks: 1 },
      { step: "Second derivative test showing d²V/dα² < 0 confirming maximum volume", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Maths §6.5 (Pages 231–234)"
  },
  {
    id: "qb-m-04",
    subject: "Mathematics",
    unit: "Unit 3: Probability",
    chapter: "Chapter 13: Probability",
    year: "2022",
    examType: "Board Exam",
    difficulty: "Medium",
    questionType: "Short Answer",
    marksNumber: 3,
    marksType: "3 Marks",
    attemptsCount: 3050,
    isTrending: false,
    question: "A laboratory blood test is 99% effective in detecting a certain disease when it is, in fact, present. However, the test also yields a false positive result for 0.5% of the healthy persons tested. If 0.1% of the population actually has the disease, what is the probability that a person has the disease given that his test result is positive?",
    solutionSummary: "Using Bayes' Theorem: P(D|+) = (0.001 × 0.99) / [0.001 × 0.99 + 0.999 × 0.005] = 0.00099 / 0.005985 ≈ 0.165 (16.5%).",
    markingScheme: [
      { step: "Defining events E₁ (has disease), E₂ (healthy), and A (test positive)", marks: 0.5 },
      { step: "Identifying probabilities: P(E₁) = 0.001, P(E₂) = 0.999, P(A|E₁) = 0.99, P(A|E₂) = 0.005", marks: 1 },
      { step: "Applying Bayes' formula: P(E₁|A) = [P(E₁)P(A|E₁)] / [P(E₁)P(A|E₁) + P(E₂)P(A|E₂)]", marks: 1 },
      { step: "Final computation: 22 / 133 ≈ 0.165", marks: 0.5 }
    ],
    ncertReference: "NCERT Class 12 Maths §13.3 (Pages 542–546)"
  },
  {
    id: "qb-m-05",
    subject: "Mathematics",
    unit: "Unit 2: Algebra & Vectors",
    chapter: "Chapter 4: Determinants",
    year: "2021",
    examType: "Unit Test",
    difficulty: "Easy",
    questionType: "MCQ",
    marksNumber: 1,
    marksType: "1 Mark",
    attemptsCount: 5120,
    isTrending: false,
    question: "If A is a square matrix of order 3 and |A| = 5, then what is the value of |adj(A)|?",
    solutionSummary: "For a square matrix of order n, |adj(A)| = |A|ⁿ⁻¹. Here n = 3, so |adj(A)| = 5² = 25.",
    markingScheme: [
      { step: "Correct option: 25 (|adj(A)| = |A|³⁻¹ = 5²)", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Maths §4.5 (Page 131)"
  },

  // ─── COMPUTER SCIENCE ──────────────────────────────────────
  {
    id: "qb-cs-01",
    subject: "Computer Science",
    unit: "Unit 1: Computational Thinking & Programming",
    chapter: "Chapter 3: File Handling in Python",
    year: "2024",
    examType: "Board Exam",
    difficulty: "Medium",
    questionType: "Short Answer",
    marksNumber: 3,
    marksType: "3 Marks",
    attemptsCount: 4210,
    isTrending: true,
    question: "Write a Python function `count_words()` that reads a text file 'STORY.TXT' and displays the total number of words starting with vowels (A, E, I, O, U, case-insensitive).",
    solutionSummary: "Open file using 'with open()', read content, split into words, and count words where word[0].lower() in 'aeiou'.",
    markingScheme: [
      { step: "Opening file correctly in read mode using with/open and error handling", marks: 1 },
      { step: "Splitting text into individual tokens/words and iterating over collection", marks: 1 },
      { step: "Case-insensitive check for initial vowel and accurate counter increment/print", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Computer Science §3.2 (Pages 60–65)"
  },
  {
    id: "qb-cs-02",
    subject: "Computer Science",
    unit: "Unit 3: Database Management",
    chapter: "Chapter 8: Structured Query Language (SQL)",
    year: "2024",
    examType: "Board Exam",
    difficulty: "Hard",
    questionType: "Long Answer",
    marksNumber: 5,
    marksType: "5 Marks",
    attemptsCount: 3150,
    isTrending: true,
    question: "Consider the tables STUDENT (AdmNo, SName, Stream, Marks) and ACTIVITY (AdmNo, ActName, Grade). Write SQL queries for:\n(a) Display the stream and average marks for streams having more than 5 students.\n(b) Display names of students participating in 'Debate' along with their marks.\n(c) Increase marks by 5% for all students with grade 'A' in any activity.\n(d) List distinct streams available in the school.",
    solutionSummary: "SQL solutions using GROUP BY with HAVING, INNER JOIN between tables, UPDATE with subquery, and SELECT DISTINCT.",
    markingScheme: [
      { step: "SELECT Stream, AVG(Marks) FROM STUDENT GROUP BY Stream HAVING COUNT(*) > 5;", marks: 1.5 },
      { step: "SELECT S.SName, S.Marks FROM STUDENT S JOIN ACTIVITY A ON S.AdmNo = A.AdmNo WHERE A.ActName = 'Debate';", marks: 1.5 },
      { step: "UPDATE STUDENT SET Marks = Marks * 1.05 WHERE AdmNo IN (SELECT AdmNo FROM ACTIVITY WHERE Grade = 'A');", marks: 1 },
      { step: "SELECT DISTINCT Stream FROM STUDENT;", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Computer Science §8.4 (Pages 210–225)"
  },
  {
    id: "qb-cs-03",
    subject: "Computer Science",
    unit: "Unit 2: Computer Networks",
    chapter: "Chapter 11: Computer Networks",
    year: "2023",
    examType: "Board Exam",
    difficulty: "Medium",
    questionType: "Short Answer",
    marksNumber: 3,
    marksType: "3 Marks",
    attemptsCount: 2980,
    isTrending: false,
    question: "Differentiate between circuit switching and packet switching with suitable diagrams. Why is packet switching preferred for the Internet?",
    solutionSummary: "Circuit switching reserves dedicated physical paths; packet switching routes discrete packets independently via routers with dynamic buffering and optimal bandwidth usage.",
    markingScheme: [
      { step: "Circuit switching definition: Dedicated path established for call duration", marks: 1 },
      { step: "Packet switching definition: Discrete chunk routing with store-and-forward", marks: 1 },
      { step: "Internet preference rationale: High channel efficiency, fault tolerance, and no idle line wastage", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Computer Science §11.3 (Pages 285–289)"
  },
  {
    id: "qb-cs-04",
    subject: "Computer Science",
    unit: "Unit 1: Computational Thinking & Programming",
    chapter: "Chapter 4: Data Structures: Stacks",
    year: "2022",
    examType: "Unit Test",
    difficulty: "Easy",
    questionType: "MCQ",
    marksNumber: 1,
    marksType: "1 Mark",
    attemptsCount: 4780,
    isTrending: false,
    question: "Which of the following Python list operations is best suited to implement the `push` and `pop` operations of a stack conforming to LIFO principle?",
    solutionSummary: "Using list.append(item) for Push and list.pop() for Pop operates on the end of the list in O(1) amortized time.",
    markingScheme: [
      { step: "Correct option: append() for Push and pop() for Pop", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Computer Science §4.3 (Page 92)"
  },
  {
    id: "qb-cs-05",
    subject: "Computer Science",
    unit: "Unit 2: Computer Networks",
    chapter: "Chapter 12: Network Security",
    year: "2021",
    examType: "Competitive Prep",
    difficulty: "Medium",
    questionType: "Short Answer",
    marksNumber: 3,
    marksType: "3 Marks",
    attemptsCount: 2240,
    isTrending: false,
    question: "Explain the role of a Firewall in network security. How does a packet filtering firewall differ from an application-level gateway?",
    solutionSummary: "A firewall acts as a security barrier inspecting inbound and outbound traffic. Packet filtering operates at Network/Transport layers (IP/ports); application gateway inspects application layer payloads.",
    markingScheme: [
      { step: "Firewall definition: Hardware/software policy enforcer between trusted and untrusted networks", marks: 1 },
      { step: "Packet filtering: Inspects IP addresses, TCP/UDP ports, stateless/stateful header rules", marks: 1 },
      { step: "Application gateway: Deep packet inspection of protocol payloads (HTTP, FTP) with proxying", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Computer Science §12.2 (Pages 310–314)"
  },

  // ─── BIOLOGY ───────────────────────────────────────────────
  {
    id: "qb-b-01",
    subject: "Biology",
    unit: "Unit 1: Genetics & Molecular Inheritance",
    chapter: "Chapter 6: Molecular Basis of Inheritance",
    year: "2024",
    examType: "Board Exam",
    difficulty: "Medium",
    questionType: "Short Answer",
    marksNumber: 3,
    marksType: "3 Marks",
    attemptsCount: 3680,
    isTrending: true,
    question: "Explain the regulation of the Lac Operon in E. coli in the absence and presence of lactose as an inducer.",
    solutionSummary: "Without lactose, the active repressor encoded by the i gene binds the operator and blocks transcription. Lactose (allolactose) binds and inactivates the repressor, allowing RNA polymerase to transcribe lacZ, lacY, and lacA.",
    markingScheme: [
      { step: "Structure: Regulatory i gene, promoter, operator, and z, y, a structural genes", marks: 1 },
      { step: "Switched OFF state in absence of lactose (repressor binds operator)", marks: 1 },
      { step: "Switched ON state in presence of lactose (inducer inactivates repressor)", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Biology §6.8.1 (Pages 116–117)"
  },
  {
    id: "qb-b-02",
    subject: "Biology",
    unit: "Unit 2: Evolution & Biotechnology",
    chapter: "Chapter 7: Evolution",
    year: "2023",
    examType: "Board Exam",
    difficulty: "Medium",
    questionType: "Short Answer",
    marksNumber: 3,
    marksType: "3 Marks",
    attemptsCount: 2540,
    isTrending: false,
    question: "State the Hardy-Weinberg principle. Write its algebraic equation and list any four factors known to affect genetic equilibrium.",
    solutionSummary: "Allele frequencies remain constant across generations (p² + 2pq + q² = 1). Disturbing factors: gene migration, genetic drift, mutation, genetic recombination, and natural selection.",
    markingScheme: [
      { step: "Statement of Hardy-Weinberg genetic equilibrium", marks: 1 },
      { step: "Algebraic equation p² + 2pq + q² = 1 with p + q = 1", marks: 1 },
      { step: "Listing any four evolutionary disturbing factors", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Biology §7.6 (Pages 136–138)"
  },
  {
    id: "qb-b-03",
    subject: "Biology",
    unit: "Unit 2: Evolution & Biotechnology",
    chapter: "Chapter 11: Biotechnology Principles and Processes",
    year: "2024",
    examType: "Sample Paper",
    difficulty: "Hard",
    questionType: "Long Answer",
    marksNumber: 5,
    marksType: "5 Marks",
    attemptsCount: 2890,
    isTrending: true,
    question: "Describe the three thermal steps involved in each cycle of Polymerase Chain Reaction (PCR). Explain the source and significance of Taq polymerase.",
    solutionSummary: "Cycles consist of Denaturation (94°C), Primer Annealing (55°C), and Extension (72°C) catalyzed by thermostable Taq polymerase isolated from Thermus aquaticus.",
    markingScheme: [
      { step: "Denaturation at ~94°C separating dsDNA template strands", marks: 1 },
      { step: "Annealing of forward and reverse primers at ~55°C", marks: 1.5 },
      { step: "Extension at ~72°C synthesizing complementary DNA strands", marks: 1.5 },
      { step: "Thermostable Taq polymerase origin (Thermus aquaticus) surviving high denaturation temperature", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Biology §11.3.3 (Page 202)"
  },
  {
    id: "qb-b-04",
    subject: "Biology",
    unit: "Unit 1: Genetics & Molecular Inheritance",
    chapter: "Chapter 5: Principles of Inheritance & Variation",
    year: "2020",
    examType: "Competitive Prep",
    difficulty: "Easy",
    questionType: "MCQ",
    marksNumber: 1,
    marksType: "1 Mark",
    attemptsCount: 4410,
    isTrending: false,
    question: "In Antirrhinum majus (snapdragon), a cross between true-breeding red (RR) and white (rr) plants yields pink F₁ progeny. What will be the phenotypic ratio in the F₂ generation?",
    solutionSummary: "Incomplete dominance gives 1 Red (RR) : 2 Pink (Rr) : 1 White (rr) in F₂.",
    markingScheme: [
      { step: "Correct phenotypic ratio: 1 : 2 : 1 (Red : Pink : White)", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Biology §5.2.2 (Page 76)"
  },
  {
    id: "qb-p-07",
    subject: "Physics",
    unit: "Unit 1: Electrostatics & Potential",
    chapter: "Chapter 1: Electric Charges & Fields",
    year: "2020",
    examType: "Board Exam",
    difficulty: "Easy",
    questionType: "MCQ",
    marksNumber: 1,
    marksType: "1 Mark",
    attemptsCount: 3910,
    isTrending: false,
    question: "Two point charges +2 μC and -2 μC are separated by 4 cm in vacuum. What is the electric field at the midpoint of the line joining them?",
    solutionSummary: "Both charges create fields in the same direction (towards -2 μC); E_net = 2 × kq / r² = 9 × 10⁷ N/C.",
    markingScheme: [
      { step: "Correct direction and magnitude: 9 × 10⁷ N/C towards the negative charge", marks: 1 }
    ],
    ncertReference: "NCERT Class 12 Physics §1.8 (Page 20)"
  }
];

export const PAPERS_DATA = [
  {
    id: "paper-phy-2024",
    title: "CBSE Class 12 Physics Board Examination 2024",
    subject: "Physics",
    year: "2024",
    examType: "Board Exam",
    duration: "3 Hours",
    totalMarks: 70,
    questionCount: 4,
    attemptsCount: 14200,
    questionIds: ["qb-p-01", "qb-p-02", "qb-p-03", "qb-p-05"],
    description: "Official CBSE Class 12 Physics Theory Examination paper with step-by-step marking schemes and derivation questions."
  },
  {
    id: "paper-chem-2024",
    title: "CBSE Class 12 Chemistry Board Examination 2024",
    subject: "Chemistry",
    year: "2024",
    examType: "Board Exam",
    duration: "3 Hours",
    totalMarks: 70,
    questionCount: 4,
    attemptsCount: 12800,
    questionIds: ["qb-c-01", "qb-c-02", "qb-c-03", "qb-c-04"],
    description: "Official CBSE Class 12 Chemistry Board Paper covering Organic reaction mechanisms, Nernst calculations, and coordination chemistry."
  },
  {
    id: "paper-maths-2024",
    title: "CBSE Class 12 Mathematics Board Examination 2024",
    subject: "Mathematics",
    year: "2024",
    examType: "Board Exam",
    duration: "3 Hours",
    totalMarks: 80,
    questionCount: 4,
    attemptsCount: 15400,
    questionIds: ["qb-m-01", "qb-m-02", "qb-m-03", "qb-m-04"],
    description: "Official CBSE Class 12 Mathematics paper with Vector 3D shortest distance, Calculus optimization, and Bayes theorem problems."
  },
  {
    id: "paper-cs-2024",
    title: "CBSE Class 12 Computer Science Board Examination 2024",
    subject: "Computer Science",
    year: "2024",
    examType: "Board Exam",
    duration: "3 Hours",
    totalMarks: 70,
    questionCount: 4,
    attemptsCount: 9600,
    questionIds: ["qb-cs-01", "qb-cs-02", "qb-cs-03", "qb-cs-04"],
    description: "Official CBSE Class 12 Computer Science Board Paper covering Python file handling, SQL joins, and networking concepts."
  },
  {
    id: "paper-phy-sample-2024",
    title: "CBSE Physics Official Sample Question Paper 2024",
    subject: "Physics",
    year: "2024",
    examType: "Sample Paper",
    duration: "3 Hours",
    totalMarks: 70,
    questionCount: 3,
    attemptsCount: 8400,
    questionIds: ["qb-p-01", "qb-p-03", "qb-p-04"],
    description: "Official CBSE sample paper with high-yield conceptual questions and model solutions."
  },
  {
    id: "paper-chem-sample-2024",
    title: "CBSE Chemistry Sample Question Paper 2024",
    subject: "Chemistry",
    year: "2024",
    examType: "Sample Paper",
    duration: "3 Hours",
    totalMarks: 70,
    questionCount: 3,
    attemptsCount: 7100,
    questionIds: ["qb-c-01", "qb-c-03", "qb-c-05"],
    description: "Curated sample paper focusing on crystal field theory, reaction kinetics, and haloalkane mechanisms."
  },
  {
    id: "paper-bio-2024",
    title: "CBSE Class 12 Biology Board Examination 2024",
    subject: "Biology",
    year: "2024",
    examType: "Board Exam",
    duration: "3 Hours",
    totalMarks: 70,
    questionCount: 4,
    attemptsCount: 11300,
    questionIds: ["qb-b-01", "qb-b-02", "qb-b-03", "qb-b-04"],
    description: "Official CBSE Class 12 Biology Board Paper covering Molecular Genetics, Lac Operon, Hardy-Weinberg equilibrium, and PCR biotechnology."
  }
];

export const SMART_ENTRY_PRESETS = {
  continueFrom: {
    paperId: "paper-phy-2024",
    title: "CBSE Class 12 Physics Board Examination 2024",
    subject: "Physics",
    completedCount: 2,
    totalCount: 4,
    lastAccessed: "2 hours ago"
  },
  recents: [
    {
      id: "qb-p-01",
      type: "question",
      title: "State Lenz's law in electromagnetic induction...",
      subject: "Physics",
      difficulty: "Medium",
      year: "2024"
    },
    {
      id: "paper-maths-2024",
      type: "paper",
      title: "CBSE Class 12 Mathematics Board Examination 2024",
      subject: "Mathematics",
      difficulty: "Hard",
      year: "2024"
    },
    {
      id: "qb-c-01",
      type: "question",
      title: "Explain the mechanism of Aldol condensation...",
      subject: "Chemistry",
      difficulty: "Medium",
      year: "2024"
    },
    {
      id: "qb-cs-02",
      type: "question",
      title: "SQL queries on STUDENT and ACTIVITY tables...",
      subject: "Computer Science",
      difficulty: "Hard",
      year: "2024"
    },
    {
      id: "paper-phy-sample-2024",
      type: "paper",
      title: "CBSE Physics Official Sample Question Paper 2024",
      subject: "Physics",
      difficulty: "Medium",
      year: "2024"
    }
  ],
  trending: [
    {
      id: "qb-p-02",
      type: "question",
      title: "Gauss's law for electric field due to infinitely long charged wire",
      subject: "Physics",
      difficulty: "Hard",
      attemptsCount: "2.9k attempts this week"
    },
    {
      id: "qb-m-01",
      type: "question",
      title: "Shortest distance between skew lines in 3D geometry",
      subject: "Mathematics",
      difficulty: "Hard",
      attemptsCount: "3.4k attempts this week"
    },
    {
      id: "paper-chem-2024",
      type: "paper",
      title: "CBSE Class 12 Chemistry Board Examination 2024",
      subject: "Chemistry",
      difficulty: "Medium",
      attemptsCount: "12.8k attempts this week"
    },
    {
      id: "qb-cs-01",
      type: "question",
      title: "Python count_words() for vowel initial words in file",
      subject: "Computer Science",
      difficulty: "Medium",
      attemptsCount: "4.2k attempts this week"
    }
  ],
  quickShortcuts: [
    {
      label: "2024 Board Papers",
      badge: "High Yield",
      description: "Full question papers from latest board exams",
      filters: {
        year: ["2024"],
        examType: ["Board Exam"]
      },
      resultMode: "papers"
    },
    {
      label: "Physics · Hard · Derivations",
      badge: "Top Priority",
      description: "5-mark Gauss law, induction, and optics questions",
      filters: {
        subject: ["Physics"],
        difficulty: ["Hard"],
        questionType: ["Long Answer"]
      },
      resultMode: "questions"
    },
    {
      label: "CS · SQL & Python",
      badge: "Most Attempted",
      description: "High-weightage practical questions",
      filters: {
        subject: ["Computer Science"]
      },
      resultMode: "questions"
    },
    {
      label: "Chemistry · Organic Reactions",
      badge: "Trending",
      description: "Aldol, SN1/SN2, and name mechanisms",
      filters: {
        subject: ["Chemistry"],
        chapter: ["Chapter 8: Aldehydes, Ketones & Carboxylic Acids", "Chapter 6: Haloalkanes & Haloarenes"]
      },
      resultMode: "questions"
    },
    {
      label: "Maths · 3D & Calculus",
      badge: "Essential",
      description: "5-mark shortest distance & rate optimization",
      filters: {
        subject: ["Mathematics"],
        difficulty: ["Hard"]
      },
      resultMode: "questions"
    },
    {
      label: "Biology · Genetics & Biotech",
      badge: "NEET & Boards",
      description: "Lac operon, PCR amplification & Hardy-Weinberg",
      filters: {
        subject: ["Biology"]
      },
      resultMode: "questions"
    }
  ]
};

export const FACET_KEYS = [
  { key: "subject", label: "Subject", defaultOpen: true },
  { key: "year", label: "Examination Year", defaultOpen: false },
  { key: "examType", label: "Exam Type", defaultOpen: false },
  { key: "chapter", label: "Chapter / Lesson", defaultOpen: false, isCascading: true },
  { key: "difficulty", label: "Difficulty", defaultOpen: false },
  { key: "questionType", label: "Question Format", defaultOpen: false }
];
